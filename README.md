# 桥韵千载：古桥三维模型与结构互动

在线站点：<https://zhousonghuai.github.io/qiaoyun-research-prototype/>

本项目是纯网页形态的古桥三维科普与结构互动原型。2026-12-28 的 V2.2 主线收敛为“模型展示优先”：学习舱、学习档案及其本地存储/概率学习代码已从当前主线删除，原有 V1/V2 源码由 Git 标签保留。

## 主线功能

- 首页直接展示可旋转、缩放的赵州桥 3D 模型，提供清晰的模型探索入口。
- `/bridges` 与 `/bridges/[id]`：十二座古桥图鉴、三维示意、结构资料、证据状态与赵州桥可复算模型。
- `/lab`：参数实验室。拖动拱矢与总重，实时联动等代抛物线、推力箭头、H/V/N 与文字解释。
- `/dougong`：六座斗拱三维模型，支持旋转、缩放、构件悬停名称与可选标注。
- `/dougong/assembly`、`/dougong/arch-build`、`/dougong/guess`：斗拱拼装、拱券搭石与桥影辨识。
- `/interact`：统一的互动体验馆入口，首推参数实验室，并整合木作、石作、猜桥与桥旅护照。
- `/bridges/zhaozhou`：赵州桥三维外观、结构资料与等代三铰抛物线拱量级模型。

## 三维模型与证据边界

- 石材风化、石块色差、桥面纹理与木纹采用确定性生成，刷新和不同设备呈现一致模型。
- 三维画面用于结构科普和外观示意，不是测绘级数字孪生；除赵州桥参数算例外，不展示未经核验的承载力、MPa 应力或安全系数。
- 参数实验室使用等代三铰抛物线拱：净跨 37.02 m、拱矢 7.23 m 来自政府官网互证；2800 t 为公开文章中的质量情景值。基准结果 H = 17.57 MN、单侧 V = 13.73 MN、拱脚合力 N = 22.30 MN。

## 复现

环境：Node.js 22、pnpm 9 及以上。

```bash
pnpm install --frozen-lockfile
pnpm model:verify
pnpm ts-check
pnpm build
pnpm start
```

生成 GitHub Pages 静态站点（部署在 `gh-pages` 分支）：

```powershell
$env:GITHUB_PAGES = "true"
pnpm build
```

`pnpm model:verify` 由原始参数生成前端结果并运行 7 项拱模型测试。模型口径见 [MODELING.md](docs/MODELING.md)。

## 版本历史

- `v1` / `v1.0`：最初科研原型。
- `v2.0.0`：实验性学习模块版本，源码保留在 `v2` 分支/标签。
- `v2.1.0`：返回导航、相机取景、三维材质与性能优化。
- `v2.2.0`：删除学习舱与学习档案，收敛为古桥三维模型、参数实验室与营造互动主线。
