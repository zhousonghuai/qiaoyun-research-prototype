import type { Metadata } from 'next';
import BridgeFilters from '@/components/bridge-filters';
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
      <main className="container mx-auto px-6 py-12">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-3">桥梁览胜</h1>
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
