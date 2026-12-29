'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { bridges } from '@/data/bridges';
import { ArrowUp, ChevronRight, Expand, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import BridgeTimeline from '@/components/bridge-timeline';
import BridgeAgeChart from '@/components/bridge-age-chart';
import BridgeShadowGallery from '@/components/bridge-shadow-gallery';
import { BridgeModelHero } from '@/components/bridge-model-hero';
import { AnimatedNumber } from '@/components/animated-number';
import { Reveal } from '@/components/reveal';
import { motionTokens, springs } from '@/lib/motion';
import { withBasePath } from '@/lib/utils';

// ======== 阅读进度条 ========
function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 z-[100] h-1 w-full bg-muted/50" aria-hidden="true">
      <motion.div
        className="h-full origin-left bg-primary"
        style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
      />
    </div>
  );
}

// ======== 返回顶部 ========
function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 420);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.92 }}
          transition={springs.snappy}
          whileHover={reduceMotion ? undefined : { y: -3, scale: 1.04 }}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}
          className="fixed bottom-8 right-8 z-50 rounded-full bg-primary p-3 text-primary-foreground shadow-lg hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="回到顶部"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ======== Lightbox 图片弹窗 ========
function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={alt}
        className="relative max-h-[90vh] max-w-[90vw]"
        onClick={(e) => e.stopPropagation()}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: motionTokens.duration.normal, ease: motionTokens.easing.smooth }}
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute -right-2 -top-12 rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="关闭图片预览"
        >
          <X className="h-8 w-8" />
        </button>
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          className="object-contain rounded-lg shadow-2xl"
          style={{ maxHeight: '90vh', width: 'auto', height: 'auto' }}
        />
      </motion.div>
    </motion.div>
  );
}

