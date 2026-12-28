import { Metadata } from 'next';
import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, MapPin, Building2, Layers, Shield, Home } from 'lucide-react';
import { dougongList, getDougongById } from '@/data/dougong';
import { DougongVisualization } from '@/components/dougong-visualization';
import { DougongMortiseTenonDisplay } from '@/components/dougong-mortise-tenon-display';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

interface DougongPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return dougongList.map((dougong) => ({ id: dougong.id }));
}

export async function generateMetadata({ params }: DougongPageProps): Promise<Metadata> {
  const { id } = await params;
  const dougong = getDougongById(id);
  
  if (!dougong) {
    return {
      title: '斗拱未找到',
    };
  }

  return {
    title: `${dougong.name} - 中国古代工程结构力学可视化`,
    description: dougong.description,
  };
}

export default async function DougongPage({ params }: DougongPageProps) {
  const { id } = await params;
  const dougong = getDougongById(id);

  if (!dougong) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* 页面头部 */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/dougong">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                返回列表
              </Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
                <Home className="w-4 h-4" />
                返回主页
              </Button>
            </Link>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap gap-3 mb-4">
              {dougong.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-sm">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">{dougong.name}</h1>
            <div className="flex flex-wrap gap-6 text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{dougong.dynasty}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>{dougong.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5" />
                <span>{dougong.components.length} 个主要构件</span>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-4xl leading-relaxed">
              {dougong.description}
            </p>
          </div>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="visualization" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
              <TabsTrigger value="visualization">3D展示</TabsTrigger>
              <TabsTrigger value="mechanics">力学分析</TabsTrigger>
              <TabsTrigger value="mortise-tenon">榫卯结构</TabsTrigger>
              <TabsTrigger value="history">历史文化</TabsTrigger>
            </TabsList>

            {/* 3D展示 */}
            <TabsContent value="visualization" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>3D斗拱可视化</CardTitle>
                  <CardDescription>
                    交互式3D模型，支持旋转、缩放和构件标注
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DougongVisualization dougong={dougong} />
                </CardContent>
              </Card>

              {/* 构件列表 */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="w-5 h-5" />
                    主要构件
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dougong.components.map((component) => (
                      <div
                        key={component.id}
                        className="border-l-4 border-primary pl-4 py-2"
                      >
                        <h4 className="font-semibold">{component.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {component.description}
                        </p>
                        <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                          <span>类型: {component.type}</span>
                          <span>
                            尺寸: {component.dimensions.length}×{component.dimensions.width}×{component.dimensions.height}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 力学分析 */}
            <TabsContent value="mechanics" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    结构力学分析
                  </CardTitle>
                  <CardDescription>
                    斗拱的力学性能与结构特点
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* 稳定性 */}
                  <div>
                    <h3 className="font-semibold text-lg mb-2">稳定性分析</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {dougong.mechanics.stability}
                    </p>
                  </div>

                  {/* 承载能力 */}
                  <div>
                    <h3 className="font-semibold text-lg mb-2">承载能力</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {dougong.mechanics.loadBearing}
                    </p>
                  </div>

                  {/* 抗震性能 */}
                  <div>
                    <h3 className="font-semibold text-lg mb-2">抗震性能</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {dougong.mechanics.earthquakeResistance}
                    </p>
                  </div>

                  {/* 关键结构特点 */}
                  <div>
                    <h3 className="font-semibold text-lg mb-3">关键结构特点</h3>
                    <ul className="space-y-2">
                      {dougong.mechanics.keyStructuralFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-1">•</span>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 载荷传递路径 */}
                  <div>
                    <h3 className="font-semibold text-lg mb-3">载荷传递路径</h3>
                    <div className="flex flex-wrap gap-2">
                      {dougong.mechanics.loadPath.map((step, index) => (
                        <React.Fragment key={step}>
                          <Badge variant="outline" className="text-sm">
                            {step}
                          </Badge>
                          {index < dougong.mechanics.loadPath.length - 1 && (
                            <span className="text-muted-foreground">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 榫卯结构 */}
            <TabsContent value="mortise-tenon">
              <DougongMortiseTenonDisplay dougong={dougong} />
            </TabsContent>

            {/* 历史文化 */}
            <TabsContent value="history" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    历史文化
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* 起源 */}
                  <div>
                    <h3 className="font-semibold text-lg mb-2">起源</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {dougong.history.origin}
                    </p>
                  </div>

                  {/* 演变 */}
                  <div>
                    <h3 className="font-semibold text-lg mb-2">演变过程</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {dougong.history.evolution}
                    </p>
                  </div>

                  {/* 代表性建筑 */}
                  <div>
                    <h3 className="font-semibold text-lg mb-3">代表性建筑</h3>
                    <ul className="space-y-2">
                      {dougong.history.representative.map((building, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-1">•</span>
                          <span className="text-muted-foreground">{building}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 文化意义 */}
                  <div>
                    <h3 className="font-semibold text-lg mb-2">文化意义</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {dougong.history.culturalSignificance}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
