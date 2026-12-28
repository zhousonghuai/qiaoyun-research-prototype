# 桥韵千载：古桥结构科普与可追溯模型研究原型

在线站点：<https://zhousonghuai.github.io/qiaoyun-research-prototype/>

本项目由中国古桥三维交互原型收缩而来，定位是**教育技术 / 数字文化遗产 / 工程可视化**方向的科研与论文实验载体。它不再承担商业展示、交易引导或社会影响叙事。

## 本版完成的改造

- 删除了商业化展示、交易引导、村庄与特产、相关故事墙、社会影响页和路演页，以及这些功能的导航、数据字段、数据库表与静态素材。
- 停用了所有旧版硬编码量化结果：最大承载力、MPa 应力、安全系数、稳定性系数、挠度/沉降及材料性能清单。
- 三维模型默认只显示外观与构件示意，不再默认叠加“应力分布”或“力传递量值”。
- 关闭第三方访问统计，删除自动页面遥测和游戏成绩上报；研究副本不再内置原项目数据库地址或密钥。
- 为赵州桥建立首版可追溯、可重算、带测试的**等代三铰抛物线拱量级模型**。

## 当前唯一可复算算例

模型编号：`zhaozhou-three-hinge-v1`

| 输入或结果 | 数值 | 证据口径 |
|---|---:|---|
| 主拱净跨 L | 37.02 m | 赵县人民政府、石家庄市人民政府官网互证 |
| 拱矢 f | 7.23 m | 同上 |
| 全桥总质量情景值 M | 2800 t | 政务号普及文章，属于 B 级次级来源，不是同行评议实测 |
| 全桥自重 W | 27.46 MN | 由 W = Mg 计算 |
| 均布荷载 q = W/L | 741.72 kN/m | 将总重均布于净跨水平投影的理想化 |
| 拱脚水平推力 H | 17.57 MN | H = qL²/(8f) |
| 单侧竖向反力 V | 13.73 MN | V = qL/2 |
| 拱脚合力 N | 22.30 MN | N = √(H² + V²) |
| 无量纲推力 H/(qL) | 0.640 | 由矢跨比 f/L = 0.1953 决定 |

**使用边界：**该算例只解释矢跨比、总重与水平推力之间的量级关系，不是赵州桥实际承载能力或安全鉴定。详细假设、敏感性分析与误差边界见 [模型说明](docs/MODELING.md)。

## 复现

环境：Node.js 22、pnpm 9 及以上。

```bash
pnpm install --frozen-lockfile
pnpm model:verify
pnpm ts-check
pnpm build
pnpm start
```

生成 GitHub Pages 静态站点（静态内容部署在 `gh-pages` 分支）：

```powershell
$env:GITHUB_PAGES = "true"
pnpm build
```

其中 `pnpm model:verify` 会先由 [原始参数清单](data/raw/zhaozhou-parameters.json) 生成 [前端模型结果](src/data/verified-models.json) 与 [结果副本](results/model-summary.json)，再运行 7 项数值与可复现性测试。

## 研究原型结构

```text
data/raw/zhaozhou-parameters.json   原始参数、来源 URL、引文、证据等级
scripts/model/arch-model.mjs        纯函数：几何、平衡、敏感性、轴线偏差
scripts/model/build-models.mjs      从原始参数生成结果 JSON
scripts/model/*.test.mjs             Node 内置测试
results/model-summary.json          可引用、可核对的生成结果
src/data/verified-models.json       页面读取的生成结果（禁止手改）
src/components/verified-arch-model.tsx  来源、公式、结果与局限展示
docs/MODELING.md                    模型口径与证据边界
docs/优化建议.md                    后续科研、实验与工程建模优先级
```

## 页面

- `/bridges`：十二座古桥科普记录与证据状态。
- `/bridges/zhaozhou`：赵州桥三维示意、结构资料与可复算算例。
- `/dougong`、`/interact`：斗拱/榫卯结构示意与拼装互动，可作为后续学习实验的干预材料。
- `/about`：改造口径、证据边界与论文路线。
- `/passport`、`/feedback`：保留的互动与反馈入口；不自动把游客行为当作研究数据。

## 尚需完成

1. 对其余十一座桥完成史实、名称、尺寸和引用核验。
2. 进行文献查新，明确研究问题、对照条件、主要结局与样本量论证。
3. 取得伦理审批/知情同意后，另行采集学习前后测、延时测、迁移题、认知负荷和动机数据。
4. 若要支撑工程力学论文，需测绘级几何、材料试验、砌体接触与边界条件、独立求解器和实测校核。
