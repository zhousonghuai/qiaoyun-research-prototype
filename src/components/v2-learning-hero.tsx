'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Circle,
  FlaskConical,
  Gauge,
  LineChart,
  Sparkles,
} from 'lucide-react';
import { useLearningProgress } from '@/hooks/use-learning-progress';
import { getLearningCompletion } from '@/lib/learning-progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const pathSteps = [
  { id: 'lab-explore', title: '先观察', desc: '拖动拱矢与总重，看推力即时变化', href: '/lab', icon: FlaskConical },
  { id: 'tutor-q1', title: '再预测', desc: '被追问理由，获得针对误解的反馈', href: '/tutor', icon: BrainCircuit },
  { id: 'tutor-q4', title: '后迁移', desc: '用自己的话解释因果链', href: '/tutor', icon: Sparkles },
];

export function V2LearningHero() {
  const { progress, ready } = useLearningProgress();
  const completion = ready ? getLearningCompletion(progress) : 0;
  const nextHref = !progress.completed.includes('lab-explore')
    ? '/lab'
    : progress.completed.includes('tutor-q1') && progress.completed.includes('tutor-q2') && progress.completed.includes('tutor-q3') && progress.completed.includes('tutor-q4')
      ? '/progress'
      : '/tutor';

  return (
    <section className="relative overflow-hidden border-b border-border/50">
      <svg aria-hidden="true" viewBox="0 0 1200 420" className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] w-full opacity-[0.09]" preserveAspectRatio="none">
        <path d="M 0 410 Q 600 -130 1200 410" fill="none" stroke="currentColor" strokeWidth="16" />
        <path d="M 0 410 Q 600 -130 1200 410" fill="none" stroke="#d97706" strokeWidth="3" strokeDasharray="16 18" />
      </svg>

      <div className="container relative mx-auto grid max-w-7xl gap-10 px-4 py-10 md:px-6 md:py-16 lg:grid-cols-[minmax(0,1.06fr)_minmax(360px,0.94fr)] lg:items-center">
        <div>
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <Badge className="bg-amber-700 text-white hover:bg-amber-700">VERSION 2.0</Badge>
            <Badge variant="outline">AI+学习生产力</Badge>
            <Badge variant="outline">本机学习 · 不上传答案</Badge>
          </div>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.14] tracking-tight md:text-6xl">
            把古桥结构，
            <span className="text-amber-700 dark:text-amber-400">学成一种可迁移的思考方式</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            不是继续堆砌模型和数字。V2 把参数、公式和证据边界组织成“观察 → 预测 → 解释 → 迁移”的 5 分钟学习闭环，由离线苏格拉底导师逐层追问。
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={nextHref}>
              <Button size="lg" className="min-h-12 w-full gap-2 bg-amber-700 px-6 text-base text-white hover:bg-amber-800 sm:w-auto">
                {completion >= 100 ? '查看我的学习档案' : completion > 0 ? '继续 5 分钟挑战' : '开始 5 分钟挑战'}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/lab">
              <Button size="lg" variant="outline" className="min-h-12 w-full gap-2 px-6 text-base sm:w-auto">
                <Gauge className="h-5 w-5" />
                直接打开参数实验室
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              ['1 个', '可复算基准模型'],
              ['4 步', '苏格拉底学习任务'],
              ['0 条', '自动上传的答案'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-border/60 bg-card/55 px-4 py-3 backdrop-blur-sm">
                <div className="font-mono text-xl font-bold text-primary">{value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <Card className="border-amber-700/25 bg-card/90 shadow-xl backdrop-blur-md motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 motion-safe:duration-500">
          <CardContent className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <LineChart className="h-4 w-4 text-primary" />
                  今日学习路径
                </div>
                <h2 className="mt-2 text-2xl font-bold">
                  {!ready ? '读取本机进度…' : completion === 0 ? '从一次拖动开始' : completion >= 100 ? '学习闭环已完成' : `已完成 ${completion}%`}
                </h2>
              </div>
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
                style={{ background: `conic-gradient(#d97706 ${completion * 3.6}deg, hsl(var(--muted)) 0deg)` }}
                aria-label={`学习完成度 ${completion}%`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-card font-mono text-sm font-bold">{completion}%</div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {pathSteps.map((item) => {
                const done = progress.completed.includes(item.id);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`group flex min-h-20 items-center gap-4 rounded-xl border p-4 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      done ? 'border-emerald-700/30 bg-emerald-500/5' : 'border-border/70 hover:border-amber-600/50 hover:bg-muted/35'
                    }`}
                  >
                    {done ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> : <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold">{item.title}</div>
                      <div className="mt-0.5 text-sm text-muted-foreground">{item.desc}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                  </Link>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-lg bg-muted/45 px-3 py-2 text-xs text-muted-foreground">
              <span>本机进度：{ready ? `${progress.xp} XP` : '—'}</span>
              <Link href="/progress" className="font-semibold text-primary hover:underline">查看学习档案 →</Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
