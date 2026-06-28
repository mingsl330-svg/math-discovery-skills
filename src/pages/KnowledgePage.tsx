/**
 * 知识点学习页 —— 由"推理内容"驱动（产品核心）。
 * 设计：粘性步骤导航(滚动高亮) + 每个推理阶段独立配色 + 揭示动画，让"七区块"像一段旅程。
 * 机理动画只是第 4 块里的一个可选插槽。
 */
import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

/** 内联设置 CSS 变量 --block-accent */
const accentVar = (c: string) => ({ "--block-accent": c }) as CSSProperties;
import { Link, useParams } from "react-router-dom";
import { KNOWLEDGE_UNITS, getKnowledgeBySlug, getMechanismFor } from "@/data/knowledge-units";
import { getUnitContent } from "@/data/content";
import { REASONING_CHAIN, FRAMEWORK_MOTTO } from "@/data/reasoning-framework";
import type { ReasoningBlock as ReasoningBlockData } from "@/types/content";
import { MechanismPlayer } from "@/components/MechanismPlayer";
import { visualFor } from "@/components/visuals";
import type { BlockKey } from "@/components/visuals";
import Placeholder from "./Placeholder";

const STEPS = [
  { id: "b1", short: "现象", accent: "var(--stage-1)" },
  { id: "b2", short: "结构", accent: "var(--stage-2)" },
  { id: "b3", short: "电子", accent: "var(--stage-3)" },
  { id: "b4", short: "机理", accent: "var(--stage-4)" },
  { id: "b5", short: "迁移", accent: "var(--stage-5)" },
  { id: "b6", short: "确认", accent: "var(--brand)" },
  { id: "b7", short: "补救", accent: "var(--text-muted)" },
];

function titleForId(id: string): string {
  return KNOWLEDGE_UNITS.find((u) => u.id === id)?.title ?? id;
}
function slugForId(id: string): string | undefined {
  return KNOWLEDGE_UNITS.find((u) => u.id === id)?.slug;
}

