'use client';

import { useState, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, RotateCcw, ArrowRight, Check, X } from 'lucide-react';
import Link from 'next/link';

// 13座桥的猜题数据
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

// SVG桥影剪影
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
    <svg viewBox="0 0 100 90" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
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
  const [gameComplete, setGameComplete] = useState(false);

  // 固定题目顺序，保证不同参与者看到一致的实验材料。
  const questions = useMemo(() => {
    return [...BRIDGE_QUESTIONS];
  }, []);

  const currentQ = questions[currentIndex];
  const isCorrect = selectedAnswer === currentQ?.name;

  const handleAnswer = useCallback((answer: string) => {
    if (selectedAnswer) return;
    setSelectedAnswer(answer);
    setShowResult(true);
    if (answer === currentQ.name) {
      setCorrectCount(prev => prev + 1);
    }
  }, [selectedAnswer, currentQ]);

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setGameComplete(true);
      if (correctCount + (isCorrect ? 0 : 0) >= 10) {
      }
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setCorrectCount(0);
    setGameComplete(false);
  };

  if (gameComplete) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-lg">
        <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-background">
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">
              {correctCount >= 10 ? '🏆' : correctCount >= 7 ? '🎉' : '📚'}
            </div>
            <h2 className="text-2xl font-bold mb-2">挑战完成！</h2>
            <p className="text-4xl font-bold text-primary mb-2">{correctCount}/{questions.length}</p>
            <p className="text-muted-foreground mb-6">
              {correctCount >= 10 ? '古桥大师！你对中国古桥了如指掌' :
               correctCount >= 7 ? '古桥行家！大部分桥都难不倒你' :
               correctCount >= 4 ? '不错的开始，多逛逛桥详情页吧' :
               '去探索古桥列表，认识更多中国古桥吧'}
            </p>

            {correctCount >= 10 && (
              <div className="mb-6 bg-gradient-to-br from-amber-50 to-stone-50 dark:from-amber-950/30 dark:to-stone-900 rounded-xl p-4 border border-amber-300/50">
                <Award className="w-12 h-12 mx-auto mb-2 text-amber-500" />
                <div className="font-bold text-amber-800 dark:text-amber-300">桥韵知音</div>
                <div className="text-xs text-amber-600/60">答满10题，古桥知识达人</div>
              </div>
            )}

            <div className="flex gap-3 justify-center">
              <Button onClick={handleRestart} variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                再来一次
              </Button>
              <Link href="/bridges">
                <Button>
                  探索古桥
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      {/* 进度 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">第 {currentIndex + 1}/{questions.length} 题</span>
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: questions.length }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${
                i < currentIndex ? 'bg-green-500' :
                i === currentIndex ? 'bg-primary animate-pulse' : 'bg-muted'
              }`}
            />
          ))}
        </div>
        <Badge variant="outline" className="text-xs">
          已答对 {correctCount} 题
        </Badge>
      </div>

      {/* 题目卡 */}
      <Card className="mb-6 overflow-hidden">
        {/* 剪影区域 */}
        <div className="bg-gradient-to-b from-muted/50 to-muted/20 p-8 flex items-center justify-center h-48">
          <div className="w-48 h-32 text-foreground/70">
            <BridgeSilhouette type={currentQ.silhouette} />
          </div>
        </div>

        <CardContent className="p-6">
          {/* 三条线索 */}
          <div className="space-y-2 mb-6">
            {currentQ.clues.map((clue, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-primary font-bold text-sm mt-0.5">{i + 1}.</span>
                <span className="text-sm text-foreground/80">{clue}</span>
              </div>
            ))}
          </div>

          {/* 选项 */}
          <div className="grid grid-cols-2 gap-3">
            {currentQ.options.map((option) => {
              const isSelected = selectedAnswer === option;
              const isAnswer = option === currentQ.name;
              const showCorrect = showResult && isAnswer;
              const showWrong = showResult && isSelected && !isAnswer;

              return (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  disabled={!!selectedAnswer}
                  className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                    showCorrect
                      ? 'bg-green-100 dark:bg-green-900/30 border-green-400 text-green-800 dark:text-green-300'
                      : showWrong
                        ? 'bg-red-100 dark:bg-red-900/30 border-red-400 text-red-800 dark:text-red-300'
                        : selectedAnswer
                          ? 'bg-muted/30 border-border opacity-50'
                          : 'bg-card border-border hover:border-primary hover:bg-primary/5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showCorrect && <Check className="w-4 h-4 text-green-600" />}
                    {showWrong && <X className="w-4 h-4 text-red-600" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* 结果 */}
          {showResult && (
            <div className={`mt-4 p-4 rounded-lg ${isCorrect ? 'bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800' : 'bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800'}`}>
              <p className={`text-sm font-medium ${isCorrect ? 'text-green-700 dark:text-green-300' : 'text-amber-700 dark:text-amber-300'}`}>
                {isCorrect ? '答对了！' : `答案是：${currentQ.name}`}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                桥长 {currentQ.length} 米
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 下一题按钮 */}
      {showResult && (
        <Button onClick={handleNext} className="w-full">
          {currentIndex + 1 >= questions.length ? '查看结果' : '下一题'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      )}
    </div>
  );
}
