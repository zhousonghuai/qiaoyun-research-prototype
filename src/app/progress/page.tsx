'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  FlaskConical,
  LockKeyhole,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useLearningProgress } from '@/hooks/use-learning-progress';
import {
  getLearningCompletion,
  resetLearningProgress,
  TOTAL_LEARNING_TASKS,
  type ConceptId,
} from '@/lib/learning-progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const CONCEPTS: Array<{ id: ConceptId; name: string; description: string }> = [
  { id: 'rise_thrust', name: '矢跨比与水平推力', description: '能解释为什么拱越坦，H 越大，并能把公式关系说清楚。' },
  { id: 'mass_scaling', name: '自重线性缩放', description: '能区分几何决定的力的比例与总重决定的力的绝对量。' },
  { id: 'model_limits', name: '模型证据边界', description: '能区分反力趋势、真实承载力和未被模型覆盖的复杂作用。' },
];

const TASKS = [
  { id: 'lab-explore', title: '在实验室改变拱矢与质量', href: '/lab', xp: 10, icon: FlaskConical },
  { id: 'tutor-q1', title: '预测：拱变坦后 H 如何变化', href: '/tutor', xp: 20, icon: Sparkles },
  { id: 'tutor-q2', title: '诊断：质量增加 10% 的缩放关系', href: '/tutor', xp: 20, icon: Sparkles },
  { id: 'tutor-q3', title: '辨界：模型可以直接支持什么', href: '/tutor', xp: 25, icon: BookOpenCheck },
  { id: 'tutor-q4', title: '迁移：完整解释矢跨比与推力', href: '/tutor', xp: 30, icon: BookOpenCheck },
];

export default function ProgressPage() {
  const { progress, ready } = useLearningProgress();
  const completion = getLearningCompletion(progress);
  const completed = progress.completed.length;
  const nextTask = TASKS.find((task) => !progress.completed.includes(task.id));

  if (!ready) {
    return (
      <main className="container mx-auto max-w-6xl px-4 py-10">
        <div className="h-[520px] animate-pulse rounded-2xl bg-muted" aria-label="正在读取本机学习档案" />
      </main>
    );
  }

  return (
    <main className="container mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-10">
      <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge variant="outline" className="mb-3">V2 本机学习档案</Badge>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">看见自己已经学会了什么</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            这里展示规则诊断与贝叶斯知识追踪生成的本地学习反馈；记录只保存在当前浏览器，不上传，也不作为正式实验数据。
          </p>
        </div>
        <Button
          variant="outline"
          className="min-h-11 gap-2"
          onClick={() => {
            if (window.confirm('清除当前浏览器里的 V2 学习进度？此操作只影响本机档案。')) resetLearningProgress();
          }}
        >
          <RotateCcw className="h-4 w-4" /> 重置本机进度
        </Button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
        <Card className="overflow-hidden border-amber-700/30">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div
                className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full"
                style={{ background: `conic-gradient(#d97706 ${completion * 3.6}deg, hsl(var(--muted)) 0deg)` }}
                role="img"
                aria-label={`总体任务完成度 ${completion}%`}
              >
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-card">
                  <span className="font-mono text-3xl font-bold">{completion}%</span>
                  <span className="text-xs text-muted-foreground">任务完成度</span>
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-amber-700 text-white hover:bg-amber-700">学习伙伴</Badge>
                  <span className="font-mono text-sm font-semibold">{progress.xp} XP</span>
                </div>
                <h2 className="mt-3 text-2xl font-bold">
                  {completed === 0 ? '从一次观察开始' : completed >= TOTAL_LEARNING_TASKS ? '学习闭环已完成' : '下一步已经准备好'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {completed === 0
                    ? '先进入参数实验室拖动两个滑块，让“更坦 = 更大推力”先变成一个可见现象。'
                    : completed >= TOTAL_LEARNING_TASKS
                      ? '你已完成观察、预测、诊断、辨界和迁移解释。可以复习薄弱概念或重新走一遍路径。'
                      : '建议按顺序完成下一项任务；答错不会扣分，系统会根据证据重新估计掌握概率。'}
                </p>
                {nextTask && (
                  <Link href={nextTask.href} className="mt-4 inline-flex">
                    <Button className="min-h-11 gap-2 bg-amber-700 text-white hover:bg-amber-800">
                      继续：{nextTask.title} <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-sky-700/25 bg-sky-500/5">
          <CardContent className="space-y-3 pt-6 text-sm leading-relaxed">
            <div className="flex items-center gap-2 font-semibold">
              <LockKeyhole className="h-5 w-5 text-sky-600" /> 本机数据说明
            </div>
            <p className="text-muted-foreground">存储位置：当前浏览器 localStorage。没有账号、姓名、手机号或设备指纹。</p>
            <p className="text-muted-foreground">用途：仅调整提示、复习顺序和本页显示，不进入论文实验结果、赛事评审或后台数据库。</p>
          </CardContent>
        </Card>
      </div>

      <section className="mt-10" aria-labelledby="concept-heading">
        <div className="mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h2 id="concept-heading" className="text-xl font-bold">概念掌握概率估计</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {CONCEPTS.map((concept) => {
            const state = progress.concepts[concept.id];
            return (
              <Card key={concept.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold">{concept.name}</h3>
                    <span className="font-mono text-2xl font-bold text-primary">{state.mastery}%</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none" style={{ width: `${state.mastery}%` }} />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{concept.description}</p>
                  <div className="mt-3 text-xs text-muted-foreground">
                    作答 {state.attempts} 次 · 正确 {state.correct} 次
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="path-heading">
        <div className="mb-4 flex items-center gap-2">
          <BookOpenCheck className="h-5 w-5 text-primary" />
          <h2 id="path-heading" className="text-xl font-bold">五项学习任务</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {TASKS.map((task) => {
            const done = progress.completed.includes(task.id);
            const Icon = task.icon;
            return (
              <Link
                key={task.id}
                href={task.href}
                className={`flex min-h-20 items-center gap-4 rounded-xl border p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  done ? 'border-emerald-700/25 bg-emerald-500/5' : 'hover:bg-muted/40'
                }`}
              >
                {done ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> : <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />}
                <Icon className="hidden h-5 w-5 shrink-0 text-primary sm:block" />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{task.title}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{done ? '已完成，可随时复习' : `待完成 · +${task.xp} XP`}</div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
