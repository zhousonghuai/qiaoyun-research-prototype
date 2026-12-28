'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import {
  ArrowRight,
  Boxes,
  FlaskConical,
  Gamepad2,
  Layers3,
  MousePointer2,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import { ZhaozhouBridge } from '@/components/bridge-visualization';
import { SceneErrorBoundary } from '@/components/error-boundary';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const entryCards = [
  {
    href: '/bridges',
    icon: Layers3,
    title: '十二座古桥三维档案',
    text: '按朝代、结构与跨径探索，查看模型、结构资料与证据状态。',
    action: '进入古桥图鉴',
  },
  {
    href: '/lab',
    icon: FlaskConical,
    title: '结构参数实验室',
    text: '拖动拱矢与总重，实时观察等代抛物线、推力箭头和支座反力。',
    action: '动手调参数',
  },
  {
    href: '/interact',
    icon: Gamepad2,
    title: '营造互动体验馆',
    text: '拼斗拱、搭拱券、猜桥影，在操作中感受木作与石作逻辑。',
    action: '开始互动挑战',
  },
];

export function BridgeModelHero() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/50">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />
        <div className="container relative mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-6 md:py-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(440px,1.1fr)] lg:items-center">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Badge className="bg-amber-700 text-white hover:bg-amber-700">古桥三维档案</Badge>
              <Badge variant="outline">WebGL 实时模型</Badge>
              <Badge variant="outline">可旋转 · 可缩放</Badge>
            </div>
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight md:text-6xl">
              在指尖，
              <span className="text-amber-700 dark:text-amber-400">转动一座千年古桥</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              以赵州桥为起点，从桥面、拱券到敞肩小拱自由观察三维构造；再走进斗拱、榫卯与古桥图鉴，读懂古人如何把材料、形状与受力组织在一起。
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/bridges/zhaozhou">
                <Button size="lg" className="min-h-12 w-full gap-2 bg-amber-700 px-6 text-base text-white hover:bg-amber-800 sm:w-auto">
                  探索赵州桥 3D 模型
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/lab">
                <Button size="lg" variant="outline" className="min-h-12 w-full gap-2 px-6 text-base sm:w-auto">
                  <FlaskConical className="h-5 w-5" />
                  打开参数实验室
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Boxes className="h-4 w-4 text-primary" />12 座古桥档案</span>
              <span className="inline-flex items-center gap-2"><RotateCw className="h-4 w-4 text-primary" />360° 自由观察</span>
              <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" />结构参数实时联动</span>
            </div>
          </div>

          <Card className="overflow-hidden border-slate-800 bg-[#101a24] shadow-2xl">
            <div className="relative h-[440px] sm:h-[520px]">
              <Suspense fallback={<div className="h-full animate-pulse bg-slate-900" aria-label="正在加载赵州桥三维模型" />}>
                <SceneErrorBoundary>
                  <Canvas
                    shadows
                    camera={{ position: [19.5, 11.5, 21.5], fov: 38 }}
                    dpr={[1, 1.5]}
                    gl={{ antialias: true, powerPreference: 'high-performance' }}
                  >
                    <color attach="background" args={['#101a24']} />
                    <fog attach="fog" args={['#101a24', 26, 52]} />
                    <hemisphereLight args={['#d7e8f7', '#4a3b2f', 0.75]} />
                    <ambientLight intensity={0.3} />
                    <directionalLight
                      position={[12, 16, 10]}
                      intensity={2.2}
                      color="#fff3df"
                      castShadow
                      shadow-mapSize-width={1024}
                      shadow-mapSize-height={1024}
                      shadow-camera-left={-16}
                      shadow-camera-right={16}
                      shadow-camera-top={12}
                      shadow-camera-bottom={-12}
                      shadow-bias={-0.0004}
                    />
                    <pointLight position={[-8, 5, -8]} intensity={24} distance={26} decay={2} color="#91bfe9" />
                    <group position={[0, 0.5, 0]}>
                      <ZhaozhouBridge />
                    </group>
                    <ContactShadows position={[0, -0.25, 0]} opacity={0.44} scale={38} blur={2.6} far={10} />
                    <OrbitControls
                      makeDefault
                      target={[0, 1.4, 0]}
                      enablePan={false}
                      enableDamping
                      dampingFactor={0.06}
                      minDistance={16}
                      maxDistance={36}
                      minPolarAngle={0.62}
                      maxPolarAngle={1.42}
                      autoRotate
                      autoRotateSpeed={0.48}
                    />
                  </Canvas>
                </SceneErrorBoundary>
              </Suspense>
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
                <Badge className="bg-white/10 text-white backdrop-blur-md hover:bg-white/10">赵州桥 · 隋代敞肩石拱</Badge>
                <span className="rounded-full bg-black/35 px-3 py-1.5 text-[11px] font-medium text-white/80 backdrop-blur-md">
                  程序化结构示意
                </span>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/65 to-transparent px-4 pb-4 pt-12 text-xs text-white/80">
                <span className="inline-flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-md">
                  <MousePointer2 className="h-3.5 w-3.5" />
                  拖动旋转
                </span>
                <span className="rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-md">滚轮缩放 · 悬停识构件</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="border-b border-border/50 bg-muted/20">
        <div className="container mx-auto grid max-w-7xl gap-4 px-4 py-8 md:grid-cols-3 md:px-6">
          {entryCards.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-border/70 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-amber-600/45 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-bold">{item.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    {item.action}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
