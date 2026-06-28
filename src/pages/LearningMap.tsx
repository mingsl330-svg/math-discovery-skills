import { Link } from "react-router-dom";
import { KNOWLEDGE_UNITS } from "@/data/knowledge-units";
import { getUnitContent } from "@/data/content";
import type { KnowledgeUnit } from "@/types/knowledge";

const LAYERS: { n: number; title: string; sub: string }[] = [
  { n: 1, title: "看懂分子", sub: "先会看结构，而不是先背反应" },
  { n: 2, title: "看懂电子", sub: "反应由电子分布决定，不是物质名称" },
  { n: 3, title: "看懂反应", sub: "用电子流动理解反应" },
  { n: 4, title: "看懂选择性", sub: "为什么主要生成这个产物" },
  { n: 5, title: "看懂合成", sub: "从单个反应走向路线设计" },
];

export default function LearningMap() {
  return (
    <main className="page">
      <div className="unit-hero">
        <span className="eyebrow">学习地图</span>
        <h1>按"理解路径"排列，而不是按官能团罗列</h1>
        <p style={{ color: "var(--text-muted)", margin: 0 }}>
          先会看结构，再看懂电子，然后才用电子流动理解反应。沿着这条路一层层走上去——
          下面是第一版的核心模块。
        </p>
      </div>

      <div className="journey">
        {LAYERS.map((layer) => {
          const units = KNOWLEDGE_UNITS.filter((u) => u.mapLayer === layer.n && u.inMvp);
          if (units.length === 0) return null;
          return (
            <section key={layer.n} className="map-layer">
              <div className="layer-dot">L{layer.n}</div>
              <h3>
                {layer.title}
                <span className="sub">{layer.sub}</span>
              </h3>
              <div className="unit-grid">
                {units.map((u) => (
                  <UnitTile key={u.id} unit={u} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}

function UnitTile({ unit }: { unit: KnowledgeUnit }) {
  const hasContent = !!getUnitContent(unit.id);
  const hasMechanism = !!unit.mechanismId;
  return (
    <Link to={`/learn/${unit.slug}`} className={`unit-tile${hasContent ? "" : " soon"}`}>
      <strong>{unit.title}</strong>
      {hasMechanism && <span className="anim-tag">含动画</span>}
      <div className="goal">{unit.learningGoal}</div>
    </Link>
  );
}
