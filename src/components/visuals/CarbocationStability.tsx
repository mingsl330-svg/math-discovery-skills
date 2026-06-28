/**
 * 概念视觉：碳正离子稳定性对比
 * ============================================================
 * 甲基 / 一级 / 二级 / 三级碳正离子并排：连的烷基越多，"分担正电"的箭头越多，越稳定。
 * 目的：让"马氏规则""SN1 为何三级有利"背后的同一条理由——碳正离子稳定性——看得见。
 */
import { useState } from "react";

interface CationDef {
  id: string;
  name: string;
  alkyl: number; // 连的烷基数
  why: string;
}

const CATIONS: CationDef[] = [
  { id: "me", name: "甲基 CH₃⁺", alkyl: 0, why: "没有烷基帮忙分担正电 → 最不稳定。" },
  { id: "1", name: "一级 1°", alkyl: 1, why: "只有 1 个烷基分担 → 仍不稳定。" },
  { id: "2", name: "二级 2°", alkyl: 2, why: "2 个烷基一起分担 → 较稳定。" },
  { id: "3", name: "三级 3°", alkyl: 3, why: "3 个烷基同时分担正电 → 最稳定。" },
];

export function CarbocationStability() {
  const [sel, setSel] = useState(3);
  const cur = CATIONS[sel];

  return (
    <div className="visual">
      <div className="visual-tabs">
        {CATIONS.map((c, i) => (
          <button key={c.id} className={`vtab${sel === i ? " active" : ""}`} onClick={() => setSel(i)}>
            {c.name}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 240 130" className="visual-canvas" role="img" aria-label={cur.name}>
        {/* 中心缺电子碳 */}
        <circle cx="120" cy="62" r="16" fill="#fff5f0" stroke="var(--joy)" strokeWidth="2" />
        <text x="120" y="62" textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="800" fill="var(--joy)">
          C⁺
        </text>

        {/* 烷基 + 指向中心的"分担电子"箭头 */}
        {Array.from({ length: cur.alkyl }).map((_, i) => {
          const angle = (-90 + (i - (cur.alkyl - 1) / 2) * 50) * (Math.PI / 180);
          const gx = 120 + Math.cos(angle) * 56;
          const gy = 62 + Math.sin(angle) * 44;
          const sx = 120 + Math.cos(angle) * 40;
          const sy = 62 + Math.sin(angle) * 32;
          const ex = 120 + Math.cos(angle) * 20;
          const ey = 62 + Math.sin(angle) * 16;
          return (
            <g key={i}>
              <line x1={120} y1={62} x2={gx} y2={gy} stroke="var(--c-bond)" strokeWidth="1.6" />
              <circle cx={gx} cy={gy} r="11" fill="var(--bg-canvas)" stroke="var(--c-carbon)" strokeWidth="1.6" />
              <text x={gx} y={gy} textAnchor="middle" dominantBaseline="central" fontSize="8.5" fill="var(--c-carbon)">
                R
              </text>
              {/* 分担正电的箭头：指向中心 */}
              <line x1={sx} y1={sy} x2={ex} y2={ey} stroke="var(--accent)" strokeWidth="2" markerEnd="url(#donate)" />
            </g>
          );
        })}

        <defs>
          <marker id="donate" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L6,3.5 L0,7 Z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* 稳定性刻度条 */}
        <text x="20" y="112" fontSize="10" fill="var(--text-muted)">
          稳定性
        </text>
        <rect x="58" y="106" width="160" height="8" rx="4" fill="var(--border)" />
        <rect x="58" y="106" width={28 + cur.alkyl * 44} height="8" rx="4" fill="var(--accent)" />
      </svg>

      <div className="visual-readout">
        <span className="visual-badge" style={{ background: "var(--joy-soft)", color: "#c2410c" }}>
          {cur.alkyl} 个烷基分担
        </span>
        <span>{cur.why}</span>
      </div>
      <p className="visual-hint">稳定性顺序：三级 ＞ 二级 ＞ 一级 ＞ 甲基。反应总是优先走"生成更稳定碳正离子"的那条路。</p>
    </div>
  );
}

export default CarbocationStability;
