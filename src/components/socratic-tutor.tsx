'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Circle,
  Lightbulb,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLearningProgress } from '@/hooks/use-learning-progress';
import { recordLearningEvidence } from '@/lib/learning-progress';
import {
  TUTOR_STEPS,
  evaluateChoice,
  evaluateTransfer,
  type TutorEvaluation,
} from '@/lib/tutor-engine';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

export function SocraticTutor() {
  const { progress } = useLearningProgress();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState('');
  const [explanation, setExplanation] = useState('');
  const [feedback, setFeedback] = useState<TutorEvaluation | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [wrongAttempts, setWrongAttempts] = useState(0);

  const moveTo = (index: number) => {
    setSelected('');
    setExplanation('');
    setFeedback(null);
    setHintLevel(0);
    setWrongAttempts(0);
    setCurrentIndex(index);
  };

  const step = TUTOR_STEPS[currentIndex];
  const completedTutorSteps = useMemo(
    () => TUTOR_STEPS.filter((item) => progress.completed.includes(item.id)).length,
    [progress.completed],
  );
  const overallPercent = Math.round((completedTutorSteps / TUTOR_STEPS.length) * 100);
  const conceptName = (concept: string) => ({
    rise_thrust: '矢跨比与推力',
    mass_scaling: '自重线性缩放',
    model_limits: '模型证据边界',
  }[concept] ?? concept);

  const submit = () => {
    if (!step || feedback?.correct) return;
    const evaluation = step.kind === 'choice'
      ? (selected ? evaluateChoice(step, selected) : null)
      : evaluateTransfer(explanation, step);
    if (!evaluation) return;

    setFeedback(evaluation);
    recordLearningEvidence({
      taskId: step.id,
      concept: step.concept,
      correct: evaluation.correct,
      xp: step.xp,
    });
    if (!evaluation.correct) setWrongAttempts((count) => count + 1);
  };

  const revealHint = () => {
    if (!step) return;
    setHintLevel((level) => Math.min(step.kind === 'text' ? step.hints.length : 1, level + 1));
  };

  const next = () => {
    if (currentIndex < TUTOR_STEPS.length) moveTo(currentIndex + 1);
  };

  const restart = () => {
    moveTo(0);
  };

  if (currentIndex >= TUTOR_STEPS.length) {
    return (
      <main className="container mx-auto max-w-5xl px-4 py-10 md:px-6">
        <Card className="overflow-hidden border-emerald-700/30">
          <div className="border-b border-emerald-700/20 bg-emerald-500/5 p-6 md:p-8">
            <Badge className="mb-4 bg-emerald-700 text-white hover:bg-emerald-700">5 分钟挑战完成</Badge>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">你已经把“观察”变成了“解释”</h1>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              本机学习档案现已记录 4 个任务证据。掌握度由贝叶斯知识追踪按每次作答更新，只是学习辅助估计，不是考试成绩或研究结论。
            </p>
          </div>
          <CardContent className="grid gap-4 p-6 md:grid-cols-3 md:p-8">
            {(['rise_thrust', 'mass_scaling', 'model_limits'] as const).map((concept) => (
              <div key={concept} className="rounded-xl border bg-muted/20 p-4">
                <div className="text-sm font-semibold">{conceptName(concept)}</div>
                <div className="mt-2 font-mono text-3xl font-bold text-primary">{progress.concepts[concept].mastery}%</div>
                <div className="mt-1 text-xs text-muted-foreground">BKT 掌握概率估计</div>
              </div>
            ))}
          </CardContent>
          <div className="flex flex-col gap-3 border-t p-6 sm:flex-row md:px-8">
            <Link href="/progress" className="flex-1">
              <Button className="min-h-11 w-full gap-2">查看完整学习档案 <ArrowRight className="h-4 w-4" /></Button>
            </Link>
            <Link href="/lab" className="flex-1">
              <Button variant="outline" className="min-h-11 w-full">回到参数实验室</Button>
            </Link>
            <Button variant="ghost" className="min-h-11 gap-2" onClick={restart}>
              <RotateCcw className="h-4 w-4" /> 再练一次
            </Button>
          </div>
        </Card>
      </main>
    );
  }

  const canSubmit = step.kind === 'choice' ? Boolean(selected) : explanation.trim().length >= 8;

  return (
    <main className="container mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-10">
      <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge className="bg-amber-700 text-white hover:bg-amber-700">AI 学习舱 · V2</Badge>
            <Badge variant="outline">离线受控导师</Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">不是直接给答案，而是把思路问出来</h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            每道题先预测，再获得针对误解的反馈；答错可重试与逐层提示。整个过程在本机完成，答题记录不上传。
          </p>
        </div>
        <Link href="/lab">
          <Button variant="ghost" className="min-h-11 gap-2">
            <ArrowLeft className="h-4 w-4" /> 去参数实验室观察
          </Button>
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">学习路线</span>
                <span className="font-mono text-xs text-muted-foreground">{completedTutorSteps} / {TUTOR_STEPS.length}</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-amber-600 transition-[width] motion-reduce:transition-none" style={{ width: `${overallPercent}%` }} />
              </div>
              <ol className="mt-5 space-y-2">
                {TUTOR_STEPS.map((item, index) => {
                  const done = progress.completed.includes(item.id);
                  const active = index === currentIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => moveTo(index)}
                        className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          active ? 'bg-amber-600/10 font-semibold text-amber-800 dark:text-amber-300' : 'text-muted-foreground hover:bg-muted'
                        }`}
                        aria-current={active ? 'step' : undefined}
                      >
                        {done ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> : <Circle className="h-4 w-4 shrink-0" />}
                        <span>{index + 1}. {conceptName(item.concept)}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </CardContent>
          </Card>

          <Card className="border-sky-700/20 bg-sky-500/5">
            <CardContent className="space-y-3 pt-5 text-xs leading-relaxed text-muted-foreground">
              <div className="flex items-center gap-2 font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4 text-sky-600" /> 数据与 AI 边界
              </div>
              <p>当前发布版使用可解释的规则诊断和贝叶斯知识追踪，不调用云端大模型，也不把游客反馈当作研究数据。</p>
              <p>外部大模型只能作为后续受控适配器接入，需单独评估幻觉、成本、延迟与个人信息风险。</p>
            </CardContent>
          </Card>
        </aside>

        <Card className="overflow-hidden border-amber-700/25">
          <CardContent className="p-5 sm:p-7 md:p-9">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
                <BrainCircuit className="h-5 w-5" />
                {step.eyebrow}
              </div>
              <Badge variant="outline">{step.xp} XP</Badge>
            </div>

            <h2 className="text-xl font-bold leading-relaxed md:text-2xl">{step.prompt}</h2>

            {step.kind === 'choice' ? (
              <fieldset className="mt-6 grid gap-3" disabled={Boolean(feedback?.correct)}>
                <legend className="sr-only">选择一个答案</legend>
                {step.choices.map((choice) => {
                  const active = selected === choice.id;
                  return (
                    <label
                      key={choice.id}
                      className={`flex min-h-13 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors focus-within:ring-2 focus-within:ring-primary ${
                        active ? 'border-amber-600 bg-amber-500/10' : 'hover:border-amber-600/50 hover:bg-muted/40'
                      } ${feedback?.correct ? 'cursor-default opacity-75' : ''}`}
                    >
                      <input
                        type="radio"
                        name={step.id}
                        value={choice.id}
                        checked={active}
                        onChange={() => { setSelected(choice.id); setFeedback(null); }}
                        className="h-4 w-4 accent-amber-600"
                      />
                      <span className="font-medium">{choice.label}</span>
                    </label>
                  );
                })}
              </fieldset>
            ) : (
              <div className="mt-6 space-y-2">
                <label htmlFor="transfer-explanation" className="text-sm font-semibold">你的解释</label>
                <Textarea
                  id="transfer-explanation"
                  value={explanation}
                  onChange={(event) => { setExplanation(event.target.value); setFeedback(null); }}
                  placeholder={step.placeholder}
                  rows={5}
                  disabled={Boolean(feedback?.correct)}
                  className="min-h-32 resize-y text-base leading-relaxed"
                  aria-describedby="transfer-rubric"
                />
                <p id="transfer-rubric" className="text-xs leading-relaxed text-muted-foreground">
                  评价关注因果链是否完整，不要求使用相同措辞。
                </p>
              </div>
            )}

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-xl border p-4 text-sm leading-relaxed ${
                  feedback.correct
                    ? 'border-emerald-700/30 bg-emerald-500/8 text-emerald-900 dark:text-emerald-200'
                    : 'border-amber-700/35 bg-amber-500/8'
                }`}
              >
                <div className="mb-1 flex items-center gap-2 font-semibold">
                  {feedback.correct ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Lightbulb className="h-4 w-4 text-amber-600" />}
                  {feedback.correct ? '判断成立' : `再想一步${wrongAttempts > 1 ? ` · 已尝试 ${wrongAttempts} 次` : ''}`}
                </div>
                {feedback.feedback}
              </div>
            )}

            {hintLevel > 0 && !feedback?.correct && (
              <div className="mt-4 rounded-xl border border-sky-700/25 bg-sky-500/8 p-4 text-sm leading-relaxed">
                <div className="mb-1 flex items-center gap-2 font-semibold text-sky-800 dark:text-sky-300">
                  <Lightbulb className="h-4 w-4" /> 分层提示 {hintLevel}
                </div>
                {step.kind === 'text' ? step.hints[Math.min(hintLevel - 1, step.hints.length - 1)] : step.hint}
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center">
              {!feedback?.correct ? (
                <>
                  <Button onClick={submit} disabled={!canSubmit} className="min-h-11 gap-2 bg-amber-700 text-white hover:bg-amber-800">
                    <Send className="h-4 w-4" /> 提交判断
                  </Button>
                  <Button variant="outline" onClick={revealHint} className="min-h-11 gap-2">
                    <Sparkles className="h-4 w-4" /> {hintLevel === 0 ? '给我一个提示' : '再给一层提示'}
                  </Button>
                </>
              ) : (
                <Button onClick={next} className="min-h-11 gap-2 bg-emerald-700 text-white hover:bg-emerald-800">
                  {currentIndex === TUTOR_STEPS.length - 1 ? '查看学习总结' : '下一题'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
