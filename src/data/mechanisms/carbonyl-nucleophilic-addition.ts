/**
 * 样板机理：羰基亲核加成（乙醛 + CN⁻ → 氰醇）
 * ============================================================
 * 这是 PRD 第 14 节指定的旗舰样板，也是机理引擎的第一份"内容"。
 *
 * 严谨性说明：
 *  - 质子 (Hp) 从第 0 帧起就作为旁观者存在于场景中，直到第 2 步才参与质子化。
 *    这样整条机理"总形式电荷"全程守恒 = 0，能通过 validateMechanism()。
 *  - 羰基碳从 sp²(平面) → sp³(四面体)：通过 hybridization 字段与坐标位移体现"几何真实"。
 *  - 两根弯曲箭头分别表达：亲核试剂孤对 → 羰基碳；C=O 的 π 键 → 氧。
 *
 * 坐标系：viewBox 0 0 100 100。
 */
import type { Mechanism } from "@/engine/types";

export const carbonylNucleophilicAddition: Mechanism = {
  id: "carbonyl-nucleophilic-addition",
  title: "羰基亲核加成（CN⁻ 进攻乙醛）",
  viewBox: "0 0 100 100",

  frames: [
    // ---------- Frame 0：反应物 ----------
    {
      label: "反应物：极化的 C=O 与富电子的 CN⁻",
      atoms: [
        { id: "C1", element: "C", pos: { x: 45, y: 48 }, hybridization: "sp2", partial: "δ+" },
        { id: "O1", element: "O", pos: { x: 45, y: 26 }, hybridization: "sp2", partial: "δ−", lonePairs: 2 },
        { id: "C2", element: "C", pos: { x: 27, y: 57 } }, // 甲基碳
        { id: "Nu", element: "C", pos: { x: 73, y: 62 }, label: "NC", formalCharge: -1, lonePairs: 1 },
        { id: "Hp", element: "H", pos: { x: 80, y: 22 }, formalCharge: 1 }, // 旁观质子
      ],
      bonds: [
        { id: "b_CO", a: "C1", b: "O1", kind: "double" },
        { id: "b_CC", a: "C1", b: "C2", kind: "single" },
      ],
    },

    // ---------- Frame 1：四面体中间体（醇盐 / alkoxide） ----------
    {
      label: "四面体中间体：氧带负电的醇盐",
      atoms: [
        { id: "C1", element: "C", pos: { x: 45, y: 52 }, hybridization: "sp3" },
        { id: "O1", element: "O", pos: { x: 40, y: 30 }, formalCharge: -1, lonePairs: 3 },
        { id: "C2", element: "C", pos: { x: 27, y: 60 } },
        { id: "Nu", element: "C", pos: { x: 64, y: 60 }, label: "NC", formalCharge: 0, lonePairs: 1 },
        { id: "Hp", element: "H", pos: { x: 78, y: 22 }, formalCharge: 1 },
      ],
      bonds: [
        { id: "b_CO", a: "C1", b: "O1", kind: "single" },
        { id: "b_CC", a: "C1", b: "C2", kind: "single" },
        { id: "b_CNu", a: "C1", b: "Nu", kind: "single" },
      ],
    },

    // ---------- Frame 2：产物（氰醇） ----------
    {
      label: "产物：氰醇（C–OH + C–CN）",
      atoms: [
        { id: "C1", element: "C", pos: { x: 45, y: 52 }, hybridization: "sp3" },
        { id: "O1", element: "O", pos: { x: 40, y: 30 }, formalCharge: 0, lonePairs: 2 },
        { id: "C2", element: "C", pos: { x: 27, y: 60 } },
        { id: "Nu", element: "C", pos: { x: 64, y: 60 }, label: "NC", formalCharge: 0, lonePairs: 1 },
        { id: "Hp", element: "H", pos: { x: 33, y: 20 }, formalCharge: 0 },
      ],
      bonds: [
        { id: "b_CO", a: "C1", b: "O1", kind: "single" },
        { id: "b_CC", a: "C1", b: "C2", kind: "single" },
        { id: "b_CNu", a: "C1", b: "Nu", kind: "single" },
        { id: "b_OH", a: "O1", b: "Hp", kind: "single" },
      ],
    },
  ],

  transitions: [
    // ---------- Step 1：亲核进攻 + π 键转移 ----------
    {
      narration: "富电子的 CN⁻ 用孤对进攻缺电子的羰基碳；同时 C=O 的 π 键电子被推向氧。",
      prompts: ["谁提供电子？", "电子流向哪个原子？", "C=O 的 π 键电子去哪里？"],
      arrows: [
        { id: "a1", from: { type: "lonePair", atomId: "Nu" }, to: { type: "atom", atomId: "C1" }, curvature: 0.3 },
        { id: "a2", from: { type: "bond", bondId: "b_CO" }, to: { type: "atom", atomId: "O1" }, curvature: -0.4 },
      ],
    },

    // ---------- Step 2：质子化 ----------
    {
      narration: "带负电的氧用孤对夺取质子，得到中性的羟基，反应完成。",
      prompts: ["哪里电子最富集？", "它会进攻什么？", "最终的官能团是什么？"],
      arrows: [
        { id: "a3", from: { type: "lonePair", atomId: "O1" }, to: { type: "atom", atomId: "Hp" }, curvature: 0.3 },
      ],
    },
  ],
};

export default carbonylNucleophilicAddition;
