'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { bridges } from '@/data/bridges';
import { ArrowUp, ChevronRight, Expand, MapPin, X } from 'lucide-react';
import BridgeTimeline from '@/components/bridge-timeline';
import BridgeAgeChart from '@/components/bridge-age-chart';
import BridgeShadowGallery from '@/components/bridge-shadow-gallery';
import { withBasePath } from '@/lib/utils';

// ======== 阅读进度条 ========
function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 z-[100] w-full h-1 bg-muted/50">
      <div
        className="h-full bg-primary transition-all duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

// ======== 返回顶部 ========
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 z-50 p-3 rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label="回到顶部"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

// ======== Lightbox 图片弹窗 ========
function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/80 hover:text-white p-2 transition-colors"
        aria-label="关闭"
      >
        <X className="w-8 h-8" />
      </button>
      <div className="relative max-w-[90vw] max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          className="object-contain rounded-lg shadow-2xl"
          style={{ maxHeight: '90vh', width: 'auto', height: 'auto' }}
        />
      </div>
    </div>
  );
}

// ======== 数据可视化：跨度对比柱状图 ========
function BridgeComparisonChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  const sortedBridges = useMemo(
    () => [...bridges].sort((a, b) => b.structure.spanLength - a.structure.spanLength),
    []
  );

  const maxSpan = useMemo(() => Math.max(...bridges.map((b) => b.structure.spanLength)), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (chartRef.current) observer.observe(chartRef.current);
    // 兜底：观察器未触发（不滚动/整页截图/webview）也强制渲染柱状图
    const fallback = setTimeout(() => setAnimated(true), 900);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, []);

  const colors = [
    'bg-[#8B5A2B]', 'bg-[#A0522D]', 'bg-[#B22222]',
    'bg-[#8B4513]', 'bg-[#CD853F]', 'bg-[#D2691E]',
    'bg-[#6B4226]', 'bg-[#9C6B3A]', 'bg-[#7B3F00]',
    'bg-[#B8860B]', 'bg-[#8B7355]', 'bg-[#A0522D]',
  ];

  return (
    <div ref={chartRef} className="w-full max-w-4xl mx-auto py-12 px-4">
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
                <div
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${colors[index % colors.length]}`}
                  style={{ width: animated ? `${percent}%` : '0%' }}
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
  const chartRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (chartRef.current) observer.observe(chartRef.current);
    // 兜底：观察器未触发（不滚动/整页截图/webview）也强制渲染柱状图
    const fallback = setTimeout(() => setAnimated(true), 900);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, []);

  return (
    <div ref={chartRef} className="w-full max-w-4xl mx-auto py-12 px-4">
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
              <div
                className={`w-16 rounded-t-md transition-all duration-1000 ease-out ${d.color}`}
                style={{ height: animated ? `${height}%` : '0%' }}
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

      {/* ====== 首屏 Hero 大图 ====== */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* 背景图 */}
        <div className="absolute inset-0">
          <Image
            src={withBasePath('/bridges/zhaozhou.svg')}
            alt="赵州桥全景"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* 装饰性纹理叠加 */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30Z' fill='white' fill-opacity='0.1'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* 内容 */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <div className="animate-fade-in-up">
            <p className="text-sm md:text-base tracking-[0.3em] text-amber-300/90 font-serif mb-6">
              千年虹影 · 中国古桥的数字重生
            </p>
            <h1 className="text-4xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight tracking-wider">
              桥韵千载
              <br />
              <span className="text-2xl md:text-4xl text-amber-300/90">古桥结构科普与可追溯模型研究原型</span>
            </h1>
            <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto mb-10 font-serif leading-relaxed">
              用三维交互呈现古桥结构智慧
              <br className="hidden md:block" />
              并为赵州桥算例公开来源、公式、假设与复算结果
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/bridges"
                className="inline-flex items-center gap-2 px-8 py-3 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-serif text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                古桥探索
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/bridges/zhaozhou"
                className="inline-flex items-center gap-2 px-8 py-3 bg-amber-900/60 hover:bg-amber-800/80 text-white rounded-lg font-serif text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                赵州桥真实数据算例
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3 border border-white/30 hover:border-white/50 text-white/80 hover:text-white rounded-lg font-serif text-base transition-all duration-300 backdrop-blur-sm"
              >
                关于
              </Link>
            </div>
          </div>
        </div>

        {/* 滚动指示器 */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* ====== 选桥标准 ====== */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
            十二条古桥记录，一个先建立证据的起点
          </h2>
          <p className="text-base text-muted-foreground font-serif leading-relaxed max-w-3xl mx-auto">
            这十二座桥代表了中国古桥的七种核心结构类型——从拱桥、梁桥到木拱廊桥、连拱桥，
            从隋唐到明清，跨越1400年，每一座都是中国桥梁工程史上的里程碑。
            这里不是简单的资料整理，而是一次对古代工匠智慧的深度解读与数字重现。
          </p>
        </div>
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
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center text-foreground mb-12">
            精选古桥
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredBridges.map((bridge) => (
              <Link
                key={bridge.id}
                href={`/bridges/${bridge.id}`}
                className="group relative overflow-hidden rounded-xl bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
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
                  {/* 查看详情按钮 */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setLightbox({ src: getBridgeImage(bridge.id), alt: bridge.name });
                      }}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      aria-label="放大查看"
                    >
                      <Expand className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-muted-foreground font-serif leading-relaxed">
                    {getBridgeDescription(bridge.id)}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-primary text-sm font-serif">
                    查看详情 <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/bridges"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-serif text-sm hover:bg-primary/90 transition-all duration-300"
            >
              查看全部古桥 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { num: '12', label: '古桥科普记录' },
              { num: '1', label: '可复算力学算例' },
              { num: '3', label: '公开核验来源' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="mb-1 font-serif text-3xl font-bold text-primary md:text-4xl">
                  {stat.num}
                </div>
                <div className="text-sm text-muted-foreground font-serif">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== Footer ====== */}
      <footer className="py-8 border-t border-border bg-muted/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground font-serif">
            桥韵千载 · 古桥三维科普与可追溯结构模型研究原型
          </p>
          <p className="text-xs text-muted-foreground/60 mt-2 font-serif">
            传播结构智慧，也公开证据边界
          </p>
        </div>
      </footer>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}
