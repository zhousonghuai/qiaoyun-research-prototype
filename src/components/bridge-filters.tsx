'use client';

import { useState, useMemo } from 'react';
import { bridges } from '@/data/bridges';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  MapPin,
  Building2,
  Ruler,
  Layers,
  ArrowRight,
  Search,
} from 'lucide-react';

export default function BridgeFilters() {
  const [searchQuery, setSearchQuery] = useState('');
  const [dynastyFilter, setDynastyFilter] = useState<string>('all');

  const dynasties = useMemo(() => {
    const set = new Set<string>();
    bridges.forEach(b => {
      const d = b.dynasty.replace('朝', '');
      set.add(d);
    });
    return Array.from(set).sort();
  }, []);

  const filteredBridges = useMemo(() => {
    return bridges.filter(b => {
      const matchSearch = !searchQuery || 
        b.name.includes(searchQuery) || 
        b.location.includes(searchQuery) ||
        b.dynasty.includes(searchQuery);
      const matchDynasty = dynastyFilter === 'all' || b.dynasty.includes(dynastyFilter);
      return matchSearch && matchDynasty;
    });
  }, [searchQuery, dynastyFilter]);

  return (
    <div>
      {/* 筛选器 */}
      <div className="bg-card border border-border rounded-xl p-4 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* 搜索框 */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索桥名、地点..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          {/* 朝代筛选 */}
          <select
            value={dynastyFilter}
            onChange={e => setDynastyFilter(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">全部朝代</option>
            {dynasties.map(d => (
              <option key={d} value={d}>{d}朝</option>
            ))}
          </select>
        </div>
        <div className="mt-2 text-xs text-muted-foreground">
          共 {filteredBridges.length} 座古桥
        </div>
      </div>

      {/* 桥梁列表 */}
      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {filteredBridges.map((bridge) => (
          <Link key={bridge.id} href={`/bridges/${bridge.id}`}>
            <Card className="group cursor-pointer hover:border-primary/50 transition-all duration-300 hover:shadow-xl h-full">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <CardTitle className="text-2xl mb-2">{bridge.name}</CardTitle>
                    <CardDescription className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {bridge.dynasty} · {bridge.year}
                      </span>
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="text-sm">
                      {bridge.structure.type === 'arch' ? '拱桥' : '梁桥'}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {bridge.location}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground line-clamp-3">
                  {bridge.description}
                </p>

                {/* 结构参数 */}
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-border/50">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Ruler className="h-4 w-4 text-primary" />
                    </div>
                    <div className="text-lg font-semibold">{bridge.structure.length}m</div>
                    <div className="text-xs text-muted-foreground">总长</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Layers className="h-4 w-4 text-primary" />
                    </div>
                    <div className="text-lg font-semibold">{bridge.structure.spanCount}</div>
                    <div className="text-xs text-muted-foreground">孔数</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Building2 className="h-4 w-4 text-primary" />
                    </div>
                    <div className="text-lg font-semibold">{bridge.structure.spanLength}m</div>
                    <div className="text-xs text-muted-foreground">跨度</div>
                  </div>
                </div>

                {/* 建筑特点 */}
                <div>
                  <h4 className="text-sm font-semibold mb-2">建筑特点</h4>
                  <ul className="space-y-1">
                    {bridge.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="line-clamp-1">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 查看详情按钮 */}
                <div className="flex items-center justify-between pt-2">
                  <div className="text-sm text-muted-foreground">
                    三维示意 · 证据状态
                  </div>
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    查看详情
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredBridges.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-lg">没有找到匹配的桥梁</p>
          <p className="text-sm mt-2">试试调整筛选条件</p>
        </div>
      )}
    </div>
  );
}