export default function KnowledgePage() {
  const { slug } = useParams();
  const unit = slug ? getKnowledgeBySlug(slug) : undefined;
  const [active, setActive] = useState("b1");

  // 滚动高亮当前所在的区块
  useEffect(() => {
    const els = STEPS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (els.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [slug]);

  if (!unit) {
    return <Placeholder title="知识点未找到" note={`没有 slug 为 "${slug}" 的知识点。`} />;
  }
  const content = getUnitContent(unit.id);
  const mechanism = getMechanismFor(unit);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  /** 某区块的"插槽"：可选的概念图示 +（机理区块）机理动画 */
  const renderExtra = (block: BlockKey) => {
    const visual = visualFor(unit.id, block);
    const showMech = block === "mechanism" && mechanism;
    if (!visual && !showMech) return null;
    return (
      <>
        {visual && (
          <div className="visual-slot">
            <div className="visual-slot-label">图示 · 帮助理解（可动手玩）</div>
            {visual}
          </div>
        )}
        {showMech && (
          <div className="mech-slot">
            <div className="mech-slot-label">配套动画（辅助理解，可选）</div>
            <MechanismPlayer mechanism={mechanism!} />
          </div>
        )}
      </>
    );
  };

  return (
    <main className="page">
      <div className="unit-hero">
        <span className="eyebrow">
          {unit.stage} · 学习地图 L{unit.mapLayer}
        </span>
        <h1>{unit.title}</h1>
        <p className="motto">{FRAMEWORK_MOTTO}</p>
        <p style={{ color: "var(--text-muted)", margin: 0 }}>
          <strong>核心模型：</strong>
          {unit.coreModel}
        </p>
      </div>

      {/* 步骤导航 */}
      <nav className="step-nav" aria-label="学习步骤">
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            className={`step-pill${active === s.id ? " active" : ""}`}
            style={accentVar(s.accent)}
            onClick={() => go(s.id)}
          >
            <span className="dot" />
            {i + 1} {s.short}
          </button>
        ))}
      </nav>

      {/* "联系"板块 */}
      <div className="connections">
        <div className="conn-col">
          <div className="conn-label">基础（先会这些）</div>
          {unit.prerequisites.length === 0 ? (
            <span className="conn-empty">无</span>
          ) : (
            <ul>
              {unit.prerequisites.map((pid) => {
                const s = slugForId(pid);
                return <li key={pid}>{s ? <Link to={`/learn/${s}`}>{titleForId(pid)}</Link> : titleForId(pid)}</li>;
              })}
            </ul>
          )}
        </div>
        <div className="conn-col">
          <div className="conn-label">目标（这页要懂）</div>
          <ul>
            <li>{unit.learningGoal}</li>
          </ul>
        </div>
        <div className="conn-col">
          <div className="conn-label">展望（之后会用到）</div>
          {unit.outlook && unit.outlook.length > 0 ? (
            <ul>
              {unit.outlook.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          ) : (
            <span className="conn-empty">—</span>
          )}
        </div>
      </div>

      {!content && (
        <div className="card">
          <p style={{ color: "var(--text-muted)" }}>该知识点的推理内容尚未编写。</p>
        </div>
      )}

      {content && (
        <>
          <ReasoningBlock id="b1" n={1} title="现象入口" accent="var(--stage-1)" block={content.phenomenon} extra={renderExtra("phenomenon")} />
          <ReasoningBlock id="b2" n={2} title="结构观察" accent="var(--stage-2)" block={content.structure} extra={renderExtra("structure")} />
          <ReasoningBlock id="b3" n={3} title="电子解释" accent="var(--stage-3)" block={content.electrons} extra={renderExtra("electrons")} />
          <ReasoningBlock id="b4" n={4} title="机理推理" accent="var(--stage-4)" block={content.mechanism} extra={renderExtra("mechanism")} />
          <ReasoningBlock id="b5" n={5} title="迁移验证" accent="var(--stage-5)" block={content.transfer} extra={renderExtra("transfer")} />
        </>
      )}

      <div id="b6" className="card block" style={accentVar("var(--brand)")}>
        <div className="block-head">
          <span className="block-num">6</span>
          <h2>掌握确认</h2>
        </div>
        <p>不打分。用五层确认诊断你的理解走到了哪一层：</p>
        <Link className="reveal-btn" to={`/mastery/${unit.id}`}>
          开始掌握确认 →
        </Link>
      </div>

      <div id="b7" className="card subtle">
        <div className="block-head">
          <span className="block-num" style={{ background: "var(--text-muted)" }}>
            7
          </span>
          <h2>补救路径</h2>
        </div>
        <p style={{ color: "var(--text-muted)", margin: 0 }}>
          每一道确认题答错时，系统不是扣分，而是把你送回"真正缺的那块"——例如"说不出羰基碳为什么偏正"
          会回到「电负性与极性键」。
        </p>
      </div>

      <details className="card subtle">
        <summary>这一页用到的通用推理方法（每个知识点都一样）</summary>
        <ol className="reasoning-chain">
          {REASONING_CHAIN.map((s) => (
            <li key={s.question}>{s.question}</li>
          ))}
        </ol>
      </details>
    </main>
  );
}

function ReasoningBlock({
  id,
  n,
  title,
  accent,
  block,
  extra,
}: {
  id: string;
  n: number;
  title: string;
  accent: string;
  block: ReasoningBlockData;
  extra?: ReactNode;
}) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div id={id} className="card block" style={accentVar(accent)}>
      <div className="block-head">
        <span className="block-num">{n}</span>
        <h2>{title}</h2>
      </div>
      <p>{block.prompt}</p>

      <div className="guiding">
        <div className="guiding-label">先自己想一想：</div>
        <ul>
          {block.guidingQuestions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </div>

      {block.evidence && block.evidence.length > 0 && (
        <div className="evidence">
          <div className="guiding-label">我们怎么知道（证据）：</div>
          <ul>
            {block.evidence.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      {extra}

      {!revealed ? (
        <button className="reveal-btn" onClick={() => setRevealed(true)}>
          我想过了，一起核对思路 ↓
        </button>
      ) : (
        <div className="logic-chain">
          <div className="guiding-label">逻辑链（核对你的思路，不是用来背的）：</div>
          <ol>
            {block.logicChain.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          {block.deeper && (
            <details className="deeper">
              <summary>{block.deeper.title}</summary>
              {block.deeper.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </details>
          )}

          {block.openQuestion && (
            <div className="open-q">
              <strong>留给你想：</strong>
              {block.openQuestion}
            </div>
          )}

          {block.pitfalls && block.pitfalls.length > 0 && (
            <div className="pitfalls">
              <strong>常见误区：</strong>
              <ul>
                {block.pitfalls.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
