import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Boxes,
  Compass,
  FlaskConical,
  Gauge,
  Hammer,
  Layers3,
  MapPin,
  MousePointer2,
  ScanSearch,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: '互动体验馆 - 古桥模型与营造游戏',
  description: '调参数、拼斗拱、砌拱券、猜桥影、集桥旅游印，在多种互动中观察中国古桥的结构与营造逻辑。',
};

const activities = [
  {
    href: '/dougong/assembly',
    icon: Boxes,
    accent: 'text-amber-700 dark:text-amber-400',
    wash: 'from-amber-500/12',
    tags: ['木作关', '限时 60 秒', '分层拼装'],
    title: '斗拱拼装挑战',
    description: '从栌斗到挑檐枋，按承重顺序点击合拢散落构件，观察层层出跳怎样把屋檐荷载传向柱网。',
    action: '进入木作关',
  },
  {
    href: '/dougong/arch-build',
    icon: Hammer,
    accent: 'text-sky-700 dark:text-sky-400',
    wash: 'from-sky-500/12',
    tags: ['石作关', '六步砌筑', '洪水测试'],
    title: '拱券搭石',
    description: '从拱脚石到龙门石砌出赵州桥主拱，再用洪水演示观察敞肩小拱的泄洪与减重作用。',
    action: '进入石作关',
  },
  {
    href: '/dougong/guess',
    icon: ScanSearch,
    accent: 'text-rose-700 dark:text-rose-400',
    wash: 'from-rose-500/12',
    tags: ['剪影辨识', '结构线索', '不限次数'],
    title: '桥影猜猜猜',
    description: '从桥形剪影、地域和结构线索判断桥名，在相似桥型之间练习观察关键差异。',
    action: '开始猜桥',
  },
  {
    href: '/passport',
    icon: Compass,
    accent: 'text-emerald-700 dark:text-emerald-400',
    wash: 'from-emerald-500/12',
    tags: ['足迹打卡', '本机记录', '足迹分享'],
    title: '桥旅护照',
    description: '用一枚枚古桥印章记录探索足迹，按里程解锁阶段徽章，生成属于自己的古桥旅行卡片。',
    action: '翻开护照',
  },
];

export default function InteractPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden border-b border-border/50 bg-muted/20">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '26px 26px',
          }}
          aria-hidden="true"
        />
        <div className="container relative mx-auto flex max-w-7xl flex-col gap-7 px-4 py-12 md:px-6 md:py-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge className="bg-amber-700 text-white hover:bg-amber-700">互动体验馆</Badge>
              <Badge variant="outline">5 种交互方式</Badge>
              <Badge variant="outline">桌面与手机均可操作</Badge>
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">不只旋转观看，亲手把结构“做”出来</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              先调整桥梁参数观察力怎样变化，再在拼装与砌筑游戏中重建承重顺序，最后用猜桥和足迹把观察变成长期探索。
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              [<Gauge key="g" className="mx-auto mb-2 h-5 w-5" />, '实时参数'],
              [<Boxes key="b" className="mx-auto mb-2 h-5 w-5" />, '木作拼装'],
              [<Hammer key="h" className="mx-auto mb-2 h-5 w-5" />, '拱券砌筑'],
            ].map(([icon, label]) => (
              <div key={String(label)} className="min-w-24 rounded-xl border border-border/70 bg-card/80 px-4 py-3 backdrop-blur-sm">
                <span className="text-primary">{icon}</span>
                <div className="text-xs font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
        <Link
          href="/lab"
          className="group mb-7 block overflow-hidden rounded-2xl border border-amber-700/30 bg-card transition-all hover:border-amber-600/60 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-600/12 text-amber-700 dark:text-amber-400">
                <FlaskConical className="h-7 w-7" />
              </div>
              <div>
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge variant="secondary">首选互动</Badge>
                  <Badge variant="outline">实时计算</Badge>
                  <Badge variant="outline">SVG 力流图</Badge>
                </div>
                <h2 className="text-2xl font-bold">古桥结构参数实验室</h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  拖动赵州桥拱矢与全桥质量，观察等代抛物线、两侧水平推力箭头、支座反力和矢跨比同步变化。无需安装控件，键盘与触屏均可操作。
                </p>
              </div>
            </div>
            <span className="inline-flex min-h-11 items-center gap-2 font-semibold text-amber-700 transition-transform group-hover:translate-x-1 dark:text-amber-400 motion-reduce:transition-none">
              开始拖拽实验 <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>

        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">营造玩法</h2>
            <p className="mt-2 text-sm text-muted-foreground">选择一种方式，把结构知识变成可操作的过程。</p>
          </div>
          <MousePointer2 className="hidden h-6 w-6 text-muted-foreground sm:block" />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <Link key={activity.href} href={activity.href} className="group focus-visible:outline-none">
                <Card className={`h-full overflow-hidden border-border/70 bg-gradient-to-br ${activity.wash} to-card transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-primary motion-reduce:transition-none`}>
                  <CardContent className="flex h-full flex-col p-5 sm:p-6">
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-background/75 ${activity.accent}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {activity.tags.map((tag) => <Badge key={tag} variant="outline" className="bg-background/60 text-[11px]">{tag}</Badge>)}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold">{activity.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{activity.description}</p>
                    <span className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${activity.accent}`}>
                      {activity.action}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 rounded-2xl border border-border/70 bg-muted/25 p-5 sm:p-6 md:grid-cols-3">
          <div className="flex gap-3">
            <Layers3 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div><h3 className="text-sm font-semibold">模型与参数联动</h3><p className="mt-1 text-xs leading-relaxed text-muted-foreground">从几何形状过渡到力的方向与大小。</p></div>
          </div>
          <div className="flex gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div><h3 className="text-sm font-semibold">线上探索与线下走访</h3><p className="mt-1 text-xs leading-relaxed text-muted-foreground">先建立辨识能力，再把好奇心带到真实古桥。</p></div>
          </div>
          <div className="flex gap-3">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div><h3 className="text-sm font-semibold">清晰的完成反馈</h3><p className="mt-1 text-xs leading-relaxed text-muted-foreground">拼装、砌筑与猜桥均给出即时状态与纠错提示。</p></div>
          </div>
        </div>
      </div>
    </main>
  );
}
