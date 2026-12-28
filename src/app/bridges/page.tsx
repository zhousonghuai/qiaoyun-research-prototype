import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import BridgeFilters from '@/components/bridge-filters';
import { Building2 } from 'lucide-react';
import BridgeComparisonChart from '@/components/bridge-comparison-chart';

export const metadata: Metadata = {
  title: '桥梁览胜 - 桥韵千载',
  description: '古桥三维科普记录：展示结构示意、证据状态与赵州桥可复算等代三铰拱模型。',
  openGraph: {
    title: '桥梁览胜 | 桥韵千载 - 12座国宝级古桥3D探索',
    description: '十二座古桥记录，三维外观示意，以及公开来源、假设和测试的赵州桥量级模型。',
    type: 'website',
  },
};

export default function BridgesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Building2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-semibold tracking-tight">桥韵千载</h1>
                <p className="text-xs text-muted-foreground">Ancient Bridge Mechanics</p>
              </div>
            </Link>
            <Link href="/">
              <Button variant="ghost" size="sm">
                返回首页
              </Button>
            </Link>
            <div className="hidden md:flex items-center gap-3">
              <Link href="/about" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                研究说明
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight mb-3">桥梁览胜</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            保留十二座古桥的三维科普记录；只有赵州桥已接入可追溯的等代三铰拱量级模型，
            其余桥梁不展示未经核验的承载力或应力数值。
          </p>
        </div>

        {/* 数据对比 */}
        <div className="max-w-4xl mx-auto mb-12">
          <BridgeComparisonChart />
        </div>

        {/* 筛选与桥梁列表 */}
        <BridgeFilters />
      </main>

      {/* 页脚 */}
      <footer className="border-t border-border/40 bg-card mt-12">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-sm text-muted-foreground">
            探索千年智慧，传承工程文明
          </div>
        </div>
      </footer>
    </div>
  );
}
