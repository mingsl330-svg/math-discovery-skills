/**
 * MoleculeScene —— 纯渲染组件
 * ============================================================
 * 把一组原子 + 键画成 SVG。不含动画逻辑，便于 MechanismPlayer 用插值后的
 * 原子坐标反复调用它。遵循键线式风格：碳默认不写字，杂原子写符号。
 */
import type { Atom, Bond } from "@/engine/types";

const ELEMENT_COLOR: Record<string, string> = {
  C: "var(--c-carbon)",
  H: "var(--c-hydrogen)",
  O: "var(--c-oxygen)",
  N: "var(--c-nitrogen)",
  S: "var(--c-sulfur)",
  Cl: "var(--c-halogen)",
  Br: "var(--c-halogen)",
  I: "var(--c-halogen)",
  F: "var(--c-halogen)",
  P: "var(--c-phosphorus)",
};

function chargeLabel(charge?: number): string | null {
  if (!charge) return null;
  if (charge === 1) return "+";
  if (charge === -1) return "–";
  return charge > 0 ? `${charge}+` : `${Math.abs(charge)}–`;
}

interface Props {
  atoms: Atom[];
  bonds: Bond[];
  /** 透明度（用于淡入淡出新增/消失的原子），默认 1 */
  atomOpacity?: (atom: Atom) => number;
}

export function MoleculeScene({ atoms, bonds, atomOpacity }: Props) {
  const byId = new Map(atoms.map((a) => [a.id, a]));

  return (
    <g>
      {/* 键 */}
      {bonds.map((bond) => {
        const a = byId.get(bond.a);
        const b = byId.get(bond.b);
        if (!a || !b) return null;
        return <BondLine key={bond.id} bond={bond} ax={a.pos.x} ay={a.pos.y} bx={b.pos.x} by={b.pos.y} />;
      })}

      {/* 原子 */}
      {atoms.map((atom) => {
        const opacity = atomOpacity ? atomOpacity(atom) : 1;
        const showSymbol = atom.element !== "C" || !!atom.label;
        const text = atom.label ?? atom.element;
        const color = ELEMENT_COLOR[atom.element] ?? "var(--c-carbon)";
        const charge = chargeLabel(atom.formalCharge);
        return (
          <g key={atom.id} opacity={opacity}>
            {showSymbol && (
              <>
                {/* 底色让键不穿过字 */}
                <circle cx={atom.pos.x} cy={atom.pos.y} r={4.2} fill="var(--bg-canvas)" />
                <text
                  x={atom.pos.x}
                  y={atom.pos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={5}
                  fontWeight={600}
                  fill={color}
                >
                  {text}
                </text>
              </>
            )}
            {charge && (
              <text
                x={atom.pos.x + 4}
                y={atom.pos.y - 4}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={4}
                fill="var(--c-charge)"
              >
                {charge}
              </text>
            )}
            {atom.partial && (
              <text
                x={atom.pos.x - 6}
                y={atom.pos.y - 5}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={3.6}
                fill="var(--c-partial)"
                fontStyle="italic"
              >
                {atom.partial}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

function BondLine({
  bond,
  ax,
  ay,
  bx,
  by,
}: {
  bond: Bond;
  ax: number;
  ay: number;
  bx: number;
  by: number;
}) {
  const stroke = "var(--c-bond)";
  const width = 0.8;

  if (bond.kind === "double") {
    // 平行双线
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    const ox = (-dy / len) * 1.1;
    const oy = (dx / len) * 1.1;
    return (
      <g stroke={stroke} strokeWidth={width} strokeLinecap="round">
        <line x1={ax + ox} y1={ay + oy} x2={bx + ox} y2={by + oy} />
        <line x1={ax - ox} y1={ay - oy} x2={bx - ox} y2={by - oy} />
      </g>
    );
  }

  const dash = bond.kind === "partial" ? "1.5 1.5" : undefined;
  return (
    <line
      x1={ax}
      y1={ay}
      x2={bx}
      y2={by}
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={dash}
    />
  );
}

export default MoleculeScene;
