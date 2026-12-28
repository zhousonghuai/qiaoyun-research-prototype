'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CircleHelp, Gauge, RotateCcw, Sparkles } from 'lucide-react';
import { threeHingedParabolicArch } from '@/lib/arch-model.mjs';
import { recordLabExploration } from '@/lib/learning-progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const SPAN_M = 37.02;
const BASE_RISE_M = 7.23;
const BASE_MASS_T = 2800;
const BASE = threeHingedParabolicArch({ spanM: SPAN_M, riseM: BASE_RISE_M, totalMassT: BASE_MASS_T });

const fmt = (value: number, digits = 2) =>
  value.toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function ArchParameterLab() {
  const [rise, setRise] = useState(BASE_RISE_M);
  const [mass, setMass] = useState(BASE_MASS_T);
  const [touched, setTouched] = useState(false);

  const result = useMemo(
    () => threeHingedParabolicArch({ spanM: SPAN_M, riseM: rise, totalMassT: mass }),
    [rise, mass],
  );
  const base = result.baseline;
  const thrustDelta = ((base.horizontalThrustMN / BASE.baseline.horizontalThrustMN - 1) * 100);
  const massDelta = ((mass / BASE_MASS_T - 1) * 100);

  useEffect(() => {
    if (touched) recordLabExploration();
  }, [touched, rise, mass]);

  const updateRise = (value: number) => {
    setTouched(true);
    setRise(value);
  };
  const updateMass = (value: number) => {
    setTouched(true);
    setMass(value);
  };
  const reset = () => {
    setRise(BASE_RISE_M);
    setMass(BASE_MASS_T);
    setTouched(false);
  };

  const width = 720;
  const baselineY = 238;
  const left = 88;
  const right = 632;
  const center = width / 2;
  const scaleY = 21;
  const archPath = (riseM: number) => {
    const crownY = baselineY - riseM * scaleY;
    const controlY = 2 * crownY - baselineY;
    return `M ${left} ${baselineY} Q ${center} ${controlY} ${right} ${baselineY}`;
  };
  const thrustPx = 34 + (base.horizontalThrustMN / 26) * 62;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge className="bg-amber-700 text-white hover:bg-amber-700">V2 参数实验室</Badge>
            <Badge variant="outline">离线实时重算</Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">拖一拖，看见“更坦”为什么更费力</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
            固定赵州桥官方净跨 37.02 m，只改变拱矢 f 与全桥质量情景值。观察理想等代三铰拱的支座反力如何响应。
          </p>
        </div>
        <Button variant="outline" onClick={reset} className="min-h-11 shrink-0 gap-2">
          <RotateCcw className="h-4 w-4" />
          恢复官方参数
        </Button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.8fr)]">
        <Card className="overflow-hidden border-amber-700/25">
          <div
            className="border-b border-border/60 bg-muted/25 p-4 sm:p-6"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(120,113,108,.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,113,108,.08) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          >
            <svg viewBox="0 0 720 290" className="h-auto w-full" role="img" aria-label={`等代抛物线拱，拱矢 ${rise.toFixed(2)} 米，水平推力 ${base.horizontalThrustMN.toFixed(2)} 兆牛`}>
              <defs>
                <marker id="lab-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706" />
                </marker>
                <marker id="lab-arrow-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#0284c7" />
                </marker>
              </defs>

              <line x1="34" y1={baselineY + 8} x2="686" y2={baselineY + 8} stroke="currentColor" strokeOpacity=".2" strokeWidth="2" />
              <path d={archPath(BASE_RISE_M)} fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="10" strokeDasharray="7 8" />
              <path d={archPath(rise)} fill="none" stroke="#b45309" strokeWidth="13" strokeLinecap="round" />

              <circle cx={left} cy={baselineY} r="8" fill="#0284c7" />
              <circle cx={right} cy={baselineY} r="8" fill="#b45309" />
              <rect x={left - 24} y={baselineY + 8} width="48" height="12" rx="2" fill="currentColor" fillOpacity=".14" />
              <rect x={right - 24} y={baselineY + 8} width="48" height="12" rx="2" fill="currentColor" fillOpacity=".14" />

              <line x1={left - 8} y1={baselineY - 2} x2={left - 8 - thrustPx} y2={baselineY - 2} stroke="#0284c7" strokeWidth="5" markerEnd="url(#lab-arrow-sky)" />
              <line x1={right + 8} y1={baselineY - 2} x2={right + 8 + thrustPx} y2={baselineY - 2} stroke="#d97706" strokeWidth="5" markerEnd="url(#lab-arrow-amber)" />

              <line x1={center} y1="12" x2={center} y2={12 + 22 + (mass - 2000) / 35} stroke="#78716c" strokeWidth="4" strokeOpacity=".6" markerEnd="url(#lab-arrow-amber)" />
              <text x={center + 12} y="27" fontSize="12" fill="currentColor" fillOpacity=".62">等效总重 {mass} t</text>

              <text x={left - thrustPx} y={baselineY - 12} fontSize="13" fontWeight="700" fill="#0284c7">H = {fmt(base.horizontalThrustMN)} MN</text>
              <text x={right - 68} y={baselineY - 12} fontSize="13" fontWeight="700" fill="#d97706">H = {fmt(base.horizontalThrustMN)} MN</text>
              <text x={center} y="278" textAnchor="middle" fontSize="12" fill="currentColor" fillOpacity=".58">虚线：官方基准 f = 7.23 m　｜　实线：当前等代抛物线</text>
            </svg>
          </div>

          <CardContent className="grid gap-6 p-5 sm:p-6 md:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label htmlFor="rise-slider" className="text-sm font-semibold">拱矢 f（拱顶到拱脚连线）</label>
                <output htmlFor="rise-slider" className="rounded-md bg-muted px-2 py-1 font-mono text-sm font-bold text-amber-700 dark:text-amber-400">
                  {rise.toFixed(2)} m
                </output>
              </div>
              <input
                id="rise-slider"
                type="range"
                min="5.8"
                max="9"
                step="0.01"
                value={rise}
                onChange={(event) => updateRise(Number(event.target.value))}
                className="min-h-11 w-full cursor-pointer accent-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-describedby="rise-help"
              />
              <div id="rise-help" className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>5.80 m · 更坦</span>
                <span>9.00 m · 更陡</span>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label htmlFor="mass-slider" className="text-sm font-semibold">全桥质量情景值 M</label>
                <output htmlFor="mass-slider" className="rounded-md bg-muted px-2 py-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-400">
                  {mass} t
                </output>
              </div>
              <input
                id="mass-slider"
                type="range"
                min="2100"
                max="3500"
                step="50"
                value={mass}
                onChange={(event) => updateMass(Number(event.target.value))}
                className="min-h-11 w-full cursor-pointer accent-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-describedby="mass-help"
              />
              <div id="mass-help" className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>2100 t</span>
                <span>2800 t 基准</span>
                <span>3500 t</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 md:col-span-2">
              <Button size="sm" variant="outline" className="min-h-10" onClick={() => updateRise(6.5)}>
                预设：更坦 6.50 m
              </Button>
              <Button size="sm" variant="outline" className="min-h-10" onClick={() => { updateRise(BASE_RISE_M); updateMass(BASE_MASS_T); }}>
                官方基准 7.23 m / 2800 t
              </Button>
              <Button size="sm" variant="outline" className="min-h-10" onClick={() => updateRise(8.5)}>
                预设：更陡 8.50 m
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4" aria-live="polite">
          <Card className="border-primary/30 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Gauge className="h-4 w-4" />
                实时支座反力
              </div>
              <div className="mt-3 font-mono text-4xl font-bold tracking-tight">{fmt(base.horizontalThrustMN)} <span className="text-lg font-normal">MN</span></div>
              <div className="mt-1 text-sm text-muted-foreground">拱脚水平推力 H</div>
              <div className={`mt-3 text-xs font-semibold ${thrustDelta > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                相对赵州桥基准 {thrustDelta >= 0 ? '+' : ''}{fmt(thrustDelta, 1)}%
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            {[
              ['单侧 V', `${fmt(base.verticalReactionEachMN)} MN`],
              ['拱脚合力 N', `${fmt(base.springingResultantMN)} MN`],
              ['矢跨比 f/L', fmt(result.geometry.riseSpanRatio, 4)],
              ['推力系数', fmt(base.dimensionlessHOverWL, 3)],
            ].map(([label, value]) => (
              <Card key={label}>
                <CardContent className="pt-5">
                  <div className="text-xs text-muted-foreground">{label}</div>
                  <div className="mt-1 font-mono text-lg font-bold">{value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-emerald-700/25">
            <CardContent className="pt-6 text-sm leading-relaxed">
              <div className="mb-2 flex items-center gap-2 font-semibold">
                <Sparkles className="h-4 w-4 text-amber-600" />
                此刻发生了什么
              </div>
              {rise < BASE_RISE_M - 0.05 ? (
                <p>拱更坦：f 变小，H = qL²/(8f) 的分母变小，水平推力相对基准上升。总重不变时，竖向反力 V 基本不变，但拱脚向外推得更厉害。</p>
              ) : rise > BASE_RISE_M + 0.05 ? (
                <p>拱更陡：f 变大，H 的分母变大，水平推力相对基准下降。代价通常是拱更高、桥面坡度更大。</p>
              ) : (
                <p>当前接近赵州桥官方基准。现在拖动“拱矢”滑块，观察两侧推力箭头和百分比怎样变化。</p>
              )}
              {Math.abs(massDelta) > 0.01 && (
                <p className="mt-2 text-muted-foreground">质量 {massDelta > 0 ? '增加' : '减少'} {Math.abs(massDelta).toFixed(1)}%：H、V、N 随总重按同一比例变化。</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="border-amber-700/20">
        <CardContent className="flex flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3 text-sm leading-relaxed">
            <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <p className="text-muted-foreground">
              <strong className="text-foreground">口径提醒：</strong>
              这是等代三铰抛物线拱，不是赵州桥实际安全评定。接着用 5 分钟挑战检验你能否把观察转成解释。
            </p>
          </div>
          <Link href="/tutor" className="shrink-0">
            <Button className="min-h-11 gap-2 bg-amber-700 text-white hover:bg-amber-800">
              进入苏格拉底导师
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
