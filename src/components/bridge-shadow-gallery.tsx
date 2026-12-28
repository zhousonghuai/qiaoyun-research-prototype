'use client';

import { useState } from 'react';
import Link from 'next/link';

// 13座桥的真实长度数据
const BRIDGE_SHADOWS = [
  { id: 'anping', name: '安平桥', length: 2255, dynasty: '宋', color: '#d97706' },
  { id: 'luoyang', name: '洛阳桥', length: 834, dynasty: '宋', color: '#b45309' },
  { id: 'guangji', name: '广济桥', length: 518, dynasty: '宋', color: '#92400e' },
  { id: 'baodai', name: '宝带桥', length: 317, dynasty: '唐', color: '#78350f' },
  { id: 'lugou', name: '卢沟桥', length: 266.5, dynasty: '金', color: '#a16207' },
  { id: 'chengyang', name: '程阳风雨桥', length: 76, dynasty: '清', color: '#65a30d' },
  { id: 'zhaozhou', name: '赵州桥', length: 50.82, dynasty: '隋', color: '#c2410c' },
  { id: 'taishun', name: '泰顺飞虹桥', length: 26, dynasty: '宋', color: '#0f766e' },
  { id: 'jinshui', name: '金水桥', length: 30, dynasty: '明', color: '#b91c1c' },
  { id: 'fengyu', name: '镇国寺桥', length: 15, dynasty: '清', color: '#4d7c0f' },
  { id: 'xiazao', name: '下灶桥', length: 12, dynasty: '宋', color: '#0369a1' },
  { id: 'duanqiao', name: '断桥', length: 8.8, dynasty: '唐', color: '#7c3aed' },
];

export default function BridgeShadowGallery() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const maxLen = BRIDGE_SHADOWS[0].length; // 安平桥2255m

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* 标题 */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">桥影长廊</h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              13座古桥按真实长度比例并排——安平桥2255米与赵州桥50米同框，40倍长度差一眼可感
            </p>
          </div>

          {/* 桥影展示 */}
          <div className="space-y-3">
            {BRIDGE_SHADOWS.map((bridge) => {
              const widthPercent = Math.max((bridge.length / maxLen) * 100, 2); // 最小2%保证可见
              const isHovered = hoveredId === bridge.id;

              return (
                <Link
                  key={bridge.id}
                  href={`/bridges/${bridge.id}`}
                  className="block group"
                  onMouseEnter={() => setHoveredId(bridge.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="flex items-center gap-3">
                    {/* 桥名 */}
                    <div className="w-28 text-right shrink-0">
                      <span className={`text-sm font-medium transition-colors ${isHovered ? 'text-primary' : 'text-foreground/70'}`}>
                        {bridge.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground ml-1">{bridge.dynasty}</span>
                    </div>

                    {/* 桥影 */}
                    <div className="flex-1 relative h-8">
                      <div
                        className={`h-full rounded-sm transition-all duration-500 ${isHovered ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}
                        style={{
                          width: `${widthPercent}%`,
                          backgroundColor: bridge.color,
                          minWidth: '4px',
                        }}
                      />
                      {/* 长度标注 */}
                      {isHovered && (
                        <div className="absolute top-0 left-0 ml-1 h-full flex items-center">
                          <span className="text-xs font-bold text-white bg-black/60 px-1.5 py-0.5 rounded whitespace-nowrap">
                            {bridge.length >= 100 ? `${bridge.length}m` : `${bridge.length}m`}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* 底部标注 */}
          <div className="mt-8 flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <span>最长：安平桥 2255m</span>
            <span className="w-px h-3 bg-border" />
            <span>最短：断桥 8.8m</span>
            <span className="w-px h-3 bg-border" />
            <span>长度差：256倍</span>
          </div>
        </div>
      </div>
    </section>
  );
}
