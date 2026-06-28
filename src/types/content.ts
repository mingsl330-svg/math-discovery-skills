/**
 * 知识点教学内容模型（PRD 第 8 节"七区块"的前 5 块）
 * ============================================================
 * 这是产品真正的核心载体：每个知识点的"推理过程"以数据形式固化，
 * 写法刻意做成"引导 → 让学生先想 → 再确认逻辑链"，而不是"直接给结论让学生背"。
 *
 * 第 6 块(掌握确认)与第 7 块(补救)在 mastery-checks.ts / remediation 中处理。
 * 机理动画是第 4 块里的**可选**插槽（mechanismId），不是必需项。
 */

/**
 * 一个"引导式推理块"——写法遵循 Clayden 的对话教学法（见记忆 clayden-pedagogy）：
 * 用"我们"的口吻和学生一起推，先摆证据再下结论，坦白不确定，最后请学生自己收尾。
 *
 *  - prompt：抛出情境/现象，不给答案（"我们一起来看…"）
 *  - guidingQuestions：逼学生自己推，对应通用推理链在本知识点的具体化
 *  - evidence：可选。"我们怎么知道？"——键长、键能、电负性、光谱等客观事实，
 *    体现 Clayden"证据优先、先有事实再解释"的主张。
 *  - logicChain：学生想过之后才展开的"逻辑链核对"。每一环都是"因为→所以"，
 *    用来核对思路，不是要背的结论。
 *  - deeper：可选的"更深一层"。高中生主线用 δ+ 静电模型即可；学有余力的可展开
 *    轨道层面（HOMO/LUMO/π*）的本质解释——这是 Clayden 的真实逻辑。
 *  - openQuestion：可选。Clayden 风格——留一个让学生自己下结论、或诚实标注"仍有争议/是平衡"的问题。
 *  - pitfalls：常见误区，直接针对高中生的惯性思维。
 */
export interface ReasoningBlock {
  prompt: string;
  guidingQuestions: string[];
  evidence?: string[];
  logicChain: string[];
  deeper?: DeeperLayer;
  openQuestion?: string;
  pitfalls?: string[];
}

/** "更深一层"：可选的进阶解释（如轨道视角），主线不依赖它 */
export interface DeeperLayer {
  title: string;
  body: string[];
}

/** 一个知识点的完整教学内容 */
export interface UnitContent {
  knowledgeId: string;
  /** 1 现象入口：用一个真实现象引出"为什么" */
  phenomenon: ReasoningBlock;
  /** 2 结构观察：先看懂结构，不急着反应 */
  structure: ReasoningBlock;
  /** 3 电子解释：把"看不见的电子分布"讲清楚 */
  electrons: ReasoningBlock;
  /** 4 机理推理：用电子流动推过程（可选配动画 mechanismId，见 knowledge-units） */
  mechanism: ReasoningBlock;
  /** 5 迁移：换分子，验证这套逻辑是否还成立——跳出死记硬背的关键一步 */
  transfer: ReasoningBlock;
}
