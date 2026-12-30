'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, RotateCcw, ArrowRight, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motionTokens } from '@/lib/motion';

// 12座桥的猜题数据（固定题序，保证不同参与者看到一致的科普材料）
const BRIDGE_QUESTIONS = [
  {
    id: 'zhaozhou', name: '赵州桥',
    clues: ['河北赵县', '隋代 · 敞肩坦弧石拱', '世界上最早的敞肩拱，比欧洲早约800年'],
    options: ['赵州桥', '卢沟桥', '洛阳桥', '安平桥'],
    silhouette: 'single-arch',
    length: 50.82,
  },
  {
    id: 'lugou', name: '卢沟桥',
    clues: ['北京丰台', '金代 · 联拱石桥', '马可波罗称其为"世界上最好的桥"'],
    options: ['卢沟桥', '宝带桥', '金水桥', '镇国寺桥'],
    silhouette: 'multi-arch',
    length: 266.5,
  },
  {
    id: 'luoyang', name: '洛阳桥',
    clues: ['福建泉州', '宋代 · 跨海梁式石桥', '首创筏型基础和种蛎固基法'],
    options: ['洛阳桥', '安平桥', '广济桥', '泰顺飞虹桥'],
    silhouette: 'beam-bridge',
    length: 834,
  },
  {
    id: 'guangji', name: '广济桥',
    clues: ['广东潮州', '宋代 · 梁桥与浮桥结合', '世界上最早的启闭式桥梁'],
    options: ['广济桥', '洛阳桥', '安平桥', '程阳风雨桥'],
    silhouette: 'float-bridge',
    length: 518,
  },
  {
    id: 'jinshui', name: '金水桥',
    clues: ['北京故宫', '明代 · 宫苑石桥', '天安门前的汉白玉拱桥'],
    options: ['金水桥', '卢沟桥', '宝带桥', '赵州桥'],
    silhouette: 'single-arch',
    length: 30,
  },
  {
    id: 'baodai', name: '宝带桥',
    clues: ['江苏苏州', '唐代 · 多孔连拱', '53孔纤道桥，中国最长多孔桥'],
    options: ['宝带桥', '安平桥', '卢沟桥', '镇国寺桥'],
    silhouette: 'many-arch',
    length: 317,
  },
  {
    id: 'duanqiao', name: '断桥',
    clues: ['浙江杭州', '唐代始建 · 西湖名胜', '白娘子与许仙相会之地'],
    options: ['断桥', '金水桥', '泰顺飞虹桥', '下灶桥'],
    silhouette: 'single-arch',
    length: 8.8,
  },
  {
    id: 'chengyang', name: '程阳风雨桥',
    clues: ['广西三江', '清代 · 侗族廊桥', '不用一钉一铆，全木结构风雨桥'],
    options: ['程阳风雨桥', '泰顺飞虹桥', '镇国寺桥', '宝带桥'],
    silhouette: 'covered-bridge',
    length: 76,
  },
  {
    id: 'taishun', name: '泰顺飞虹桥',
    clues: ['浙江泰顺', '北宋 · 编木拱廊桥', '《清明上河图》中的虹桥结构活化石'],
    options: ['泰顺飞虹桥', '程阳风雨桥', '洛阳桥', '安平桥'],
    silhouette: 'covered-bridge',
    length: 26,
  },
  {
    id: 'anping', name: '安平桥',
    clues: ['福建晋江', '宋代 · 梁式石桥', '天下无桥长此桥——2255米'],
    options: ['安平桥', '洛阳桥', '宝带桥', '广济桥'],
    silhouette: 'long-beam',
    length: 2255,
  },
  {
    id: 'fengyu', name: '镇国寺桥',
    clues: ['浙江庆元', '清代 · 木拱廊桥', '深山中的廊桥，连接五大堡乡'],
    options: ['镇国寺桥', '程阳风雨桥', '泰顺飞虹桥', '下灶桥'],
    silhouette: 'covered-bridge',
    length: 15,
  },
  {
    id: 'xiazao', name: '下灶桥',
    clues: ['广东', '宋代 · 小型石梁桥', '乡间古桥，见证岭南水乡'],
    options: ['下灶桥', '广济桥', '金水桥', '断桥'],
    silhouette: 'beam-bridge',
    length: 12,
  },
];

