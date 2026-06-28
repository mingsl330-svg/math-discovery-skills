# Organic Discovery Lab

面向高中生与家长的有机化学**理解型**学习应用。

> **核心**：以 Clayden《Organic Chemistry》的知识结构与机理思想为骨架，面向高中生**原创**
> 一套"会推理"的学习逻辑，取代传统的死记硬背。学生学到的不是"某反应配某条件"，
> 而是一套能迁移的思考方法：
>
> 结构 → 电子分布 → 反应中心 → 电子流动 → 中间体/产物 → 换个分子还成立吗
>
> 动画**不是核心**。Clayden 成书时没有动画条件，只能配图让读者自行想象；如今技术成熟，
> 所以"在稳定、不出错的前提下"用动画辅助理解——它始终是配角，可有可无。

## 产品的两根脊柱

1. **通用推理脚手架（反死记硬背）** —— `src/data/reasoning-framework.ts`
   一套对每个分子都适用的思考链。每个知识点页都是它在具体分子上的展开：
   抛现象/问题 → 让学生先自己想 → 再展开"逻辑链"核对思路（而不是给结论让学生背）。
   内容写在 `src/types/content.ts` + `src/data/content/`。

2. **掌握确认 + 诊断 + 补救闭环** —— `src/data/mastery-checks.ts`
   不评分、不排名。五层确认（识别/解释/操作/预测/迁移），每条诊断规则把
   "错误现象 → 概念缺口 → 该回到哪个模块"连起来，真正做到"发现没理解的部分并补救"。

## 辅助：机理动画（可选）

`src/engine/` + `src/components/MechanismPlayer.tsx` 是一个可选的动画工具，只在知识点页
第 4 块作为插槽出现。它自带严谨性约束（电荷守恒、箭头从电子出发、几何随杂化变化），
确保"用了就不能出错"——但没有它，知识点页依然完整可用。

## 运行（需先安装 Node.js 20+）

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # 类型检查 + 生产构建
npm run typecheck  # 仅类型检查
```

> 本机当前未检测到 Node.js。请先到 https://nodejs.org 安装 LTS 版（20+）再运行。

## 目录结构

```
src/
├── app/App.tsx                 路由与导航
├── data/
│   ├── reasoning-framework.ts  ★ 通用推理脚手架（脊柱一）
│   ├── content/                ★ 各知识点的原创推理内容
│   ├── mastery-checks.ts       ★ 五层确认 + 诊断 + 补救（脊柱二）
│   └── knowledge-units.ts        MVP 8 模块目录 + 机理注册表
├── types/
│   ├── content.ts                推理内容模型
│   └── knowledge.ts              知识点·确认·学习状态模型
├── pages/                        首页/地图/知识点/掌握确认/家长端
├── engine/                       (辅助) 机理动画引擎 + 严谨性校验
├── components/                   (辅助) MechanismPlayer / MoleculeScene
└── styles/global.css             设计 token
docs/                             PRD 原文
```

## 下一步（里程碑）

- **M1 内容深度**：把旗舰模块（羰基亲核加成）的推理内容与五层诊断打磨到位，作为内容范式。
- **M2 诊断闭环**：掌握确认接入真实判题，按错误把学生送回补救模块，记录掌握状态。
- **M3 横向铺开**：按同一推理范式补齐其余 7 个 MVP 模块（动画按需、可选）。
- **家长端**：从"看分数"转为"看理解状态 + 陪学引导问题"。
```
