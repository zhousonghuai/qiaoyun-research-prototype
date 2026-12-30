'use client';

import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { motionTokens } from '@/lib/motion';

// 拱券搭建步骤
const ARCH_STEPS = [
  {
    id: 'foundation',
    name: '拱脚石',
    desc: '拱脚石：拱券的根基，深扎两岸，承受拱圈传来的全部推力',
    icon: '▬',
    color: '#6b5b4a',
    width: 80,
    y: 0,
  },
  {
    id: 'arch_left',
    name: '左拱圈',
    desc: '左拱圈：楔形石块逐层砌筑，形成半圆弧的左半部分',
    icon: '◗',
    color: '#7a6a58',
    width: 70,
    y: 1,
  },
  {
    id: 'arch_right',
    name: '右拱圈',
    desc: '右拱圈：与左拱圈对称合拢，石块间以铁腰铁连接',
    icon: '◖',
    color: '#7a6a58',
    width: 70,
    y: 1,
  },
  {
    id: 'keystone',
    name: '龙门石',
    desc: '龙门石：拱心最后一块，落位即合龙，整道拱券由此锁定',
    icon: '◆',
    color: '#8b7b68',
    width: 30,
    y: 2,
  },
  {
    id: 'spandrel_1',
    name: '东侧小拱',
    desc: '东侧敞肩小拱：减轻桥身重量、洪水时分流减压',
    icon: '◠',
    color: '#9a8a78',
    width: 35,
    y: 3,
  },
  {
    id: 'spandrel_2',
    name: '西侧小拱',
    desc: '西侧敞肩小拱：四个小拱让桥身轻盈，节省石料三成',
    icon: '◠',
    color: '#9a8a78',
    width: 35,
    y: 3,
  },
];