function BridgeSilhouette({ type }: { type: string }) {
  const paths: Record<string, string> = {
    'single-arch': 'M 20 80 Q 50 30 80 80 L 80 85 L 20 85 Z',
    'multi-arch': 'M 10 80 Q 25 50 40 80 Q 55 50 70 80 Q 85 50 100 80 L 100 85 L 10 85 Z',
    'beam-bridge': 'M 10 70 L 15 70 L 15 85 L 10 85 Z M 85 70 L 90 70 L 90 85 L 85 85 Z M 10 70 L 90 70 L 90 75 L 10 75 Z',
    'many-arch': 'M 5 80 Q 12 65 19 80 Q 26 65 33 80 Q 40 65 47 80 Q 54 65 61 80 Q 68 65 75 80 Q 82 65 89 80 Q 96 65 103 80 L 103 85 L 5 85 Z',
    'float-bridge': 'M 5 75 L 30 75 L 30 80 L 5 80 Z M 35 75 L 65 75 L 65 80 L 35 80 Z M 70 75 L 95 75 L 95 80 L 70 80 Z M 10 80 L 10 85 M 50 80 L 50 85 M 90 80 L 90 85',
    'covered-bridge': 'M 15 80 Q 50 40 85 80 L 85 85 L 15 85 Z M 30 55 L 30 45 L 50 35 L 70 45 L 70 55',
    'long-beam': 'M 5 75 L 195 75 L 195 80 L 5 80 Z M 5 80 L 5 85 M 50 80 L 50 85 M 100 80 L 100 85 M 150 80 L 150 85 M 195 80 L 195 85',
  };

  return (
    <svg viewBox="0 0 100 90" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path
        d={paths[type] || paths['single-arch']}
        fill="currentColor"
        className="text-foreground/80"
        stroke="currentColor"
        strokeWidth="0.5"
      />
    </svg>
  );
}

