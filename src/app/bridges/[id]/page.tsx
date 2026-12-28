import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Building2, Hexagon, Layers, Ruler, ShieldCheck } from 'lucide-react';
import { Suspense } from 'react';
import { bridges, getBridgeById } from '@/data/bridges';
import verifiedModels from '@/data/verified-models.json';
import type { MortiseTenonType } from '@/types/bridge';
import BridgeVisualization from '@/components/bridge-visualization';
import MortiseTenonDisplay from '@/components/mortise-tenon-display';
import { VerifiedArchModel } from '@/components/verified-arch-model';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface BridgePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: BridgePageProps): Promise<Metadata> {
  const { id } = await params;
  const bridge = getBridgeById(id);
  if (!bridge) return { title: '桥梁未找到' };
  return {
    title: `${bridge.name} - 古桥结构与证据`,
    description: `${bridge.name}的三维示意、结构资料与可追溯计算模型。`,
  };
}

export async function generateStaticParams() {
  return bridges.map((bridge) => ({ id: bridge.id }));
}

function LoadingSkeleton() {
  return <div className="h-[560px] animate-pulse rounded-lg bg-muted" />;
}

export default async function BridgePage({ params }: BridgePageProps) {
  const { id } = await params;
  const bridge = getBridgeById(id);
  if (!bridge) notFound();

  const hasVerifiedModel = verifiedModels.bridgeId === bridge.id;
  const isZhaozhou = bridge.id === 'zhaozhou';
  const structureCards = isZhaozhou
    ? [
        { icon: Ruler, label: '全桥长度（官方条目）', value: '64.4 m' },
        { icon: Building2, label: '主拱净跨', value: `${verifiedModels.inputs.find((item) => item.id === 'span')?.value} m` },
        { icon: Layers, label: '主拱纵向并列拱券', value: '28 道' },
        { icon: Ruler, label: '拱顶宽 / 拱脚宽', value: '9.0 / 9.6 m' },
      ]
    : [
        { icon: Ruler, label: '记录总长（待核验）', value: `约 ${bridge.structure.length} m` },
        { icon: Building2, label: '记录跨长（待核验）', value: `约 ${bridge.structure.spanLength} m` },
        { icon: Layers, label: '记录孔数（待核验）', value: `${bridge.structure.spanCount} 孔` },
        { icon: Ruler, label: '记录桥宽（待核验）', value: `约 ${bridge.structure.width} m` },
      ];

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 md:px-6">
        <Link href="/bridges" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          返回古桥列表
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-bold tracking-tight">{bridge.name}</h1>
            <Badge variant="secondary">{bridge.dynasty}</Badge>
            <Badge variant="outline">三维示意</Badge>
            <Badge className={hasVerifiedModel ? 'bg-emerald-700 text-white hover:bg-emerald-700' : ''} variant={hasVerifiedModel ? 'default' : 'outline'}>
              {hasVerifiedModel ? '量化模型已接入' : '量化模型待核验'}
            </Badge>
          </div>
          <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span>{bridge.year}</span>
            <span>{bridge.location}</span>
          </div>
          <p className="max-w-4xl leading-relaxed text-muted-foreground">{bridge.description}</p>
        </div>

        <Card className="mb-6 border-amber-500/40 bg-amber-500/5">
          <CardContent className="flex items-start gap-3 pt-6 text-sm leading-relaxed">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <div className="font-semibold">证据边界</div>
              <p className="text-muted-foreground">
                三维画面用于结构科普，不是测绘级数字孪生。只有“力学模型”页中的赵州桥等代三铰拱算例
                具有可追溯输入、公式、测试和原始输出；其余承载力、应力、安全系数等旧版演示值不再展示。
              </p>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="visualization" className="space-y-6">
          <TabsList className="grid w-full max-w-[680px] grid-cols-4">
            <TabsTrigger value="visualization">三维示意</TabsTrigger>
            <TabsTrigger value="structure">结构资料</TabsTrigger>
            <TabsTrigger value="mechanics">力学模型</TabsTrigger>
            <TabsTrigger value="mortise-tenon">榫卯与节点</TabsTrigger>
          </TabsList>

          <TabsContent value="visualization">
            <Card>
              <CardContent className="p-0">
                <Suspense fallback={<LoadingSkeleton />}>
                  <BridgeVisualization bridge={bridge} />
                </Suspense>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="structure" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {structureCards.map((item) => (
                <Card key={item.label}>
                  <CardContent className="pt-6">
                    <item.icon className="mb-3 h-7 w-7 text-primary" />
                    <div className="text-2xl font-bold">{item.value}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{item.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>结构组成</CardTitle>
                <CardDescription>
                  {isZhaozhou
                    ? '构件名称与几何描述仍包含项目原有的示意文本；承载定量结论仅使用官方净跨、拱矢和单独列出的质量情景值。'
                    : '以下条目来自原项目科普数据，尚未逐项对应到可核验的测绘或文保档案。'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {bridge.structure.components.map((component) => (
                  <div key={component.id} className="rounded-lg bg-muted/50 p-4">
                    <div className="mb-1 flex items-center gap-2">
                      <h3 className="font-semibold">{component.name}</h3>
                      <Badge variant="outline" className="text-xs">示意资料</Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{component.description}</p>
                    <div className="mt-2 text-xs text-muted-foreground">
                      材料文本：{component.material}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  原项目中的科普文本
                </CardTitle>
                <CardDescription>
                  这些段落尚未完成逐条引文核验，论文写作时只能作为待核查素材，不能直接当文献事实。
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                {bridge.features.map((feature) => (
                  <p key={feature} className="flex gap-2">
                    <span>•</span>
                    <span>{feature}</span>
                  </p>
                ))}
                <p className="border-t pt-4"><strong>文化价值：</strong>{bridge.culturalValue}</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mechanics">
            <VerifiedArchModel bridgeId={bridge.id} />
          </TabsContent>

          <TabsContent value="mortise-tenon" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hexagon className="h-5 w-5" />
                  节点与榫卯示意
                </CardTitle>
                <CardDescription>
                  {bridge.mortiseTenon?.description || '该桥暂无已核验的榫卯节点资料。'}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Suspense fallback={<LoadingSkeleton />}>
                  <MortiseTenonDisplay defaultType={(bridge.mortiseTenon?.type || 'straight') as MortiseTenonType} />
                </Suspense>
              </CardContent>
            </Card>

            {bridge.mortiseTenon?.applications?.length ? (
              <Card>
                <CardHeader>
                  <CardTitle>节点资料（待核验）</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {bridge.mortiseTenon.applications.map((app) => (
                    <div key={`${app.location}-${app.description}`} className="rounded-lg bg-muted/50 p-4 text-sm">
                      <div className="font-medium text-primary">{app.location}</div>
                      <p className="mt-1 text-muted-foreground">{app.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ) : null}
          </TabsContent>
        </Tabs>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/bridges">
            <Button variant="outline">查看其他古桥</Button>
          </Link>
          <Link href="/about">
            <Button variant="ghost">
              了解证据与模型口径
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
