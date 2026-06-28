/**
 * 概念视觉注册表
 * ============================================================
 * 把"有意义的图示"挂到 知识点 × 推理区块 上。知识页渲染对应区块时，
 * 会把这里的视觉放进该区块的"图示插槽"。只在真正能解锁理解的抽象点上挂，
 * 直观的内容不挂——避免过度设计。
 */
import type { ReactNode } from "react";
import { ElectronegativityTugOfWar } from "./ElectronegativityTugOfWar";
import { CarbocationStability } from "./CarbocationStability";
import { Sn2Inversion } from "./Sn2Inversion";

/** 推理区块的 key（与 UnitContent 字段对应） */
export type BlockKey = "phenomenon" | "structure" | "electrons" | "mechanism" | "transfer";

const VISUALS: Record<string, Partial<Record<BlockKey, ReactNode>>> = {
  electronegativity: {
    electrons: <ElectronegativityTugOfWar />,
  },
  "alkene-electrophilic-addition": {
    transfer: <CarbocationStability />,
  },
  "sn1-sn2": {
    mechanism: <Sn2Inversion />,
  },
};

export function visualFor(knowledgeId: string, block: BlockKey): ReactNode {
  return VISUALS[knowledgeId]?.[block] ?? null;
}
