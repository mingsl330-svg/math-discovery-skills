/**
 * MVP 第一版 8 个知识点（PRD 第 7 节）+ 机理注册表
 * ============================================================
 * 这里是内容库的"目录层"。每个知识点可选关联一份机理动画。
 * 目前只有"羰基亲核加成"有完整机理；其余先占位，后续逐个补。
 */
import type { KnowledgeUnit } from "@/types/knowledge";
import type { Mechanism } from "@/engine/types";
import { carbonylNucleophilicAddition } from "./mechanisms/carbonyl-nucleophilic-addition";

/** 机理注册表：mechanismId → Mechanism */
export const MECHANISMS: Record<string, Mechanism> = {
  "carbonyl-nucleophilic-addition": carbonylNucleophilicAddition,
};

export const KNOWLEDGE_UNITS: KnowledgeUnit[] = [
  {
    id: "functional-group-recognition",
    title: "官能团识别",
    slug: "functional-groups",
    stage: "高中基础",
    learningGoal: "在分子里稳定认出常见官能团与反应中心",
    prerequisites: [],
    coreModel: "官能团是分子里决定反应行为的'活性部位'",
    conceptUnits: ["羟基", "羰基", "碳碳双键", "卤素", "氨基", "羧基"],
    outlook: ["电负性与极性键", "亲核试剂与亲电试剂", "各类官能团的具体反应"],
    mapLayer: 1,
    inMvp: true,
  },
  {
    id: "electronegativity",
    title: "电负性、极性键与电子分布",
    slug: "electronegativity",
    stage: "高中基础",
    learningGoal: "理解电负性差异如何造成极性键与 δ+/δ−",
    prerequisites: ["functional-group-recognition"],
    coreModel: "电负性大的原子把成键电子拉向自己，形成极性",
    conceptUnits: ["电负性", "极性键", "部分电荷", "偶极"],
    outlook: ["亲核试剂与亲电试剂", "酸碱与 pKa", "羰基亲核加成"],
    mapLayer: 2,
    inMvp: true,
  },
  {
    id: "nucleophile-electrophile",
    title: "亲核试剂与亲电试剂",
    slug: "nucleophile-electrophile",
    stage: "高中拓展",
    learningGoal: "用'富电子找缺电子'区分亲核与亲电",
    prerequisites: ["electronegativity"],
    coreModel: "富电子的进攻者(亲核) 寻找 缺电子的靶心(亲电)",
    conceptUnits: ["孤对电子", "负电荷", "缺电子中心", "空轨道"],
    outlook: ["弯曲箭头与电子流动", "羰基亲核加成", "烯烃亲电加成", "SN1 / SN2"],
    mapLayer: 2,
    inMvp: true,
  },
  {
    id: "curved-arrows",
    title: "弯曲箭头与电子流动",
    slug: "curved-arrows",
    stage: "高中拓展",
    learningGoal: "用弯曲箭头正确表示一对电子的流动",
    prerequisites: ["nucleophile-electrophile"],
    coreModel: "箭头永远从电子(孤对/键)出发，指向成键处",
    conceptUnits: ["箭头起点", "箭头终点", "成键与断键", "电荷变化"],
    outlook: ["羰基亲核加成", "烯烃亲电加成", "酸碱与 pKa", "SN1 / SN2"],
    mapLayer: 3,
    inMvp: true,
  },
  {
    id: "carbonyl-nucleophilic-addition",
    title: "羰基亲核加成",
    slug: "carbonyl-nucleophilic-addition",
    stage: "高中拓展 / 大学先修",
    learningGoal: "理解为什么亲核试剂会进攻羰基碳",
    prerequisites: [
      "functional-group-recognition",
      "electronegativity",
      "nucleophile-electrophile",
      "curved-arrows",
    ],
    coreModel: "富电子的亲核试剂进攻缺电子的羰基碳",
    conceptUnits: ["C=O 极化", "羰基碳缺电子", "亲核进攻", "π 键电子转移", "四面体中间体", "质子化"],
    outlook: ["用有机金属试剂构建 C–C 键", "羰基上的亲核取代", "烯醇盐与羟醛反应"],
    mechanismId: "carbonyl-nucleophilic-addition",
    mapLayer: 3,
    inMvp: true,
  },
  {
    id: "alkene-electrophilic-addition",
    title: "烯烃亲电加成",
    slug: "alkene-electrophilic-addition",
    stage: "高中拓展",
    learningGoal: "理解 π 键作为电子来源进攻亲电试剂",
    prerequisites: ["curved-arrows", "nucleophile-electrophile"],
    coreModel: "富电子的 π 键进攻缺电子的亲电试剂",
    conceptUnits: ["π 键富电子", "碳正离子中间体", "区域选择性", "马氏规则"],
    outlook: ["区域选择性", "卤代烃的亲核取代", "共轭加成"],
    mapLayer: 3,
    inMvp: true,
  },
  {
    id: "acid-base-pka",
    title: "酸碱与 pKa",
    slug: "acid-base-pka",
    stage: "高中拓展",
    learningGoal: "用共轭碱稳定性理解酸性强弱",
    prerequisites: ["electronegativity", "curved-arrows"],
    coreModel: "共轭碱越稳定，酸性越强",
    conceptUnits: ["质子转移", "共轭酸碱", "共振稳定", "pKa"],
    outlook: ["烯醇与烯醇盐", "离去基团好坏的判断", "酸碱催化"],
    mapLayer: 3,
    inMvp: true,
  },
  {
    id: "sn1-sn2",
    title: "SN1 / SN2 亲核取代入门",
    slug: "sn1-sn2",
    stage: "高中拓展 / 大学先修",
    learningGoal: "对比两条机理：背面进攻翻转 vs. 平面碳正离子",
    prerequisites: ["curved-arrows", "nucleophile-electrophile"],
    coreModel: "亲核试剂取代离去基团，路径取决于底物与条件",
    conceptUnits: ["背面进攻", "构型翻转", "碳正离子", "离去基团", "协同 vs 分步"],
    outlook: ["消除反应（E1/E2）", "立体化学", "构象分析"],
    mapLayer: 4,
    inMvp: true,
  },
];

export function getKnowledgeBySlug(slug: string): KnowledgeUnit | undefined {
  return KNOWLEDGE_UNITS.find((k) => k.slug === slug);
}

export function getMechanismFor(unit: KnowledgeUnit): Mechanism | undefined {
  return unit.mechanismId ? MECHANISMS[unit.mechanismId] : undefined;
}
