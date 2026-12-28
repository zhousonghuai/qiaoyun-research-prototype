import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';
import DougongAssemblyGame from '@/components/dougong-assembly-game';

export const metadata: Metadata = {
  title: '斗拱拼装挑战 - 桥韵千载',
  description: '亲手拼装一朵斗拱，感受不用一钉一卯的千年智慧。',
};

export default function AssemblyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* 导航 */}
      <div className="container mx-auto px-4 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dougong">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              返回榫卯馆
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
              <Home className="h-4 w-4" />
              首页
            </Button>
          </Link>
        </div>
      </div>

      {/* 页面头部 */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-2">
              🧩 互动体验 · 30秒一局
            </div>
            <h1 className="text-4xl font-bold tracking-tight">斗拱拼装挑战</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              自下而上，逐层安装。点击构件将其归位，拼出一朵完整的斗拱。
            </p>
          </div>
        </div>
      </div>

      {/* 游戏主体 */}
      <DougongAssemblyGame />
    </div>
  );
}