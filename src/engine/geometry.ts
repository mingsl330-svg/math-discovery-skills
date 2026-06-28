/**
 * 机理动画几何工具
 * ============================================================
 * 负责把抽象的机理数据变成 SVG 可以画的坐标：
 *  - resolveEndpoint：把箭头端点解析成具体坐标
 *  - curvedArrowPath：生成弯曲箭头的二次贝塞尔路径
 *  - lerpScene：相邻稳定态之间的逐原子位置插值（动画 morph 的核心）
 */
import type { Scene, Atom, ArrowEndpoint, Point } from "./types";

export function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function lerpPoint(a: Point, b: Point, t: number): Point {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

/** 把箭头端点解析为 viewBox 坐标 */
export function resolveEndpoint(scene: Scene, ep: ArrowEndpoint): Point {
  switch (ep.type) {
    case "point":
      return ep.pos;
    case "atom":
    case "lonePair": {
      const atom = scene.atoms.find((a) => a.id === ep.atomId);
      if (!atom) throw new Error(`resolveEndpoint: 找不到原子 ${ep.atomId}`);
      return atom.pos;
    }
    case "bond": {
      const bond = scene.bonds.find((b) => b.id === ep.bondId);
      if (!bond) throw new Error(`resolveEndpoint: 找不到键 ${ep.bondId}`);
      const a = scene.atoms.find((x) => x.id === bond.a);
      const b = scene.atoms.find((x) => x.id === bond.b);
      if (!a || !b) throw new Error(`resolveEndpoint: 键 ${ep.bondId} 的端点原子缺失`);
      return midpoint(a.pos, b.pos);
    }
  }
}

/**
 * 生成弯曲箭头的二次贝塞尔路径 d 字符串。
 * curvature 控制弯曲幅度与方向（正/负向不同侧弯曲）。
 */
export function curvedArrowPath(start: Point, end: Point, curvature = 0.35): string {
  const mid = midpoint(start, end);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  // 垂直于 start->end 的法向量，用于把控制点推离直线
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const offset = len * curvature;
  const ctrl: Point = { x: mid.x + nx * offset, y: mid.y + ny * offset };
  return `M ${start.x} ${start.y} Q ${ctrl.x} ${ctrl.y} ${end.x} ${end.y}`;
}

/**
 * 相邻稳定态插值：按原子 id 配对，对位置做线性插值。
 * 只在两帧都存在的原子上 morph；新增/消失的原子由组件以淡入淡出处理。
 */
export function lerpScene(from: Scene, to: Scene, t: number): Atom[] {
  const toById = new Map(to.atoms.map((a) => [a.id, a]));
  return from.atoms.map((a) => {
    const target = toById.get(a.id);
    if (!target) return a; // 该原子在下一帧消失：保持原位，交给透明度处理
    return { ...a, pos: lerpPoint(a.pos, target.pos, t) };
  });
}

/** 列出"新增"的原子（出现在 to 但不在 from） */
export function newlyAddedAtoms(from: Scene, to: Scene): Atom[] {
  const fromIds = new Set(from.atoms.map((a) => a.id));
  return to.atoms.filter((a) => !fromIds.has(a.id));
}
