'use client';

import { useEffect, useRef, useState } from 'react';
import { bridges } from '@/data/bridges';
import type { BridgeInfo } from '@/types/bridge';
import { AnimatedNumber } from '@/components/animated-number';

function parseYear(yearStr: string): number {
  // 优先匹配"公元"后的起始年份，兼容 1-4 位（如 "公元595-605年" → 595）
  const match = yearStr.match(/公元\s*(\d{1,4})/) || yearStr.match(/(\d{1,4})/);
  return match ? parseInt(match[1]) : 0;
}

function getBridgeAge(bridge: BridgeInfo): number {
  const year = parseYear(bridge.year);
  return 2025 - year;
}

export default function BridgeAgeChart() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    // 兜底：观察器未触发时强制渲染，避免整页截图/部分webview下条形图为空
    const fallback = setTimeout(() => setIsVisible(true), 1000);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, []);

  const sorted = [...bridges].sort((a, b) => getBridgeAge(b) - getBridgeAge(a));
  const maxAge = getBridgeAge(sorted[0]);

  const stats = {
    total: bridges.length,
    provinces: 7,
    oldest: getBridgeAge(sorted[0]),
    avgAge: Math.round(sorted.reduce((sum, b) => sum + getBridgeAge(b), 0) / sorted.length),
  };

  return (
    <section ref={sectionRef} className="w-full py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
          桥龄排行
        </h2>
        <p className="text-sm text-muted-foreground font-serif mb-10">
          从最古老的赵州桥到最年轻的宝带桥，每一座桥都有自己的年龄故事
        </p>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { num: stats.total, label: '经典古桥', suffix: '座' },
            { num: stats.provinces, label: '覆盖省份', suffix: '省' },
            { num: stats.oldest, label: '最古桥龄', suffix: '年' },
            { num: stats.avgAge, label: '平均桥龄', suffix: '年' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 rounded-xl border bg-card">
              <div className="text-3xl md:text-4xl font-serif font-bold text-primary mb-1">
                <AnimatedNumber value={stat.num} suffix={stat.suffix} />
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div className="space-y-2">
          {sorted.map((bridge, index) => {
            const age = getBridgeAge(bridge);
            const barWidth = (age / maxAge) * 100;
            const delay = index * 50;

            return (
              <a
                key={bridge.id}
                href={`/bridges/${bridge.id}`}
                className="block group"
              >
                <div className="flex items-center gap-3 py-1.5">
                  <span className="w-20 text-right text-xs font-serif text-muted-foreground shrink-0">
                    {bridge.dynasty.replace('朝', '')}
                  </span>
                  <span className="w-24 text-xs font-medium text-foreground truncate shrink-0">
                    {bridge.name}
                  </span>
                  <div className="flex-1 h-7 bg-muted/50 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ease-out
                        bg-gradient-to-r from-primary/70 to-primary
                        group-hover:from-primary group-hover:to-primary/80
                      `}
                      style={{
                        width: isVisible ? `${barWidth}%` : '0%',
                        transitionDelay: `${delay}ms`,
                      }}
                    />
                  </div>
                  <span className="w-16 text-xs font-mono text-muted-foreground text-right shrink-0">
                    {age}年
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