// 洪水测试动画
function FloodTest({ onComplete }: { onComplete: () => void }) {
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState(0);
  const messages = [
    '洪水涌来...',
    '水流冲击四个小拱...',
    '小拱分流，主拱无压！',
    '四道小拱分流而过，桥身安然无恙！',
  ];

  useEffect(() => {
    if (reduceMotion) {
      const done = window.setTimeout(onComplete, 900);
      return () => window.clearTimeout(done);
    }
    const timeouts = [
      window.setTimeout(() => setStage(1), 700),
      window.setTimeout(() => setStage(2), 1700),
      window.setTimeout(() => setStage(3), 2900),
      window.setTimeout(() => setStage(4), 4000),
    ];
    const done = window.setTimeout(onComplete, 5000);
    return () => {
      timeouts.forEach((timeout) => window.clearTimeout(timeout));
      window.clearTimeout(done);
    };
  }, [onComplete, reduceMotion]);

  const message = messages[Math.min(reduceMotion ? 3 : stage, messages.length - 1)];

  return (
    <div className="relative w-full h-64 overflow-hidden rounded-xl bg-gradient-to-b from-sky-200 to-sky-400 dark:from-sky-900 dark:to-sky-950">
      {/* 桥 */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-64">
        {/* 主拱 */}
        <div className="relative h-24">
          <div className="absolute bottom-0 left-0 right-0 h-20 border-t-4 border-amber-800 rounded-t-full bg-amber-700/80" />
          {/* 四个小拱 */}
          <div className="absolute bottom-0 left-2 w-8 h-8 border-t-2 border-l-2 border-r-2 border-amber-800 rounded-t-full bg-amber-600/60" />
          <div className="absolute bottom-0 left-14 w-6 h-6 border-t-2 border-l-2 border-r-2 border-amber-800 rounded-t-full bg-amber-600/60" />
          <div className="absolute bottom-0 right-14 w-6 h-6 border-t-2 border-l-2 border-r-2 border-amber-800 rounded-t-full bg-amber-600/60" />
          <div className="absolute bottom-0 right-2 w-8 h-8 border-t-2 border-l-2 border-r-2 border-amber-800 rounded-t-full bg-amber-600/60" />
        </div>
        {/* 桥面 */}
        <div className="h-3 bg-amber-800 rounded-sm" />
      </div>

      {/* 水面 */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-full origin-bottom bg-gradient-to-t from-blue-600/80 to-blue-400/40"
        initial={{ scaleY: reduceMotion ? 0.72 : 0 }}
        animate={{ scaleY: 0.72 }}
        transition={{ duration: reduceMotion ? 0 : 4.2, ease: 'easeInOut' }}
        style={{ originY: 1 }}
      >
        {/* 水波纹 */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-blue-300/30 rounded-full animate-pulse" />
      </motion.div>

      {/* 消息 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={message}
          initial={reduceMotion ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.smooth }}
          className="absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-lg bg-black/70 px-4 py-2 text-sm font-medium text-white"
        >
          {message}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function ArchBuildGame() {
  const [builtSteps, setBuiltSteps] = useState<string[]>([]);
  const [currentHint, setCurrentHint] = useState('自下而上砌筑赵州桥：点击正确的构件开始搭建');
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [showFloodTest, setShowFloodTest] = useState(false);
  const [floodComplete, setFloodComplete] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<(boolean | null)[]>([null, null, null]);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((callback: () => void, delay: number) => {
    const timer = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((item) => item !== timer);
      callback();
    }, delay);
    timersRef.current.push(timer);
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const nextStep = useMemo(() => {
    return ARCH_STEPS.find((_, i) => i === builtSteps.length);
  }, [builtSteps]);

  const questions = useMemo(() => [
    { q: '赵州桥的敞肩拱设计比西方同类桥梁早约多少年？', answer: true, explanation: '赵州桥建于隋代（约公元605年），其敞肩拱设计比欧洲早约800年' },
    { q: '敞肩拱的小拱只是为了美观装饰？', answer: false, explanation: '小拱有四大功能：减重、泄洪、省料、美观，是实用的工程设计' },
    { q: '龙门石是拱券合龙的最后一块石头？', answer: true, explanation: '龙门石（拱心石）是拱顶最后一块楔形石，落位后整道拱券锁定成型' },
  ], []);

  const handleStepClick = useCallback((stepId: string) => {
    if (isComplete || showFloodTest || showQuiz) return;
    if (builtSteps.includes(stepId)) return;

    if (stepId === nextStep?.id) {
      setBuiltSteps(prev => [...prev, stepId]);
      setCurrentHint(nextStep.desc);

      if (builtSteps.length + 1 === ARCH_STEPS.length) {
        schedule(() => {
          setIsComplete(true);
          setCurrentHint('赵州桥砌筑完成！准备迎接洪水测试...');
          schedule(() => setShowFloodTest(true), 1500);
        }, 800);
      } else {
        const next = ARCH_STEPS[builtSteps.length + 1];
        schedule(() => {
          setCurrentHint(`接下来放置：${next.name}`);
        }, 1200);
      }
    } else {
      setWrongId(stepId);
      setCurrentHint(`顺序不对！应该先放${nextStep?.name}`);
      schedule(() => setWrongId(null), 1000);
    }
  }, [builtSteps, nextStep, isComplete, showFloodTest, showQuiz, schedule]);

  const handleReset = () => {
    clearTimers();
    setBuiltSteps([]);
    setCurrentHint('自下而上砌筑赵州桥：点击正确的构件开始搭建');
    setWrongId(null);
    setIsComplete(false);
    setShowFloodTest(false);
    setFloodComplete(false);
    setShowQuiz(false);
    setQuizAnswers([null, null, null]);
  };

  const allCorrect = quizAnswers.every((a, i) => a === questions[i].answer);
  const handleFloodComplete = useCallback(() => {
    setFloodComplete(true);
    setShowQuiz(true);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* 进度条 */}
      <div className="mb-6 bg-card rounded-xl p-4 border">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-medium text-muted-foreground">砌筑进度</span>
          <span className="text-sm font-bold text-primary">{builtSteps.length}/{ARCH_STEPS.length}</span>
        </div>
        <div className="flex gap-1">
          {ARCH_STEPS.map((step, i) => (
            <div key={step.id} className="flex-1">
              <div className={`h-2 rounded-full transition-all duration-500 ${
                builtSteps.includes(step.id) ? 'bg-amber-500' : 
                step.id === nextStep?.id ? 'bg-amber-300 animate-pulse' : 'bg-muted'
              }`} />
              <div className="text-[9px] text-center mt-1 text-muted-foreground truncate">
                {step.name.slice(0, 3)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 左侧：桥梁可视化 */}
        <div className="bg-card rounded-xl border p-6">
          <h3 className="text-lg font-bold mb-4">赵州桥砌筑图</h3>
          <div className="relative h-72 flex items-end justify-center">
            {/* 桥基 */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-4 bg-stone-400 rounded-sm" />
            
            {/* 拱脚石 */}
            <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 transition-all duration-500 ${
              builtSteps.includes('foundation') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="w-48 h-6 bg-amber-800 rounded-t-sm border-2 border-amber-900" />
            </div>

            {/* 左拱圈 */}
            <div className={`absolute bottom-10 left-[calc(50%-6rem)] transition-all duration-700 ${
              builtSteps.includes('arch_left') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}>
              <div className="w-24 h-20 border-t-4 border-l-4 border-amber-800 rounded-tl-full bg-amber-700/60" />
            </div>

            {/* 右拱圈 */}
            <div className={`absolute bottom-10 right-[calc(50%-6rem)] transition-all duration-700 ${
              builtSteps.includes('arch_right') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}>
              <div className="w-24 h-20 border-t-4 border-r-4 border-amber-800 rounded-tr-full bg-amber-700/60" />
            </div>

            {/* 龙门石 */}
            <div className={`absolute bottom-28 left-1/2 -translate-x-1/2 transition-all duration-500 ${
              builtSteps.includes('keystone') ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}>
              <div className="w-6 h-6 bg-amber-600 border-2 border-amber-800 rotate-45" />
            </div>

            {/* 东侧小拱 */}
            <div className={`absolute bottom-10 left-[calc(50%-4.5rem)] transition-all duration-500 ${
              builtSteps.includes('spandrel_1') ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}>
              <div className="w-10 h-8 border-t-2 border-l-2 border-r-2 border-amber-700 rounded-t-full bg-amber-600/40" />
            </div>

            {/* 西侧小拱 */}
            <div className={`absolute bottom-10 right-[calc(50%-4.5rem)] transition-all duration-500 ${
              builtSteps.includes('spandrel_2') ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}>
              <div className="w-10 h-8 border-t-2 border-l-2 border-r-2 border-amber-700 rounded-t-full bg-amber-600/40" />
            </div>

            {/* 桥面 */}
            {isComplete && (
              <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-52 h-2 bg-amber-900 rounded-sm animate-in fade-in duration-500" />
            )}
          </div>
        </div>

        {/* 右侧：操作面板 */}
        <div className="space-y-4">
          {/* 构件选择 */}
          <div className="bg-card rounded-xl border p-4">
            <h3 className="text-sm font-bold mb-3 text-muted-foreground">选择构件（按正确顺序点击）</h3>
            <div className="grid grid-cols-2 gap-2">
              {ARCH_STEPS.map((step) => {
                const built = builtSteps.includes(step.id);
                const isNext = step.id === nextStep?.id;
                const isWrong = wrongId === step.id;
                
                return (
                  <button
                    key={step.id}
                    onClick={() => handleStepClick(step.id)}
                    disabled={built}
                    className={`p-3 rounded-lg border text-left text-sm transition-all ${
                      built
                        ? 'bg-amber-100 dark:bg-amber-900/30 border-amber-300 dark:border-amber-700 opacity-60'
                        : isWrong
                          ? 'bg-red-100 dark:bg-red-900/30 border-red-400 animate-pulse'
                          : isNext
                            ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-400 hover:border-amber-500 hover:bg-amber-100 dark:hover:bg-amber-900/40 shadow-sm'
                            : 'bg-card border-border hover:border-amber-300 hover:bg-amber-50/50 dark:hover:bg-amber-950/20'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{step.icon}</span>
                      <div>
                        <div className={`font-medium ${built ? 'text-amber-600 line-through' : ''}`}>
                          {step.name}
                        </div>
                        {built && <div className="text-[10px] text-green-600">已砌筑</div>}
                        {isNext && !built && <div className="text-[10px] text-amber-500">← 点击此步</div>}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 提示区 */}
          <div className="bg-card rounded-xl border p-4" role="status" aria-live="polite">
            <p className={`text-sm ${isComplete ? 'text-amber-600 font-bold' : 'text-foreground'}`}>
              {currentHint}
            </p>
          </div>

          {/* 重置 */}
          <Button onClick={handleReset} variant="outline" className="w-full">
            重新砌筑
          </Button>
        </div>
      </div>

      {/* 洪水测试 */}
      {showFloodTest && !floodComplete && (
        <div className="mt-6 bg-card rounded-xl border p-6">
          <h3 className="text-lg font-bold mb-4 text-center">洪水测试</h3>
          <FloodTest onComplete={handleFloodComplete} />
          <p className="text-center text-sm text-muted-foreground mt-4">
            敞肩拱四功：减重 · 泄洪 · 省料 · 美观
          </p>
        </div>
      )}

      {/* 判断题 */}
      {showQuiz && floodComplete && (
        <div className="mt-6 bg-card rounded-xl border p-6">
          <h3 className="text-lg font-bold mb-2 text-center">石作关认证</h3>
          <p className="text-center text-sm text-muted-foreground mb-4">答对3题获得石作徽章</p>
          
          <div className="space-y-4">
            {questions.map((q, idx) => (
              <div key={idx} className="bg-muted/30 rounded-lg p-4">
                <p className="text-sm font-medium mb-2">{idx + 1}. {q.q}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      const newAnswers = [...quizAnswers];
                      newAnswers[idx] = true;
                      setQuizAnswers(newAnswers);
                    }}
                    disabled={quizAnswers[idx] !== null}
                    className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      quizAnswers[idx] === true
                        ? q.answer ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    正确
                  </button>
                  <button
                    onClick={() => {
                      const newAnswers = [...quizAnswers];
                      newAnswers[idx] = false;
                      setQuizAnswers(newAnswers);
                    }}
                    disabled={quizAnswers[idx] !== null}
                    className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      quizAnswers[idx] === false
                        ? !q.answer ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    错误
                  </button>
                </div>
                {quizAnswers[idx] !== null && (
                  <div className={`mt-2 p-2 rounded text-xs ${
                    (quizAnswers[idx] === true) === q.answer ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300' : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                  }`}>
                    {q.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>

          {quizAnswers.every(a => a !== null) && (
            <div className="mt-4 text-center">
              {allCorrect ? (
                <div>
                  <p className="text-green-600 font-bold mb-2">全部答对！你是石作营造师！</p>
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-amber-50 dark:from-amber-900/30 dark:to-amber-950/30 border border-amber-300 rounded-xl px-6 py-4">
                    <span className="text-3xl">🪨</span>
                    <div className="text-left">
                      <div className="font-bold text-amber-800 dark:text-amber-300">石作营造师</div>
                      <div className="text-xs text-amber-600/60">桥韵千载 · 拱券达人</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-amber-600 mb-2">
                    答对 {quizAnswers.filter((a, i) => a === questions[i].answer).length}/3 题
                  </p>
                  <Button onClick={() => setQuizAnswers([null, null, null])} variant="outline">
                    重新答题
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
