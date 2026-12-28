# CHANGELOG

## 2026-12-28 — V2.0.0 AI+学习实验室

- 保留 V1：建立并推送 `v1` 分支、`v1.0` 标签和 `pages-v1` 标签，旧版源码与部署历史可追溯。
- 新增 `/lab` 参数实验室：实时拖动官方基准拱矢与总重情景值，联动 SVG 拱线、推力箭头、H/V/N 与动态解释。
- 新增 `/tutor` 离线学习舱：四步规则诊断导师，支持预测、误解反馈、分层提示、自由文本迁移解释和重试。
- 新增 `/progress` 本机学习档案：BKT 贝叶斯知识追踪、任务完成度、XP 与下一步推荐，全部只保存在浏览器。
- 首页与导航转向“观察 → 预测 → 解释 → 迁移”，增加移动端触控尺寸、`aria-live`、键盘焦点和减少动效支持。
- 模型核心移动到 `src/lib/arch-model.mjs` 供页面与脚本共用，新增 BKT 单元测试；总计 10 项测试通过。

## 2026-12-28 — 科研化重构

### 删除

- 删除商业化、交易引导、村庄/特产、故事墙、社会影响和路演页面、组件、字段、导航、数据库表、旧规划文档与静态素材。
- 删除第三方访问统计、自动页面遥测与游戏成绩上报；移除原项目 URL、可发布密钥和默认数据库回退。

### 修改

- 古桥详情页改为“三维示意 / 结构资料 / 力学模型 / 榫卯与节点”四页签，并显示证据等级与未核验警示。
- 三维组件默认关闭应力与力流叠层，不再把演示量值呈现在三维场景。
- 运行时清空 `mechanics` 中的旧承载力、应力、稳定性与材料数值。
- `pnpm build/dev/start` 改为跨平台 Next.js 命令。

### 新增

- `data/raw/zhaozhou-parameters.json`：赵州桥净跨、拱矢、全桥质量情景值、原文摘录与来源等级。
- `scripts/model/arch-model.mjs`：等代三铰抛物线拱的几何、反力、轴线偏差与敏感性计算。
- `scripts/model/build-models.mjs`：从原始参数生成 `src/data/verified-models.json` 与 `results/model-summary.json`。
- `scripts/model/arch-model.test.mjs`：7 项测试。
- `src/components/verified-arch-model.tsx`：来源、公式、结果、敏感性、可支持结论与不可外推边界。
- `docs/MODELING.md` 与 `docs/优化建议.md`。

### 验证

- `pnpm model:verify`：7/7 通过。
- `pnpm ts-check`：通过。
- `pnpm build`：通过，生成 28 个静态页面及动态斗拱详情路由。
- `eslint . --quiet`：原 Three.js 组件、护照、游戏和类型声明中仍有既有严格规则问题，作为后续软件治理项记录在 `docs/优化建议.md`。