// ======== 数据可视化：跨度对比柱状图 ========
function BridgeComparisonChart() {
  const reduceMotion = useReducedMotion();

  const sortedBridges = useMemo(
    () => [...bridges].sort((a, b) => b.structure.spanLength - a.structure.spanLength),
    []
  );

  const maxSpan = useMemo(() => Math.max(...bridges.map((b) => b.structure.spanLength)), []);

  const colors = [
    'bg-[#8B5A2B]', 'bg-[#A0522D]', 'bg-[#B22222]',
    'bg-[#8B4513]', 'bg-[#CD853F]', 'bg-[#D2691E]',
    'bg-[#6B4226]', 'bg-[#9C6B3A]', 'bg-[#7B3F00]',
    'bg-[#B8860B]', 'bg-[#8B7355]', 'bg-[#A0522D]',
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4">
      <h3 className="text-2xl font-serif font-bold text-center mb-2 text-foreground">
        古桥跨度对比
      </h3>
      <p className="text-sm text-muted-foreground text-center mb-8 font-serif">
        从最短到最长，一览千年跨度
      </p>
      <div className="space-y-3">
        {sortedBridges.map((bridge, index) => {
          const percent = (bridge.structure.spanLength / maxSpan) * 100;
          return (
            <div key={bridge.id} className="flex items-center gap-3">
              <span className="w-20 text-right text-xs font-serif text-muted-foreground shrink-0">
                {bridge.dynasty}
              </span>
              <span className="w-24 text-sm font-serif font-medium text-foreground truncate shrink-0">
                {bridge.name}
              </span>
              <div className="flex-1 h-7 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full origin-left rounded-full ${colors[index % colors.length]}`}
                  style={{ width: `${percent}%` }}
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: motionTokens.duration.slow,
                    ease: motionTokens.easing.smooth,
                    delay: index * 0.035,
                  }}
                />
              </div>
              <span className="w-16 text-right text-xs font-mono text-muted-foreground shrink-0">
                {bridge.structure.spanLength}m
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ======== 年代对比柱状图 ========
function DynastyTimelineChart() {
  const reduceMotion = useReducedMotion();

  const dynasties = [
    { name: '隋', bridges: bridges.filter((b) => b.dynasty.includes('隋')), color: 'bg-[#8B5A2B]' },
    { name: '唐', bridges: bridges.filter((b) => b.dynasty.includes('唐')), color: 'bg-[#A0522D]' },
    { name: '宋', bridges: bridges.filter((b) => b.dynasty.includes('宋')), color: 'bg-[#B22222]' },
    { name: '金', bridges: bridges.filter((b) => b.dynasty.includes('金')), color: 'bg-[#8B4513]' },
    { name: '明', bridges: bridges.filter((b) => b.dynasty.includes('明')), color: 'bg-[#CD853F]' },
    { name: '清', bridges: bridges.filter((b) => b.dynasty.includes('清')), color: 'bg-[#D2691E]' },
    { name: '近代', bridges: bridges.filter((b) => b.dynasty.includes('近代')), color: 'bg-[#808080]' },
  ];

  const maxCount = Math.max(...dynasties.map((d) => d.bridges.length), 1);

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4">
      <h3 className="text-2xl font-serif font-bold text-center mb-2 text-foreground">
        历代桥梁分布
      </h3>
      <p className="text-sm text-muted-foreground text-center mb-8 font-serif">
        从隋到清，千年造桥智慧的传承
      </p>
      <div className="flex items-end justify-center gap-8 h-48">
        {dynasties.map((d) => {
          const height = d.bridges.length > 0 ? (d.bridges.length / maxCount) * 100 : 10;
          return (
            <div key={d.name} className="flex flex-col items-center gap-2">
              <span className="text-xs font-mono text-muted-foreground">{d.bridges.length}</span>
              <motion.div
                className={`w-16 origin-bottom rounded-t-md ${d.color}`}
                style={{ height: `${height}%` }}
                initial={reduceMotion ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: motionTokens.duration.slow,
                  ease: motionTokens.easing.smooth,
                }}
              />
              <span className="text-sm font-serif font-medium text-foreground">{d.name}</span>
              <div className="text-xs text-muted-foreground text-center">
                {d.bridges.map((b) => (
                  <div key={b.id}>{b.name}</div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ======== 首页主体 ========
export default function HomePage() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const featuredBridges = useMemo(() => bridges.slice(0, 4), []);

  // 获取桥梁图片
  const getBridgeImage = (id: string) => {
    const imageMap: Record<string, string> = {
      zhaozhou: '/bridges/zhaozhou.svg',
      lugou: '/bridges/lugou.svg',
      luoyang: '/bridges/luoyang.svg',
      anping: '/bridges/anping.svg',
      guangji: '/bridges/guangji.svg',
      shiqikong: '/bridges/shiqikong.svg',
      duanqiao: '/bridges/duanqiao.svg',
      jinshui: '/bridges/jinshui.svg',
      feihong: '/bridges/feihong.svg',
      chengyang: '/bridges/chengyang.svg',
      zhengguosi: '/bridges/zhengguosi.svg',
      baodai: '/bridges/baodai.svg',
    };
    return withBasePath(imageMap[id] || '/bridges/default.svg');
  };

  const getBridgeDescription = (id: string) => {
    const descMap: Record<string, string> = {
      zhaozhou: '世界上最早的敞肩式石拱桥，隋代工匠李春的杰作',
      lugou: '北京现存最古老的石造联拱桥，桥栏石狮闻名天下',
      luoyang: '中国现存最早的跨海梁式石桥，宋代桥梁工程的巅峰',
      anping: '中古世界最长的石桥，全长2255米，横跨安海湾',
    };
    return descMap[id] || '';
  };

  return (
    <>
      <ReadingProgressBar />
      <BackToTop />

      <BridgeModelHero />

      {/* ====== 选桥标准 ====== */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <Reveal>
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
              十二条古桥记录，一个先建立证据的起点
            </h2>
            <p className="text-base text-muted-foreground font-serif leading-relaxed max-w-3xl mx-auto">
              赵州桥是第一个可复算基准；其余古桥提供结构类型、时代与地域的横向比较。
              先掌握“参数—反力—证据边界”的学习方法，再带着问题探索十二座古桥。
            </p>
          </div>
        </Reveal>
      </section>

      {/* ====== 千年时间轴 ====== */}
      <BridgeTimeline />

      {/* ====== 桥龄排行 ====== */}
      <BridgeAgeChart />

      {/* ====== 桥影长廊 ====== */}
      <BridgeShadowGallery />

      {/* ====== 精选桥梁 ====== */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-center text-foreground mb-12">
              精选古桥
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredBridges.map((bridge, index) => (
              <Reveal key={bridge.id} delay={index * 0.06} className="h-full">
                <div className="relative h-full">
                  <Link
                    href={`/bridges/${bridge.id}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={getBridgeImage(bridge.id)}
                        alt={bridge.name}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-serif font-bold text-white mb-1">
                          {bridge.name}
                        </h3>
                        <p className="text-sm text-white/70 font-serif">
                          {bridge.dynasty} · 跨度 {bridge.structure.spanLength}m
                        </p>
                      </div>
                    </div>
                    <div className="flex-1 p-5">
                      <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                        {getBridgeDescription(bridge.id)}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-primary text-sm font-serif">
                        查看详情 <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({ src: getBridgeImage(bridge.id), alt: bridge.name })
                    }
                    className="absolute right-3 top-3 z-10 rounded-full bg-black/35 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label={`放大查看${bridge.name}`}
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.08}>
            <div className="text-center mt-10">
              <Link
                href="/bridges"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-serif text-sm hover:bg-primary/90 transition-all duration-300"
              >
                查看全部古桥 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ====== 数据可视化 ====== */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <BridgeComparisonChart />
        </div>
      </section>

      {/* ====== 统计数字 ====== */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { num: 12, label: '古桥科普记录' },
                { num: 1, label: '可复算力学算例' },
                { num: 3, label: '公开核验来源' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <AnimatedNumber
                    value={stat.num}
                    className="mb-1 block font-serif text-3xl font-bold text-primary md:text-4xl"
                  />
                  <div className="text-sm text-muted-foreground font-serif">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox
            key="bridge-lightbox"
            src={lightbox.src}
            alt={lightbox.alt}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
