import { Metadata } from 'next';
import Link from 'next/link';
import { dougongList } from '@/data/dougong';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Calendar, MapPin, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: '榫卯馆 · 营造技艺 - 经典斗拱与榫卯展示',
  description: '以三维视角赏析唐宋辽经典斗拱与榫卯工艺，理解中国古建的结构力学与营造智慧。',
};

export default function DougongPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* 返回主页按钮 */}
      <div className="container mx-auto px-4 pt-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
            <Home className="h-4 w-4" />
            返回主页
          </Button>
        </Link>
      </div>

      {/* 页面头部 */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Building2 className="w-12 h-12 text-primary" />
              <h1 className="text-5xl font-bold tracking-tight">榫卯馆 · 营造技艺</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              以三维视角赏析经典斗拱与榫卯工艺：斗拱通过层层叠置的斗与拱将屋顶载荷
              层层传递至柱子，榫卯则让木构环环相扣——木与石，撑起东方营造千年的智慧。
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <Badge variant="outline" className="text-base px-4 py-2">
                <Calendar className="w-4 h-4 mr-2" />
                唐宋辽经典案例
              </Badge>
              <Badge variant="outline" className="text-base px-4 py-2">
                <MapPin className="w-4 h-4 mr-2" />
                6座代表性斗拱
              </Badge>
              <Badge variant="outline" className="text-base px-4 py-2">
                <Building2 className="w-4 h-4 mr-2" />
                结构力学分析
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* 斗拱列表 */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">经典斗拱案例</h2>
            <p className="text-muted-foreground">
              从唐代的雄浑古朴到辽代的精美复杂，斗拱见证了中国古建技术的演变
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {dougongList.map((dougong) => (
              <Link
                key={dougong.id}
                href={`/dougong/${dougong.id}`}
                className="group"
              >
                <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:border-primary/50">
                  <CardHeader>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {dougong.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {dougong.name}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-2">
                      <Calendar className="w-4 h-4" />
                      {dougong.dynasty}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {dougong.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {dougong.location}
                    </div>
                    <div className="mt-4 pt-4 border-t flex items-center justify-between">
                      <span className="text-sm font-medium">
                        {dougong.components.length} 个主要构件
                      </span>
                      <span className="text-xs text-primary group-hover:translate-x-1 transition-transform">
                        查看详情 →
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* 特性说明 */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">结构力学</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  斗拱通过层层叠置形成稳定的结构，有效分散载荷，具有卓越的承载能力和抗震性能。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">榫卯连接</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  斗拱采用精密的榫卯连接，无一颗铁钉，依靠木材自身的弹性变形能力，历经千年而稳固如初。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">历史演变</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  从唐代的雄浑古朴，到宋代的精美复杂，再到明清的装饰性增强，斗拱见证了中国古建的演变。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
