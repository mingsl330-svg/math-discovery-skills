/**
 * 掌握确认中心 —— PRD 第 9 节
 * 不评分、不排名。展示五层确认，并把每层的"诊断规则 → 补救去向"摊开，
 * 体现"发现没理解的部分并送回对应模块"的闭环。
 * （判题交互在后续里程碑接入；此处先把诊断逻辑可见化。）
 */
import { Link, useParams } from "react-router-dom";
import { KNOWLEDGE_UNITS } from "@/data/knowledge-units";
import { getMasteryChecks } from "@/data/mastery-checks";

export default function MasteryCheck() {
  const { knowledgeId } = useParams();
  const unit = KNOWLEDGE_UNITS.find((u) => u.id === knowledgeId);
  const checks = knowledgeId ? getMasteryChecks(knowledgeId) : [];

  return (
    <main className="page">
      <div className="unit-hero">
        <span className="eyebrow">掌握确认 · 诊断理解，不评分</span>
        <h1>{unit ? unit.title : knowledgeId}</h1>
        <p style={{ color: "var(--text-muted)", margin: 0 }}>
          状态：未建立理解 → 部分理解 → 基本理解 → 可以迁移。答错不扣分，只告诉你"缺哪块、去哪补"。
        </p>
      </div>

      {checks.length === 0 && (
        <div className="card">
          <p style={{ color: "var(--text-muted)" }}>该知识点的确认题尚未编写。</p>
        </div>
      )}

      {checks.map((check, i) => (
        <div className="card" key={check.id}>
          <div className="block-head">
            <span className="block-num">{i + 1}</span>
            <h2>
              Level {i + 1}：{check.level}
            </h2>
          </div>
          <p>{check.prompt}</p>

          {check.diagnosisRules && check.diagnosisRules.length > 0 && (
            <div className="diagnosis">
              <div className="guiding-label">如果出现这些情况：</div>
              {check.diagnosisRules.map((rule) => {
                const target = KNOWLEDGE_UNITS.find((u) => u.slug === rule.remediation);
                return (
                  <div className="diagnosis-rule" key={rule.condition}>
                    <div className="dx-cond">⚠ {rule.condition}</div>
                    <div className="dx-msg">{rule.message}</div>
                    <div className="dx-fix">
                      → 回到{" "}
                      <Link to={`/learn/${rule.remediation}`}>
                        {target ? target.title : rule.remediation}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </main>
  );
}