export default function BridgeGuessGame() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<Array<{ name: string; selected: string; length: number }>>([]);
  const [gameComplete, setGameComplete] = useState(false);
  const reduceMotion = useReducedMotion();

  const questions = useMemo(() => [...BRIDGE_QUESTIONS], []);
  const currentQ = questions[currentIndex];
  const isCorrect = selectedAnswer === currentQ?.name;

  const handleAnswer = useCallback((answer: string) => {
    if (selectedAnswer || !currentQ) return;
    setSelectedAnswer(answer);
    setShowResult(true);
    if (answer === currentQ.name) {
      setCorrectCount((prev) => prev + 1);
    } else {
      setWrongAnswers((prev) => [
        ...prev,
        { name: currentQ.name, selected: answer, length: currentQ.length },
      ]);
    }
  }, [selectedAnswer, currentQ]);

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= questions.length) {
      setGameComplete(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedAnswer(null);
    setShowResult(false);
  }, [currentIndex, questions.length]);

  useEffect(() => {
    if (gameComplete) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (showResult) {
        if (event.key === 'Enter') {
          event.preventDefault();
          handleNext();
        }
        return;
      }

      const optionIndex = Number(event.key) - 1;
      if (Number.isInteger(optionIndex) && optionIndex >= 0 && optionIndex < currentQ.options.length) {
        event.preventDefault();
        handleAnswer(currentQ.options[optionIndex]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQ, gameComplete, handleAnswer, handleNext, showResult]);

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setCorrectCount(0);
    setWrongAnswers([]);
    setGameComplete(false);
  };

  if (gameComplete) {
    return (
      <div className="container mx-auto max-w-lg px-4 py-12">
        <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-background">
          <CardContent className="p-8 text-center">
            <div className="mb-4 text-6xl" aria-hidden="true">
              {correctCount >= 10 ? '🏆' : correctCount >= 7 ? '🎉' : '📚'}
            </div>
            <h2 className="mb-2 text-2xl font-bold">挑战完成！</h2>
            <p className="mb-2 text-4xl font-bold text-primary" aria-live="polite">
              {correctCount}/{questions.length}
            </p>
            <p className="mb-6 text-muted-foreground">
              {correctCount >= 10 ? '古桥大师！你对中国古桥了如指掌' :
               correctCount >= 7 ? '古桥行家！大部分桥都难不倒你' :
               correctCount >= 4 ? '不错的开始，多逛逛桥详情页吧' :
               '去探索古桥列表，认识更多中国古桥吧'}
            </p>

            {correctCount >= 10 && (
              <div className="mb-6 rounded-xl border border-amber-300/50 bg-gradient-to-br from-amber-50 to-stone-50 p-4 dark:from-amber-950/30 dark:to-stone-900">
                <Award className="mx-auto mb-2 h-12 w-12 text-amber-500" />
                <div className="font-bold text-amber-800 dark:text-amber-300">桥韵知音</div>
                <div className="text-xs text-amber-600/60">答对 10 题以上，古桥知识达人</div>
              </div>
            )}

            {wrongAnswers.length > 0 && (
              <div className="mb-6 rounded-xl border border-amber-200/70 bg-amber-50/60 p-4 text-left dark:border-amber-900/60 dark:bg-amber-950/20">
                <h3 className="mb-2 text-sm font-semibold">错题回顾</h3>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  {wrongAnswers.map((item) => (
                    <li key={item.name}>
                      <span className="font-medium text-foreground">{item.name}</span>
                      {' · '}你选了“{item.selected}” · 桥长 {item.length} 米
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-3">
              <Button onClick={handleRestart} variant="outline">
                <RotateCcw className="mr-2 h-4 w-4" />
                再来一次
              </Button>
              <Button asChild>
                <Link href="/bridges">
                  探索古桥
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      {/* 进度 */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">第 {currentIndex + 1}/{questions.length} 题</span>
        <div
          className="flex items-center gap-1"
          role="progressbar"
          aria-label="猜题进度"
          aria-valuemin={1}
          aria-valuemax={questions.length}
          aria-valuenow={currentIndex + 1}
        >
          {Array.from({ length: questions.length }).map((_, i) => (
            <div
              key={i}
              aria-hidden="true"
              className={`h-2 w-2 rounded-full transition-all ${
                i < currentIndex ? 'bg-green-500' :
                i === currentIndex ? 'bg-primary animate-pulse' : 'bg-muted'
              }`}
            />
          ))}
        </div>
        <Badge variant="outline" className="text-xs" aria-live="polite">
          已答对 {correctCount} 题
        </Badge>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentIndex}
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
          className="mb-6"
        >
          <Card className="overflow-hidden">
            <div className="flex h-48 items-center justify-center bg-gradient-to-b from-muted/50 to-muted/20 p-8">
              <motion.div
                className="h-32 w-48 text-foreground/70"
                initial={reduceMotion ? false : { scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: reduceMotion ? 0 : 0.08, duration: motionTokens.duration.slow, ease: motionTokens.easing.smooth }}
              >
                <BridgeSilhouette type={currentQ.silhouette} />
              </motion.div>
            </div>

            <CardContent className="p-6">
              <div className="mb-6 space-y-2">
                {currentQ.clues.map((clue, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="mt-0.5 text-sm font-bold text-primary">{i + 1}.</span>
                    <span className="text-sm text-foreground/80">{clue}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {currentQ.options.map((option, index) => {
                  const isSelected = selectedAnswer === option;
                  const isAnswer = option === currentQ.name;
                  const showCorrect = showResult && isAnswer;
                  const showWrong = showResult && isSelected && !isAnswer;

                  return (
                    <motion.button
                      key={option}
                      type="button"
                      onClick={() => handleAnswer(option)}
                      disabled={!!selectedAnswer}
                      whileTap={!selectedAnswer && !reduceMotion ? { scale: 0.98 } : undefined}
                      className={`rounded-lg border p-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-default ${
                        showCorrect
                          ? 'border-green-400 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                          : showWrong
                            ? 'border-red-400 bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                            : selectedAnswer
                              ? 'border-border bg-muted/30 opacity-50'
                              : 'border-border bg-card hover:border-primary hover:bg-primary/5'
                      }`}
                      aria-pressed={isSelected}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span>
                          <span className="mr-2 font-mono text-[10px] text-muted-foreground">{index + 1}</span>
                          {option}
                        </span>
                        {showCorrect && <Check className="h-4 w-4 shrink-0 text-green-600" />}
                        {showWrong && <X className="h-4 w-4 shrink-0 text-red-600" />}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence initial={false}>
                {showResult && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.smooth }}
                    className={`mt-4 rounded-lg border p-4 ${
                      isCorrect
                        ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/20'
                        : 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/20'
                    }`}
                    aria-live="polite"
                  >
                    <p className={`text-sm font-medium ${isCorrect ? 'text-green-700 dark:text-green-300' : 'text-amber-700 dark:text-amber-300'}`}>
                      {isCorrect ? '答对了！' : `答案是：${currentQ.name}`}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">桥长 {currentQ.length} 米</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {showResult && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.smooth }}
          >
            <Button onClick={handleNext} className="w-full">
              {currentIndex + 1 >= questions.length ? '查看结果' : '下一题'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-4 text-center text-[11px] text-muted-foreground">
        键盘：数字 1–4 选择答案，Enter 继续下一题
      </p>
    </div>
  );
}
