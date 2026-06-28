/**
 * 概念视觉：电负性"拔河"
 * ============================================================
 * 选一根键，看成键电子云被电负性更大的原子"拉"过去，δ+/δ− 随之浮现。
 * 目的：把"电负性差→极性→部分电荷"这条看不见的因果，变成可操作、可看见的图。
 */
import { useState } from "react";

interface AtomDef {
  sym: string;
  en: number;
  color: string;
}
interface BondDef {
  id: string;
  label: string;
  a: AtomDef; // 左
  b: AtomDef; // 右
}

const C = { sym: "C", en: 2.5, color: "var(--c-carbon)" };
const BONDS: BondDef[] = [
  { id: "cc", label: "C–C", a: C, b: { sym: "C", en: 2.5, color: "var(--c-carbon)" } },
  { id: "ch", label: "C–H", a: C, b: { sym: "H", en: 2.1, color: "var(--c-hydrogen)" } },
  { id: "cn", label: "C–N", a: C, b: { sym: "N", en: 3.0, color: "var(--c-nitrogen)" } },
  { id: "co", label: "C–O", a: C, b: { sym: "O", en: 3.5, color: "var(--c-oxygen)" } },
  { id: "ccl", label: "C–Cl", a: C, b: { sym: "Cl", en: 3.0, color: "var(--c-halogen)" } },
  { id: "cmg", label: "C–Mg", a: { sym: "Mg", en: 1.3, color: "#8a93a6" }, b: C },
];

function partialOf(diff: number): string {
  const m = Math.abs(diff);
  if (m < 0.3) return "几乎无极性";
  if (m < 0.6) return "弱极性";
  if (m < 1.1) return "明显极性";
  return "强极性";
}

export function ElectronegativityTugOfWar() {
  const [sel, setSel] = useState<BondDef>(BONDS[3]); // 默认 C–O
  const ax = 56;
  const bx = 184;
  const y = 70;
  const mid = (ax + bx) / 2;

  // 正值表示 b 更吸电子（电子云右移），负值表示 a 更吸电子
  const diff = sel.b.en - sel.a.en;
  const shift = Math.max(-1, Math.min(1, diff / 1.6)) * ((bx - ax) / 2 - 14);
  const cloudX = mid + shift;

  const aIsNeg = sel.a.en > sel.b.en; // 左原子更吸电子
  const noPolar = Math.abs(diff) < 0.3;

  return (
    <div className="visual">
      <div className="visual-tabs">
        {BONDS.map((b) => (
          <button
            key={b.id}
            className={`vtab${sel.id === b.id ? " active" : ""}`}
            onClick={() => setSel(b)}
          >
            {b.label}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 240 120" className="visual-canvas" role="img" aria-label={`${sel.label} 的极性`}>
        {/* 键 */}
        <line x1={ax} y1={y} x2={bx} y2={y} stroke="var(--c-bond)" strokeWidth="2" />

        {/* 成键电子云：被拉向更吸电子的一端 */}
        <ellipse cx={cloudX} cy={y} rx="20" ry="11" fill="var(--brand)" opacity="0.18" />
        <circle cx={cloudX - 5} cy={y} r="2.4" fill="var(--brand)" />
        <circle cx={cloudX + 5} cy={y} r="2.4" fill="var(--brand)" />

        {/* 原子 */}
        <AtomNode x={ax} y={y} atom={sel.a} />
        <AtomNode x={bx} y={y} atom={sel.b} />

        {/* δ 标注 */}
        {!noPolar && (
          <>
            <text x={ax} y={y - 24} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--c-partial)">
              {aIsNeg ? "δ−" : "δ+"}
            </text>
            <text x={bx} y={y - 24} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--c-partial)">
              {aIsNeg ? "δ+" : "δ−"}
            </text>
          </>
        )}

        {/* 拉力箭头：指向更吸电子的一端 */}
        {!noPolar && (
          <text
            x={mid}
            y={y + 30}
            textAnchor="middle"
            fontSize="13"
            fill="var(--text-muted)"
          >
            电子被拉向 {aIsNeg ? sel.a.sym : sel.b.sym} →{aIsNeg ? "（左）" : "（右）"}
          </text>
        )}
        {noPolar && (
          <text x={mid} y={y + 30} textAnchor="middle" fontSize="13" fill="var(--text-muted)">
            两端旗鼓相当，电子居中
          </text>
        )}
      </svg>

      <div className="visual-readout">
        <span>
          电负性：{sel.a.sym} {sel.a.en} ＜→ {sel.b.sym} {sel.b.en}
        </span>
        <span className="visual-badge">Δχ = {Math.abs(diff).toFixed(1)} · {partialOf(diff)}</span>
      </div>
      {sel.id === "cmg" && (
        <p className="visual-hint">
          注意 C–Mg：碳比镁电负性大，碳反而成了 δ−（少见的"富电子碳"）——这正是格氏试剂能当亲核试剂的根源。
        </p>
      )}
    </div>
  );
}

function AtomNode({ x, y, atom }: { x: number; y: number; atom: AtomDef }) {
  return (
    <>
      <circle cx={x} cy={y} r="13" fill="var(--bg-canvas)" stroke={atom.color} strokeWidth="2" />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill={atom.color}>
        {atom.sym}
      </text>
    </>
  );
}

export default ElectronegativityTugOfWar;
