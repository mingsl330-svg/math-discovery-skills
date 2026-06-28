/**
 * MechanismPlayer —— 机理动画播放器（引擎的可视外壳）
 * ============================================================
 * 职责：
 *  - 渲染当前稳定态 (frame)
 *  - 在两个稳定态之间做 morph 动画（lerpScene），并叠加播放该步的弯曲箭头
 *  - 提供分步控制：上一步 / 下一步 / 播放·暂停 / 回放
 *  - 展示这一步的解说与"引导追问"(PRD 8.4)
 *
 * 这是"骨架"实现：动画用 requestAnimationFrame 做线性插值，已可运行。
 * 后续可增强：缓动曲线、箭头沿路径生长、新增原子淡入、学生拖箭头交互。
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Mechanism } from "@/engine/types";
import { curvedArrowPath, lerpScene, newlyAddedAtoms, resolveEndpoint } from "@/engine/geometry";
import { MoleculeScene } from "./MoleculeScene";

const STEP_MS = 1100;

interface Props {
  mechanism: Mechanism;
}

export function MechanismPlayer({ mechanism }: Props) {
  const { frames, transitions, viewBox = "0 0 100 100" } = mechanism;

  /** 当前所处的稳定态索引 */
  const [frameIndex, setFrameIndex] = useState(0);
  /** 过渡进度 0→1；为 null 表示停在某个稳定态上（无动画） */
  const [progress, setProgress] = useState<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const isLast = frameIndex >= frames.length - 1;
  const isFirst = frameIndex === 0;

  const stopRaf = useCallback(() => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
  }, []);

  /** 播放从 frameIndex → frameIndex+1 的过渡 */
  const playNext = useCallback(() => {
    if (isLast) return;
    stopRaf();
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / STEP_MS);
      setProgress(t);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        setFrameIndex((i) => i + 1);
        setProgress(null);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [isLast, stopRaf]);

  const goPrev = useCallback(() => {
    stopRaf();
    setProgress(null);
    setFrameIndex((i) => Math.max(0, i - 1));
  }, [stopRaf]);

  const replay = useCallback(() => {
    stopRaf();
    setProgress(null);
    setFrameIndex(0);
  }, [stopRaf]);

  useEffect(() => () => stopRaf(), [stopRaf]);

  // ---- 计算当前要渲染的原子坐标 ----
  const animating = progress != null && !isLast;
  const fromScene = frames[frameIndex];
  const toScene = animating ? frames[frameIndex + 1] : fromScene;
  const renderedAtoms = animating ? lerpScene(fromScene, toScene, progress!) : fromScene.atoms;

  // morph 时，下一帧新增的原子用淡入
  const added = animating ? new Set(newlyAddedAtoms(fromScene, toScene).map((a) => a.id)) : new Set<string>();
  const atomOpacity = (atomId: string) => (added.has(atomId) ? progress! : 1);

  // ---- 当前这一步的箭头（动画进行中才显示）----
  const activeTransition = animating ? transitions[frameIndex] : null;

  // ---- 文案：动画中显示"将要发生"，静止时显示当前稳定态 ----
  const captionTransition = isLast ? null : transitions[frameIndex];

  return (
    <div className="mech-player">
      <svg viewBox={viewBox} className="mech-canvas" role="img" aria-label={mechanism.title}>
        <defs>
          <marker
            id="arrowhead"
            markerWidth="6"
            markerHeight="6"
            refX="4"
            refY="3"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path d="M0,0 L5,3 L0,6 Z" fill="var(--c-arrow)" />
          </marker>
        </defs>

        <MoleculeScene
          atoms={renderedAtoms}
          bonds={(animating ? toScene : fromScene).bonds}
          atomOpacity={(a) => atomOpacity(a.id)}
        />

        {/* 弯曲箭头：在过渡动画期间叠加 */}
        {activeTransition?.arrows.map((arrow) => {
          const start = resolveEndpoint(fromScene, arrow.from);
          const end = resolveEndpoint(fromScene, arrow.to);
          return (
            <path
              key={arrow.id}
              d={curvedArrowPath(start, end, arrow.curvature ?? 0.35)}
              fill="none"
              stroke="var(--c-arrow)"
              strokeWidth={0.9}
              strokeLinecap="round"
              markerEnd="url(#arrowhead)"
              opacity={Math.min(1, (progress ?? 0) * 1.4)}
            />
          );
        })}
      </svg>

      {/* 解说区 */}
      <div className="mech-caption">
        <div className="mech-step-label">
          {animating
            ? `第 ${frameIndex + 1} 步 → 第 ${frameIndex + 2} 步`
            : `${frameIndex + 1} / ${frames.length}　${fromScene.label}`}
        </div>
        {captionTransition && <p className="mech-narration">{captionTransition.narration}</p>}
        {captionTransition?.prompts && (
          <ul className="mech-prompts">
            {captionTransition.prompts.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
      </div>

      {/* 控制条 */}
      <div className="mech-controls">
        <button onClick={goPrev} disabled={isFirst || animating}>
          ← 上一步
        </button>
        <button className="primary" onClick={playNext} disabled={isLast || animating}>
          {animating ? "播放中…" : "下一步 ▶"}
        </button>
        <button onClick={replay} disabled={animating}>
          ↺ 回放
        </button>
      </div>
    </div>
  );
}

export default MechanismPlayer;
