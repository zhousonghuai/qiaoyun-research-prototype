'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { bridges } from '@/data/bridges';
import type { BridgeInfo } from '@/types/bridge';

const DYNASTY_BANDS: { name: string; start: number; end: number; color: string; label: string }[] = [
  { name: '隋', start: 581, end: 618, color: 'bg-amber-800/20 dark:bg-amber-600/15', label: '隋 581-618' },
  { name: '唐', start: 618, end: 907, color: 'bg-red-800/15 dark:bg-red-600/10', label: '唐 618-907' },
  { name: '五代', start: 907, end: 960, color: 'bg-orange-800/10 dark:bg-orange-600/8', label: '五代 907-960' },
  { name: '宋', start: 960, end: 1279, color: 'bg-amber-900/15 dark:bg-amber-500/10', label: '宋 960-1279' },
  { name: '金', start: 1115, end: 1234, color: 'bg-stone-700/15 dark:bg-stone-500/10', label: '金 1115-1234' },
  { name: '元', start: 1271, end: 1368, color: 'bg-blue-800/10 dark:bg-blue-600/8', label: '元 1271-1368' },
  { name: '明', start: 1368, end: 1644, color: 'bg-teal-800/15 dark:bg-teal-600/10', label: '明 1368-1644' },
  { name: '清', start: 1644, end: 1912, color: 'bg-emerald-800/15 dark:bg-emerald-600/10', label: '清 1644-1912' },
  { name: '近代', start: 1912, end: 2025, color: 'bg-gray-700/10 dark:bg-gray-500/8', label: '近代 1912-' },
];

function parseYear(yearStr: string): number {
  // 优先匹配"公元"后的起始年份，兼容 1-4 位（如 "公元595-605年" → 595）
  const match = yearStr.match(/公元\s*(\d{1,4})/) || yearStr.match(/(\d{1,4})/);
  return match ? parseInt(match[1]) : 0;
}

function getBridgeYear(bridge: BridgeInfo): number {
  return parseYear(bridge.year);
}

function getBridgeLabel(bridge: BridgeInfo): string {
  const year = getBridgeYear(bridge);
  const age = 2025 - year;
  return `${age}年`;
}

export default function BridgeTimeline() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeBridge, setActiveBridge] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    // 兜底：观察器未触发时强制渲染，避免整页截图/部分webview下时间轴节点透明
    const fallback = setTimeout(() => setIsVisible(true), 1000);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, []);

  // Sort bridges by year
  const sorted = [...bridges].sort((a, b) => getBridgeYear(a) - getBridgeYear(b));
  const minYear = 580;
  const maxYear = 2025;
  const range = maxYear - minYear;

  const getPosition = (year: number) => ((year - minYear) / range) * 100;

  return (
    <section ref={sectionRef} className="w-full py-16 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-10">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
          千年桥梁时间轴
        </h2>
        <p className="text-sm text-muted-foreground font-serif">
          从隋唐到明清，十二座桥横跨1400余年，每一座都是中国桥梁史的里程碑
        </p>
      </div>

      <div
        ref={scrollRef}
        className="relative overflow-x-auto pb-6 scrollbar-thin cursor-grab active:cursor-grabbing"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div className="relative min-w-[900px] max-w-7xl mx-auto px-4" style={{ height: 280 }}>
          {/* Dynasty bands */}
          {DYNASTY_BANDS.map((band) => {
            const left = getPosition(band.start);
            const width = getPosition(band.end) - left;
            if (width <= 0) return null;
            return (
              <div
                key={band.name}
                className={`absolute top-0 bottom-16 rounded-sm ${band.color} transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                style={{ left: `${left}%`, width: `${width}%` }}
                title={band.label}
              >
                <span className="absolute top-1 left-1 text-[10px] text-muted-foreground/60 font-mono whitespace-nowrap">
                  {band.label}
                </span>
              </div>
            );
          })}

          {/* Timeline line */}
          <div className="absolute left-0 right-0 top-[180px] h-0.5 bg-border" />

          {/* Bridge nodes */}
          {sorted.map((bridge, index) => {
            const year = getBridgeYear(bridge);
            const left = getPosition(year);
            const isActive = activeBridge === bridge.id;
            const delay = index * 80;

            return (
              <Link
                key={bridge.id}
                href={`/bridges/${bridge.id}`}
                className="absolute block"
                style={{ left: `${left}%`, transform: 'translateX(-50%)', top: 0 }}
                onMouseEnter={() => setActiveBridge(bridge.id)}
                onMouseLeave={() => setActiveBridge(null)}
              >
                {/* Node dot */}
                <div
                  className={`absolute top-[176px] left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300
                    ${isVisible
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-0'}
                    ${isActive
                      ? 'border-primary bg-primary shadow-lg shadow-primary/30 scale-125'
                      : 'border-primary/60 bg-background hover:border-primary hover:scale-110'}
                  `}
                  style={{ transitionDelay: `${delay}ms` }}
                />

                {/* Card that appears above the line */}
                <div
                  className={`absolute bottom-[190px] left-1/2 -translate-x-1/2 w-36 transition-all duration-300
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                  `}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  <div className={`p-2 rounded-lg border text-center transition-all duration-200
                    ${isActive
                      ? 'bg-card shadow-lg border-primary/30 -translate-y-1'
                      : 'bg-card/80 border-border hover:bg-card hover:shadow-sm'}
                  `}>
                    <div className="text-xs font-medium text-foreground truncate">
                      {bridge.name}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">
                      {bridge.dynasty}
                    </div>
                    <div className={`text-[10px] font-mono mt-0.5 transition-colors duration-200
                      ${isActive ? 'text-primary' : 'text-muted-foreground/60'}`}>
                      {getBridgeLabel(bridge)}
                    </div>
                  </div>
                  {/* Connector line */}
                  <div className="w-px h-3 bg-border mx-auto" />
                </div>

                {/* Year label below line */}
                <div
                  className={`absolute top-[192px] left-1/2 -translate-x-1/2 text-[10px] font-mono text-muted-foreground/50 whitespace-nowrap transition-all duration-300
                    ${isVisible ? 'opacity-100' : 'opacity-0'}
                    ${isActive ? 'text-primary font-medium' : ''}
                  `}
                  style={{ transitionDelay: `${delay + 100}ms` }}
                >
                  {year}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="max-w-7xl mx-auto px-4 mt-4">
        <div className="flex flex-wrap gap-3 justify-center">
          {DYNASTY_BANDS.filter((_, i) => i % 2 === 0 || i === DYNASTY_BANDS.length - 1).map((band) => (
            <div key={band.name} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-sm ${band.color} border border-border`} />
              <span className="text-[10px] text-muted-foreground/60">{band.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}