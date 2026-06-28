/**
 * 知识点 / 掌握确认 / 学习状态的数据模型
 * 对应 PRD 第 10 节。这里用 TypeScript 类型固化，内容放在 src/data 下。
 */

/** 五层确认模型（PRD 9.3） */
export type MasteryLevel = "识别" | "解释" | "操作" | "预测" | "迁移";

/** 四种掌握状态（PRD 9.2） */
export type MasteryStatus = "未建立理解" | "部分理解" | "基本理解" | "可以迁移";

/** 知识单元（PRD 10.1 Knowledge Unit） */
export interface KnowledgeUnit {
  id: string;
  title: string;
  /** 路由 slug，对应 /learn/:slug */
  slug: string;
  stage: string;
  learningGoal: string;
  prerequisites: string[];
  coreModel: string;
  conceptUnits: string[];
  /** "联系"板块·展望：后续哪些章节会用到/拓展本知识点（Clayden 每章开头的 outlook） */
  outlook?: string[];
  /** 关联的机理 id（若该知识点有机理动画）。对应 src/data/mechanisms 注册表的 key */
  mechanismId?: string;
  /** 学习地图层级 1-5（PRD 第 6 节） */
  mapLayer: 1 | 2 | 3 | 4 | 5;
  /** 是否进入 MVP 第一版（PRD 第 7 节） */
  inMvp: boolean;
}

/** 掌握确认题（PRD 10.2 Mastery Check） */
export interface MasteryCheck {
  id: string;
  knowledgeId: string;
  level: MasteryLevel;
  type: "click-target" | "explain" | "drag-arrow" | "order-steps" | "predict" | "transfer";
  prompt: string;
  diagnosisRules?: DiagnosisRule[];
}

export interface DiagnosisRule {
  condition: string;
  message: string;
  /** 命中后跳转的补救知识点 slug */
  remediation: string;
}

/** 学习状态（PRD 10.3 Learning State） */
export interface LearningState {
  userId: string;
  knowledgeId: string;
  status: MasteryStatus;
  confirmedLayers: MasteryLevel[];
  unconfirmedLayers: MasteryLevel[];
  recommendedNextSteps: string[];
}
