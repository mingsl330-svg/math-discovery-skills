/**
 * 机理严谨性校验器
 * ============================================================
 * 把"严谨"从口号变成可执行的检查。任何一份机理数据在进入内容库前，
 * 都应当通过 validateMechanism()，否则就可能给学生埋下错误直觉。
 *
 * 当前覆盖（MVP）：
 *  - 结构完整：frames/transitions 数量匹配；scene 至少 2 个
 *  - 引用完整：箭头与键引用的原子/键都真实存在
 *  - 电荷守恒：相邻稳定态的形式电荷总和必须相等
 *  - 箭头语义：箭头不得从"原子本身/正电中心"作为电子来源（必须来自孤对/键/负电）
 *
 * 后续可加（TODO）：成键电子总数守恒、八隅体检查、键级变化与箭头数一致性。
 */
import type { Mechanism, Scene, ElectronArrow, ArrowEndpoint } from "./types";

export interface ValidationIssue {
  level: "error" | "warning";
  where: string;
  message: string;
}

function totalFormalCharge(scene: Scene): number {
  return scene.atoms.reduce((sum, a) => sum + (a.formalCharge ?? 0), 0);
}

function atomExists(scene: Scene, id: string): boolean {
  return scene.atoms.some((a) => a.id === id);
}

function bondExists(scene: Scene, id: string): boolean {
  return scene.bonds.some((b) => b.id === id);
}

function endpointRefOk(scene: Scene, ep: ArrowEndpoint): string | null {
  switch (ep.type) {
    case "atom":
    case "lonePair":
      return atomExists(scene, ep.atomId) ? null : `引用了不存在的原子 ${ep.atomId}`;
    case "bond":
      return bondExists(scene, ep.bondId) ? null : `引用了不存在的键 ${ep.bondId}`;
    case "point":
      return null;
  }
}

/** 严谨规则：电子来源不能是"裸原子"或带正电的中心 */
function checkArrowSource(scene: Scene, arrow: ElectronArrow): ValidationIssue | null {
  const { from } = arrow;
  if (from.type === "atom") {
    return {
      level: "warning",
      where: `arrow ${arrow.id}`,
      message: "箭头起点是原子本身；电子箭头应从孤对/键(电子)出发，请改用 lonePair 或 bond。",
    };
  }
  if (from.type === "lonePair") {
    const atom = scene.atoms.find((a) => a.id === from.atomId);
    if (atom && (atom.formalCharge ?? 0) > 0) {
      return {
        level: "error",
        where: `arrow ${arrow.id}`,
        message: `箭头从带正电的 ${atom.element}(${atom.id}) 出发——电子不会从正电中心流出。`,
      };
    }
  }
  return null;
}

export function validateMechanism(mech: Mechanism): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (mech.frames.length < 2) {
    issues.push({ level: "error", where: mech.id, message: "机理至少需要 2 个稳定态 (frames)。" });
  }
  if (mech.transitions.length !== mech.frames.length - 1) {
    issues.push({
      level: "error",
      where: mech.id,
      message: `transitions 数量(${mech.transitions.length}) 必须等于 frames-1 (${mech.frames.length - 1})。`,
    });
  }

  // 电荷守恒：所有稳定态总形式电荷应相等
  const charges = mech.frames.map(totalFormalCharge);
  charges.forEach((c, i) => {
    if (i > 0 && c !== charges[0]) {
      issues.push({
        level: "error",
        where: `frame[${i}] "${mech.frames[i].label}"`,
        message: `总形式电荷 ${c} 与初始态 ${charges[0]} 不一致，电荷不守恒。`,
      });
    }
  });

  // 引用完整 + 箭头语义：箭头针对其"起始帧"校验
  mech.transitions.forEach((t, i) => {
    const scene = mech.frames[i];
    if (!scene) return;
    t.arrows.forEach((arrow) => {
      for (const [name, ep] of [["from", arrow.from], ["to", arrow.to]] as const) {
        const err = endpointRefOk(scene, ep);
        if (err) {
          issues.push({ level: "error", where: `transition[${i}].arrow ${arrow.id}.${name}`, message: err });
        }
      }
      const semantic = checkArrowSource(scene, arrow);
      if (semantic) issues.push(semantic);
    });
  });

  return issues;
}

/** 便捷断言：在开发期把校验错误打到控制台 */
export function assertMechanismValid(mech: Mechanism): void {
  const issues = validateMechanism(mech);
  const errors = issues.filter((i) => i.level === "error");
  if (errors.length > 0) {
    // eslint-disable-next-line no-console
    console.error(`[机理校验] "${mech.title}" 存在 ${errors.length} 个错误：`, errors);
  }
}
