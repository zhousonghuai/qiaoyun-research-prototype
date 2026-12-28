import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Image, Compass, Map, Award, Users, MapPin, Hammer, Boxes } from 'lucide-react';

export const metadata: Metadata = {
  title: '互动体验馆 - 营造游戏与古桥互动',
  description: '亲手拼斗拱、砌拱券，猜桥影、集章打卡，在游戏与足迹中亲近中国古桥，赢取专属营造师认证与桥韵徽章。',
};

export default function InteractPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-gradient-to-b from-muted/60 via-muted/20 to-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Compass className="w-12 h-12 text-primary" />
              <h1 className="text-5xl font-bold tracking-tight">互动体验馆</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              在游戏中亲近古桥，在足迹中读懂古桥。亲手拼一攒斗拱、砌一段拱券，
              再猜一猜桥影背后的故事、踏上桥旅之路集齐千年篆印——每一次互动，
              都是一次与古桥的相遇。
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <Badge variant="outline" className="text-base px-4 py-2">
                <Image className="w-4 h-4 mr-2" />
                13座桥影谜题
              </Badge>
              <Badge variant="outline" className="text-base px-4 py-2">
                <Map className="w-4 h-4 mr-2" />
                4省桥旅路线
              </Badge>
              <Badge variant="outline" className="text-base px-4 py-2">
                <Award className="w-4 h-4 mr-2" />
                徽章成就系统
              </Badge>
              <Badge variant="outline" className="text-base px-4 py-2">
                <Boxes className="w-4 h-4 mr-2" />
                营造工艺游戏
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* 互动项目卡片 */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">玩法项目</h2>
            <p className="text-muted-foreground">
              从桌前的烧脑挑战到路上的实地打卡，开启你的古桥互动之旅
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 斗拱拼装入口卡 */}
            <Link href="/dougong/assembly" className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-background overflow-hidden relative">
                <CardHeader>
                  <div className="flex gap-2 mb-3">
                    <Badge variant="default" className="text-xs">木作关</Badge>
                    <Badge variant="secondary" className="text-xs">限时 60 秒</Badge>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors text-xl flex items-center gap-2">
                    <Boxes className="w-5 h-5" />斗拱拼装挑战
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    拆散的木作构件依序点击合拢，亲手搭起层层梁枋，还原古建屋顶承重的精妙逻辑。
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="inline-flex items-center gap-1.5 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                    进入拼装 <span aria-hidden>→</span>
                  </span>
                </CardContent>
              </Card>
            </Link>

            {/* 拱券搭石入口卡 */}
            <Link href="/dougong/arch-build" className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-background overflow-hidden relative">
                <CardHeader>
                  <div className="flex gap-2 mb-3">
                    <Badge variant="default" className="text-xs">石作关</Badge>
                    <Badge variant="secondary" className="text-xs">六步砌筑</Badge>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors text-xl flex items-center gap-2">
                    <Hammer className="w-5 h-5" />拱券搭石
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    从拱脚石到龙门石六步砌筑赵州桥主拱，洪水测试演示敞肩拱的力学奇功。
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="inline-flex items-center gap-1.5 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                    进入砌筑 <span aria-hidden>→</span>
                  </span>
                </CardContent>
              </Card>
            </Link>

            {/* 桥影猜猜猜入口卡 */}
            <Link href="/dougong/guess" className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-background overflow-hidden relative">
                <CardHeader>
                  <div className="flex gap-2 mb-3">
                    <Badge variant="default" className="text-xs">知识挑战</Badge>
                    <Badge variant="secondary" className="text-xs">不限次数</Badge>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors text-xl">
                    🔍 桥影猜猜猜
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-2">
                    三条线索 · 猜出桥名
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    13座古桥的剪影悬于眼前，每座桥藏着三条线索。凭借对桥的
                    结构与文化的了解，猜出它的名号，答满十题即可斩获"桥韵知音"徽章！
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-muted px-2 py-1 rounded">🏛️ 13道剪影</span>
                    <span className="text-xs bg-muted px-2 py-1 rounded">💡 三条线索</span>
                    <span className="text-xs bg-muted px-2 py-1 rounded">🏅 桥韵知音</span>
                  </div>
                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">开始猜桥</span>
                    <Image className="w-5 h-5 text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* 桥旅护照入口卡 */}
            <Link href="/passport" className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-2 border-secondary/30 bg-gradient-to-br from-secondary/5 to-background overflow-hidden relative">
                <CardHeader>
                  <div className="flex gap-2 mb-3">
                    <Badge variant="default" className="text-xs">足迹打卡</Badge>
                    <Badge variant="secondary" className="text-xs">13枚篆印</Badge>
                  </div>
                  <CardTitle className="group-hover:text-secondary transition-colors text-xl">
                    🧭 桥旅护照
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-2">
                    GPS定位 · 集章打卡
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    走近真实古桥，用定位点亮一枚枚专属篆印。集齐1/3/5/7/10/13枚
                    达成里程碑，还可生成本地专属足迹卡，记录你的桥旅之路。
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-muted px-2 py-1 rounded">📍 GPS集章</span>
                    <span className="text-xs bg-muted px-2 py-1 rounded">🏆 6级里程碑</span>
                    <span className="text-xs bg-muted px-2 py-1 rounded">🖼️ 足迹卡分享</span>
                  </div>
                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <span className="text-sm font-medium text-secondary-foreground">翻开护照</span>
                    <Compass className="w-5 h-5 text-secondary transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* 玩法说明 */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-card border">
              <Users className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">人人都能参与</h3>
              <p className="text-sm text-muted-foreground">
                无需专业知识，剪影谜题与集章路线面向所有年龄段的桥梁爱好者，边玩边积累古桥知识。
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-card border">
              <MapPin className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">线上赏析 · 线下来访</h3>
              <p className="text-sm text-muted-foreground">
                猜桥在桌前即可进行；护照则需要你真正走近古桥，用脚步丈量千年，让保护落到实处。
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-card border">
              <Award className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">成就徽章体系</h3>
              <p className="text-sm text-muted-foreground">
                "桥韵知音"与"护照里程碑"双成就系统，一遍遍刷新你的古桥热爱，值得为荣誉而战。
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}