'use client';

import { useMemo, useState } from 'react';
import { bridges } from '@/data/bridges';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type ChartMode = 'span' | 'length' | 'year';

const chartModes: { value: ChartMode; label: string }[] = [
  { value: 'span', label: '跨度对比' },
  { value: 'length', label: '总长对比' },
  { value: 'year', label: '年代对比' },
];

export default function BridgeComparisonChart() {
  const [mode, setMode] = useState<ChartMode>('span');

  const chartData = useMemo(() => {
    const sorted = [...bridges].sort((a, b) => {
      if (mode === 'year') {
        // 提取年份数字排序（按朝代排序）
        const getDynastyYear = (dynasty: string): number => {
          if (dynasty.includes('隋')) return 600;
          if (dynasty.includes('唐')) return 700;
          if (dynasty.includes('五代')) return 900;
          if (dynasty.includes('宋')) return 1000;
          if (dynasty.includes('金')) return 1100;
          if (dynasty.includes('元')) return 1200;
          if (dynasty.includes('明')) return 1400;
          if (dynasty.includes('清')) return 1600;
          return 9999;
        };
        const aYear = getDynastyYear(a.dynasty);
        const bYear = getDynastyYear(b.dynasty);
        return aYear - bYear;
      }
      return a.structure.spanLength - b.structure.spanLength;
    });

    return sorted.map((bridge) => {
      let value: number;
      let label: string;
      if (mode === 'span') {
        value = bridge.structure.spanLength;
        label = `${value}m`;
      } else if (mode === 'length') {
        value = bridge.structure.length;
        label = `${value}m`;
      } else {
        label = bridge.dynasty;
        value = 0;
      }
      return { id: bridge.id, name: bridge.name, value, label, dynasty: bridge.dynasty, type: bridge.structure.type };
    });
  }, [mode]);

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">桥梁数据对比</CardTitle>
            <CardDescription>直观对比各座古桥的结构参数</CardDescription>
          </div>
          <div className="flex gap-1">
            {chartModes.map((m) => (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`px-3 py-1.5 text-xs rounded-md transition-colors font-serif ${
                  mode === m.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {chartData.map((item, index) => {
            const barWidth = maxValue > 0 ? (item.value / maxValue) * 100 : 0;
            return (
              <div key={item.id} className="group">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-serif font-medium text-muted-foreground w-16 shrink-0 text-right">
                    {index + 1}
                  </span>
                  <span className="text-sm font-serif font-medium text-foreground w-24 shrink-0">
                    {item.name}
                  </span>
                  <span className="text-xs text-muted-foreground w-16 shrink-0">
                    {item.dynasty}
                  </span>
                  <div className="flex-1 h-6 bg-muted/30 rounded-sm overflow-hidden relative">
                    <div
                      className={`h-full rounded-sm transition-all duration-500 ${
                        item.type === 'arch' ? 'bg-amber-600/70' : 'bg-stone-600/70'
                      }`}
                      style={{ width: mode === 'year' ? '100%' : `${barWidth}%` }}
                    />
                    {mode !== 'year' && (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-foreground/70">
                        {item.label}
                      </span>
                    )}
                  </div>
                  {mode === 'year' && (
                    <span className="text-xs text-muted-foreground w-12 text-right">{item.label}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-4 pt-3 border-t border-border/30">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-amber-600/70" />
            <span className="text-xs text-muted-foreground font-serif">拱桥</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-stone-600/70" />
            <span className="text-xs text-muted-foreground font-serif">梁桥</span>
          </div>
          <span className="text-xs text-muted-foreground/60 ml-auto font-serif">
            {mode === 'span' ? '按跨度降序排列' : mode === 'length' ? '按总长降序排列' : '按年代排列'}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}