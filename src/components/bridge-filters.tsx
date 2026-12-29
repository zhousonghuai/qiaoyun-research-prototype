'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import NumberFlow from '@number-flow/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { bridges } from '@/data/bridges';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  MapPin,
  Building2,
  Ruler,
  Layers,
  ArrowRight,
  Search,
} from 'lucide-react';
import { motionTokens, springs } from '@/lib/motion';

export default function BridgeFilters() {
  const [searchQuery, setSearchQuery] = useState('');
  const [dynastyFilter, setDynastyFilter] = useState<string>('all');
  const reduceMotion = useReducedMotion();

  const dynasties = useMemo(() => {
    const set = new Set<string>();
    bridges.forEach((bridge) => {
      set.add(bridge.dynasty.replace('朝', ''));
    });
    return Array.from(set).sort();
  }, []);

  const filteredBridges = useMemo(() => {
    const query = searchQuery.trim();
    return bridges.filter((bridge) => {
      const matchSearch =
        !query ||
        bridge.name.includes(query) ||
        bridge.location.includes(query) ||
        bridge.dynasty.includes(query);
      const matchDynasty =
        dynastyFilter === 'all' || bridge.dynasty.includes(dynastyFilter);
      return matchSearch && matchDynasty;
    });
  }, [searchQuery, dynastyFilter]);

  const cardTransition = reduceMotion
    ? { duration: motionTokens.duration.instant }
    : {
        layout: springs.gentle,
        opacity: {
          duration: motionTokens.duration.fast,
          ease: motionTokens.easing.smooth,
        },
        scale: springs.gentle,
        y: springs.gentle,
      };

  return (
    <div>
      {/* 筛选器 */}
      <div className="bg-card border border-border rounded-xl p-4 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* 搜索框 */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="搜索桥名、地点或朝代…"
              aria-label="搜索桥名、地点或朝代"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          {/* 朝代筛选 */}
          <select
            value={dynastyFilter}
            onChange={(event) => setDynastyFilter(event.target.value)}
            aria-label="按朝代筛选"
            className="px-4 py-2 rounded-lg border border-border bg-background text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">全部朝代</option>
            {dynasties.map((dynasty) => (
              <option key={dynasty} value={dynasty}>
                {dynasty}朝
              </option>
            ))}
          </select>
        </div>
        <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground" aria-live="polite">
          共
          <NumberFlow
            value={filteredBridges.length}
            locales="zh-CN"
            className="inline-block min-w-[1ch] align-baseline"
          />
          座古桥
        </div>
      </div>

      {/* 桥梁列表 */}
      <motion.div layout className="grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredBridges.map((bridge) => (
            <motion.div
              key={bridge.id}
              layout
              initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={cardTransition}
              className="h-full"
            >
              <Link
                href={`/bridges/${bridge.id}`}
                className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Card className="h-full cursor-pointer transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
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

                    {/* 查看详情 */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="text-sm text-muted-foreground">
                        三维示意 · 证据状态
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-medium text-primary transition-colors group-hover:bg-primary/10">
                        查看详情
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {filteredBridges.length === 0 && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
            className="text-center py-16 text-muted-foreground"
          >
            <p className="text-lg">没有找到匹配的桥梁</p>
            <p className="text-sm mt-2">试试调整筛选条件</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
