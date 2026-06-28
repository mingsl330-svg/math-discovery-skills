/**
 * 概念视觉：SN2 背面进攻 → 构型翻转
 * ============================================================
 * 亲核试剂从离去基团"正后方"进攻，三个基团像伞被吹翻一样翻面（瓦尔登翻转）。
 * 可播放，也可手动拖动进度条逐帧看。目的：把"为什么 SN2 会翻转"变成肉眼可见的几何过程。
 */
import { useCallback, useEffect, useRef, useState } from "react";

const DURATION = 1800;
const cx = 120;
const cy = 66;
const R = 26;
const OFFSETS = [-1.0, 0, 1.0]; // 三个基团相对锥轴的角度展开（弧度）

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function Sn2Inversion() {
  const [p, setP] = useState(0);
  const [playing, setPlaying] = useState(false);
  const raf = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (raf.current != null) cancelAnimationFrame(raf.current);
    raf.current = null;
    setPlaying(false);
  }, []);

  const play = useCallback(() => {
    stop();
    setPlaying(true);
    const start = performance.now();
    const from = p >= 1 ? 0 : p;
    const tick = (now: number) => {
      const t = Math.min(1, from + (now - start) / DURATION);
      setP(t);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else {
        raf.current = null;
        setPlaying(false);
      }
    };
    raf.current = requestAnimationFrame(tick);
  }, [p, stop]);

  useEffect(() => () => stop(), [stop]);

  // 锥轴角：p=0 指向右(离去基团一侧)，p=1 指向左(亲核试剂一侧)
  const axis = lerp(0, Math.PI, p);
  const nuX = lerp(26, 82, p);
  const lgX = lerp(158, 214, p);
  const lgOpacity = p < 0.6 ? 1 : Math.max(0, 1 - (p - 0.6) / 0.4);
  const isTS = p > 0.4 && p < 0.6;

  const hs = OFFSETS.map((off) => {
    const a = axis + off;
    return { x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R };
  });

  return (
    <div className="visual">
      <svg viewBox="0 0 240 120" className="visual-canvas" role="img" aria-label="SN2 背面进攻与构型翻转">
        <defs>
          <marker id="sn2arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L6,3.5 L0,7 Z" fill="var(--c-arrow)" />
          </marker>
        </defs>

        {/* 亲核试剂 Nu⁻ */}
        <circle cx={nuX} cy={cy} r="12" fill="#eef7f5" stroke="var(--accent)" strokeWidth="2" />
        <text x={nuX} y={cy} textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--accent)">
          Nu⁻
        </text>
        {/* 进攻箭头（动画早期显示） */}
        {p < 0.55 && (
          <line
            x1={nuX + 13}
            y1={cy}
            x2={cx - R - 2}
            y2={cy}
            stroke="var(--c-arrow)"
            strokeWidth="1.6"
            strokeDasharray="3 2"
            markerEnd="url(#sn2arrow)"
          />
        )}

        {/* 形成中的 Nu–C 键 */}
        <line
          x1={nuX}
          y1={cy}
          x2={cx}
          y2={cy}
          stroke="var(--c-bond)"
          strokeWidth="2"
          opacity={p}
          strokeDasharray={p < 0.8 ? "4 3" : undefined}
        />
        {/* 断裂中的 C–LG 键 */}
        <line
          x1={cx}
          y1={cy}
          x2={lgX}
          y2={cy}
          stroke="var(--c-bond)"
          strokeWidth="2"
          opacity={lgOpacity}
          strokeDasharray={p > 0.2 ? "4 3" : undefined}
        />

        {/* 三个基团（伞）翻转 */}
        {hs.map((h, i) => (
          <g key={i}>
            <line x1={cx} y1={cy} x2={h.x} y2={h.y} stroke="var(--c-bond)" strokeWidth="1.6" />
            <circle cx={h.x} cy={h.y} r="8.5" fill="var(--bg-canvas)" stroke="var(--c-hydrogen)" strokeWidth="1.4" />
            <text x={h.x} y={h.y} textAnchor="middle" dominantBaseline="central" fontSize="8" fill="var(--c-hydrogen)">
              H
            </text>
          </g>
        ))}

        {/* 中心碳 */}
        <circle cx={cx} cy={cy} r="11" fill="var(--bg-canvas)" stroke="var(--c-carbon)" strokeWidth="2" />
        <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fill="var(--c-carbon)">
          C
        </text>

        {/* 离去基团 LG */}
        <circle cx={lgX} cy={cy} r="12" fill="#fff" stroke="var(--c-halogen)" strokeWidth="2" opacity={lgOpacity} />
        <text x={lgX} y={cy} textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill="var(--c-halogen)" opacity={lgOpacity}>
          Br
        </text>

        {isTS && (
          <text x={cx} y={108} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--brand)">
            过渡态：平面，部分键
          </text>
        )}
      </svg>

      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={p}
        className="visual-range"
        onChange={(e) => {
          stop();
          setP(parseFloat(e.target.value));
        }}
        aria-label="动画进度"
      />

      <div className="mech-controls">
        <button className="primary" onClick={play} disabled={playing}>
          {playing ? "播放中…" : p >= 1 ? "↺ 重新播放" : "▶ 播放"}
        </button>
        <button onClick={() => { stop(); setP(0); }}>回到开始</button>
      </div>

      <p className="visual-hint">
        Nu 只能从离去基团的<strong>正后方</strong>进攻（与 C–Br 的 σ* 重叠最好），结果把中心碳像伞一样翻了面 → <strong>构型翻转</strong>。
      </p>
    </div>
  );
}

export default Sn2Inversion;
