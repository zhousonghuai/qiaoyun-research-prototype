import { AlertTriangle, Calculator, CheckCircle2, ExternalLink, FlaskConical, Sigma } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import verifiedModels from '@/data/verified-models.json';

const fmt = (value: number, digits = 2) =>
  value.toLocaleString('zh-CN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

export function VerifiedArchModel({ bridgeId }: { bridgeId: string }) {
  if (bridgeId !== verifiedModels.bridgeId) {
    return (
      <Card className="border-amber-500/40 bg-amber-500/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            量化模型状态：尚未核验
          </CardTitle>
          <CardDescription className="leading-relaxed">
            本项目目前只为赵州桥建立了可追溯、可重算的等代三铰拱量级模型。其他桥梁保留
            三维与结构示意，但不展示最大承载力、MPa 应力、安全系数等未经计算的数值。
            旧版页面中的这些数字属于演示数据，已从当前展示链路停用。
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const { inputs, results, sources, model, modelId, retrievedAt } = verifiedModels;
  const span = inputs.find((item) => item.id === 'span')!;
  const rise = inputs.find((item) => item.id === 'rise')!;
  const mass = inputs.find((item) => item.id === 'mass')!;
  const { geometry, baseline, axisIdealization, sensitivity } = results;

  const resultCards = [
    {
      label: '拱脚水平推力 H',
      value: `${fmt(baseline.horizontalThrustMN)} MN`,
      note: '等效力流意义上的量级估计',
    },
    {
      label: '单侧竖向反力 V',
      value: `${fmt(baseline.verticalReactionEachMN)} MN`,
      note: '两侧合计等于所加载的总重',
    },
    {
      label: '拱脚合力 N',
      value: `${fmt(baseline.springingResultantMN)} MN`,
      note: 'N = √(H² + V²)',
    },
    {
      label: '无量纲推力 H/(qL)',
      value: fmt(baseline.dimensionlessHOverWL, 3),
      note: '只由矢跨比 f/L 决定',
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="border-emerald-700/30 bg-emerald-50/40 dark:bg-emerald-950/10">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-emerald-700 text-white hover:bg-emerald-700">
              可复现模型
            </Badge>
            <code className="text-xs text-muted-foreground">{modelId}</code>
          </div>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Calculator className="h-6 w-6" />
            {model.name}
          </CardTitle>
          <CardDescription className="leading-relaxed">
            用官方几何尺寸与公开报道的全桥质量情景值，计算自重的水平推力、竖向反力和拱脚合力。
            这是一把“解释结构量级”的教学尺，不是对赵州桥承载安全的鉴定。
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { item: span, badge: '官方几何', note: '主拱净跨' },
          { item: rise, badge: '官方几何', note: '拱矢高' },
          { item: mass, badge: '次级来源情景值', note: '全桥总质量' },
        ].map(({ item, badge, note }) => (
          <Card key={item.id}>
            <CardContent className="pt-6">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-sm text-muted-foreground">{note}</span>
                <Badge variant={item.id === 'mass' ? 'outline' : 'secondary'}>{badge}</Badge>
              </div>
              <div className="font-mono text-3xl font-bold">
                {item.value} <span className="text-base font-normal">{item.unit}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                原文：{item.quote}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {resultCards.map((item) => (
          <Card key={item.label}>
            <CardContent className="pt-6">
              <div className="text-sm text-muted-foreground">{item.label}</div>
              <div className="mt-2 font-mono text-2xl font-bold text-primary">{item.value}</div>
              <div className="mt-2 text-xs text-muted-foreground">{item.note}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sigma className="h-5 w-5" />
            计算口径
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="rounded-lg bg-muted/50 p-4 font-mono leading-7">
            <div>W = M g，q = W / L</div>
            <div>H = q L² / (8 f)，V = q L / 2</div>
            <div>N = √(H² + V²)，N拱顶 = H</div>
          </div>
          <p className="leading-relaxed text-muted-foreground">{model.loadIdealization}</p>
          <p className="leading-relaxed text-muted-foreground">{model.equilibriumIdealization}</p>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-lg border p-3">
              <div className="text-xs text-muted-foreground">矢跨比 f/L</div>
              <div className="mt-1 font-mono text-lg">{fmt(geometry.riseSpanRatio, 4)}</div>
              <div className="text-xs text-muted-foreground">约 1 : {fmt(geometry.riseSpanOneIn, 2)}</div>
            </div>
            <div className="rounded-lg border p-3">
              <div className="text-xs text-muted-foreground">由净跨与拱矢反算的圆弧半径</div>
              <div className="mt-1 font-mono text-lg">{fmt(geometry.circularRadiusM)} m</div>
              <div className="text-xs text-muted-foreground">弧长约 {fmt(geometry.circularArcLengthM)} m</div>
            </div>
            <div className="rounded-lg border p-3">
              <div className="text-xs text-muted-foreground">等代抛物线与圆弧最大竖向偏差</div>
              <div className="mt-1 font-mono text-lg">
                {fmt(axisIdealization.parabolaCircleMaxAbsoluteDeviationM, 3)} m
              </div>
              <div className="text-xs text-muted-foreground">
                约为拱矢的 {fmt(axisIdealization.maxAbsoluteDeviationPercentOfRise, 1)}%
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5" />
            不确定性与敏感性
          </CardTitle>
          <CardDescription>
            总质量为次级来源的圆整值；±10%仅为情景测试，不是置信区间。拱矢变化只改变几何比值与推力系数。
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-2">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="py-2">总质量情景</th>
                  <th className="py-2 text-right">H / MN</th>
                  <th className="py-2 text-right">N拱脚 / MN</th>
                </tr>
              </thead>
              <tbody>
                {sensitivity.mass.map((row) => (
                  <tr key={row.percent} className="border-b border-border/50">
                    <td className="py-2">
                      {row.percent > 0 ? '+' : ''}
                      {row.percent}% · {row.totalMassT} t
                    </td>
                    <td className="py-2 text-right font-mono">{fmt(row.horizontalThrustMN)}</td>
                    <td className="py-2 text-right font-mono">{fmt(row.springingResultantMN)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="py-2">拱矢情景</th>
                  <th className="py-2 text-right">f / m</th>
                  <th className="py-2 text-right">H/(qL)</th>
                </tr>
              </thead>
              <tbody>
                {sensitivity.rise.map((row) => (
                  <tr key={row.percent} className="border-b border-border/50">
                    <td className="py-2">
                      {row.percent > 0 ? '+' : ''}
                      {row.percent}%（质量保持基准）
                    </td>
                    <td className="py-2 text-right font-mono">{fmt(row.riseM)}</td>
                    <td className="py-2 text-right font-mono">{fmt(row.dimensionlessHOverWL, 3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              可以支持的结论
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-relaxed">
            <p>{model.intendedUse}</p>
            <p>
              在均布自重的三铰抛物线理想化下，水平推力随矢跨比减小而迅速增大；本算例的
              H 约为 {fmt(baseline.horizontalThrustMN)} MN，说明桥台需要平衡可观的向外推力。
            </p>
          </CardContent>
        </Card>
        <Card className="border-amber-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              不能外推的结论
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              {model.notIntendedFor.map((item) => (
                <li key={item} className="flex gap-2">
                  <span>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>可追溯来源</CardTitle>
          <CardDescription>检索留存日期：{retrievedAt}。来源分级与原文摘录保存在原始参数清单中。</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {sources.map((source) => (
            <div key={source.id} className="rounded-lg border p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{source.title}</span>
                <Badge variant="outline">{source.evidenceTier}级证据</Badge>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {source.publisher} · {source.publishedAt}
              </div>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
              >
                <ExternalLink className="h-3 w-3" />
                查看原文
              </a>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{source.note}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
