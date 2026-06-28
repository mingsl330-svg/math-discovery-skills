/**
 * 机理动画引擎 —— 类型定义
 * ============================================================
 * 这是整个网站"严谨科学动画"的数据地基。
 *
 * 设计要点：
 * 1. 一份机理数据 (Mechanism) 同时驱动三件事：
 *      - 动画播放 (MechanismPlayer)
 *      - 学生操作的掌握确认 (拖箭头 / 判电荷 时拿同一份数据判对错)
 *      - 严谨性校验 (validateMechanism：电子守恒 / 形式电荷配平)
 * 2. 机理被建模为一串"稳定态" (frames) + 它们之间的"电子转移" (transitions)。
 *      frame[i]  --transition[i]-->  frame[i+1]
 *    动画的本质 = 在相邻 frame 之间插值，并叠加播放该 transition 的弯曲箭头。
 *
 * 所有坐标都在 SVG viewBox 空间内（默认 0 0 100 100，可在 Mechanism 上覆盖）。
 */

/** 元素符号（MVP 只覆盖有机常见元素，后续可扩展） */
export type Element = "C" | "H" | "O" | "N" | "S" | "Cl" | "Br" | "I" | "P" | "F";

/** 杂化类型 —— 用于"几何真实"规则：sp² 画平面、sp³ 画四面体取向 */
export type Hybridization = "sp" | "sp2" | "sp3" | "none";

/** 二维坐标（SVG viewBox 空间） */
export interface Point {
  x: number;
  y: number;
}

/** 原子 */
export interface Atom {
  id: string;
  element: Element;
  pos: Point;
  /** 形式电荷，用于守恒校验与显示。默认 0 */
  formalCharge?: number;
  /** 孤对电子的对数（不是电子数）。弯曲箭头可以从孤对出发 */
  lonePairs?: number;
  /** 杂化，用于几何提示 */
  hybridization?: Hybridization;
  /**
   * 部分电荷标注：δ+ / δ-（仅视觉提示，不参与守恒计算）。
   * 取值建议 "δ+" | "δ-" | "δδ+" 等，由组件直接渲染。
   */
  partial?: string;
  /** 显示用标签覆盖（默认用 element）。例如想显示 "Nu" 占位基团 */
  label?: string;
  /** 是否为隐式氢省略的碳（键线式风格）。默认 true 对 C 生效 */
  implicitH?: boolean;
}

/** 键的种类 */
export type BondKind =
  | "single" // σ 单键
  | "double" // 一根 σ + 一根 π
  | "triple"
  | "partial" // 正在形成/断裂的部分键（虚线表示）
  | "wedge" // 实楔形，指向观察者（立体化学）
  | "dash"; // 虚楔形，远离观察者

export interface Bond {
  id: string;
  /** 两端原子 id */
  a: string;
  b: string;
  kind: BondKind;
}

/**
 * 弯曲箭头（推电子箭头）。
 * 严谨规则：箭头必须从"电子"出发（孤对 / π键 / σ键 / 负电荷），
 *           指向"成键的目标"（某原子，或某根键，或两原子之间的新键位置）。
 */
export interface ElectronArrow {
  id: string;
  /** 箭头起点：电子来源 */
  from: ArrowEndpoint;
  /** 箭头终点：电子去处 */
  to: ArrowEndpoint;
  /**
   * 单钩（转移一个电子，自由基）还是双钩（转移一对电子，极性机理）。
   * MVP 默认 "double"。
   */
  barbs?: "single" | "double";
  /** 弯曲方向/弧度提示，正值向一侧弯、负值向另一侧。默认 0 由组件自动取弧 */
  curvature?: number;
};

/** 箭头端点：可以挂在原子的孤对上、某根键上、或一个原子上 */
export type ArrowEndpoint =
  | { type: "lonePair"; atomId: string }
  | { type: "bond"; bondId: string }
  | { type: "atom"; atomId: string }
  | { type: "point"; pos: Point };

/** 一个稳定态（反应物 / 中间体 / 产物） */
export interface Scene {
  /** 该状态的语义标签，如 "反应物" "四面体中间体" "产物" */
  label: string;
  atoms: Atom[];
  bonds: Bond[];
}

/** 相邻两个 Scene 之间的电子转移说明 */
export interface Transition {
  /** 这一步发生了什么（给学生看的一句话） */
  narration: string;
  /**
   * PRD 8.4 的分步追问，引导学生而非直接给结论。
   * 例：["谁提供电子？", "电子流向哪里？", "哪根新键形成？"]
   */
  prompts?: string[];
  /** 这一步要画出的弯曲箭头 */
  arrows: ElectronArrow[];
}

/** 完整机理 */
export interface Mechanism {
  id: string;
  title: string;
  /** SVG viewBox，默认 "0 0 100 100" */
  viewBox?: string;
  /** 稳定态序列，长度 >= 2 */
  frames: Scene[];
  /** 过渡序列，长度必须 = frames.length - 1 */
  transitions: Transition[];
}
