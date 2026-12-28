import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpenCheck, Calculator, CircleAlert, Database, FlaskConical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: '模型与证据说明 - 桥韵千载',
  description: '桥韵千载古桥三维模型、参数实验室、模型口径、证据分级与历史版本说明。',
};

const principles = [
  {
    icon: Database,
    title: '输入可追溯',
    text: '每个模型参数都关联来源、原文摘录、证据类型和检索日期。官方几何数据与普及文章中的圆整质量值分开标记。',
  },
  {
    icon: Calculator,
    title: '结果可重算',
    text: '赵州桥算例由脚本从原始参数生成，页面只读取生成结果。修改参数后重新运行模型构建与测试，禁止在界面手改数值。',
  },
  {
    icon: FlaskConical,
    title: '结论有边界',
    text: '三铰抛物线等代模型只解释矢跨比与水平推力的量级关系，不输出 MPa 应力、安全系数或文物承载鉴定。',
  },
  {
    icon: CircleAlert,
    title: '缺证据就留白',
    text: '其余十一座桥没有经过核验的量化输入，因此保留三维示意和待核验标签，不用看似精确的数字填空。',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto max-w-5xl px-4 py-12">
        <Badge variant="outline" className="mb-4">WEBGL 三维古桥模型 · 互动结构实验室</Badge>
        <h1 className="mb-4 text-4xl font-bold tracking-tight">从旋转观察，到亲手调整结构参数</h1>
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          网站以古桥三维模型展示为核心：赵州桥、卢沟桥等十二座古桥可旋转缩放，斗拱与榫卯可拆解观察；
          参数实验室进一步把拱矢、自重与支座反力做成实时可视化。模型定位是结构科普与交互探索，不是测绘级数字孪生。
        </p>

        <Card className="mb-10 border-amber-700/25 bg-amber-500/5">
          <CardHeader>
            <CardTitle>主线收敛与历史保留</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm leading-relaxed text-muted-foreground md:grid-cols-2">
            <p><strong className="text-foreground">当前主线：</strong>古桥图鉴、可旋转 3D 模型、参数实验室、斗拱榫卯与营造游戏。</p>
            <p><strong className="text-foreground">已移出主线：</strong>早期实验性教学模块不再展示或运行，源码保留在 V2 历史标签中。</p>
            <p><strong className="text-foreground">V1 基线：</strong>GitHub 分支 <code>v1</code> 与标签 <code>v1.0</code> 保留科研原型，<code>pages-v1</code> 保留最初静态部署。</p>
            <p><strong className="text-foreground">交互入口：</strong><Link href="/bridges" className="text-primary hover:underline">古桥模型</Link>、<Link href="/lab" className="text-primary hover:underline">参数实验室</Link>、<Link href="/interact" className="text-primary hover:underline">互动体验馆</Link>。</p>
          </CardContent>
        </Card>

        <div className="mb-10 grid gap-5 md:grid-cols-2">
          {principles.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <item.icon className="mb-2 h-7 w-7 text-primary" />
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">{item.text}</CardContent>
            </Card>
          ))}
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpenCheck className="h-5 w-5" />
              目前唯一可复算的算例
            </CardTitle>
            <CardDescription>赵州桥（安济桥）等代三铰抛物线拱 · zhaozhou-three-hinge-v1</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed">
            <p>
              <strong>官方几何：</strong>主拱净跨 L = 37.02 m、拱矢 f = 7.23 m，来自赵县人民政府与石家庄市人民政府网站。
            </p>
            <p>
              <strong>质量情景：</strong>政务号普及文章给出全桥自重约 2800 t。该值不是同行评议实测数据，
              因此仅作为基准情景，并用 ±10% 做敏感性演示。
            </p>
            <p>
              <strong>模型：</strong>W = Mg，q = W/L，H = qL²/(8f)，V = qL/2，N = √(H² + V²)。
              在均布荷载与对称三铰假设下，H/(qL) = L/(8f)，所以拱越坦，水平推力越大。
            </p>
            <p>
              <strong>结果边界：</strong>该模型没有模拟石材本构、砌体接触、初始缺陷、温度、地震、洪水、
              地基沉降或拱上建筑的复杂传力，不能用于文物安全评定。
            </p>
            <Link href="/bridges/zhaozhou" className="inline-flex font-medium text-primary hover:underline">
              打开赵州桥模型页 →
            </Link>
          </CardContent>
        </Card>

        <Card className="mb-8 border-red-500/30">
          <CardHeader>
            <CardTitle>已停用的旧版量化内容</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 text-sm text-muted-foreground md:grid-cols-2">
            <span>最大承载力、最大应力、安全系数、稳定性系数</span>
            <span>逐节点 MPa 应力、材料弹性模量清单、挠度与沉降数字</span>
            <span>未经核对的参考文献映射与泛化社会影响指标</span>
            <span>第三方访问统计与默认连接的线上运营数据库</span>
          </CardContent>
        </Card>

        <Card id="contact">
          <CardHeader>
            <CardTitle>下一步：继续提升模型与互动质量</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed text-muted-foreground">
            <p>1. 继续核对十二座桥的年代、尺寸、构件与故事，把三维示意和可引用来源一一对应。</p>
            <p>2. 为更多桥梁补充可拆解的分层构件、受力路径和视角预设，让观察不只停留在外观。</p>
            <p>3. 优化手机端旋转、缩放与按钮布局，并减少大阴影贴图和重复材质带来的渲染开销。</p>
            <p>4. 若要发展为工程级数字模型，需要测绘级几何、材料试验、真实边界条件、独立求解器与实测校核。</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
