import { Link } from "react-router-dom";

const PATH = ["结构", "电子分布", "反应中心", "电子流动", "中间体", "产物", "迁移"];

const FEATURES = [
  {
    ico: "🔍",
    bg: "var(--joy-soft)",
    title: "先发现，再理解",
    body: "每个知识点从一个真实现象开始：先让你自己想，再和你一起把逻辑链走通——不是丢给你一个要背的结论。",
  },
  {
    ico: "⚡",
    bg: "#f3eefe",
    title: "看见看不见的电子",
    body: "电负性、极性、π 键、机理……这些抽象的东西，我们用严谨的图示和动画画出来，让你真的「看见」它们怎么动。",
  },
  {
    ico: "🧭",
    bg: "#e6faf6",
    title: "知道自己卡在哪",
    body: "不打分、不排名。五层确认帮你发现「哪一层还没通」，并把你送回真正缺的那块去补——而不是罚你重做。",
  },
];

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <span className="eyebrow">理解型学习 · 不刷题 · 不排名</span>
        <h1>从"记住反应"到"理解分子为什么这样反应"</h1>
        <p>
          Organic Discovery Lab 借鉴 Clayden 的机理化学思想，为高中生与家长重新设计了一套"会推理"的
          有机化学学习方法。我们不让你背，我们陪你想通。
        </p>

        <div className="hero-path">
          {PATH.map((p, i) => (
            <span key={p} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span className="chip">{p}</span>
              {i < PATH.length - 1 && <span className="arrow">→</span>}
            </span>
          ))}
        </div>

        <div className="btn-row">
          <Link className="btn btn-primary" to="/map">
            进入学习地图 →
          </Link>
          <Link className="btn btn-ghost" to="/learn/carbonyl-nucleophilic-addition">
            看样板：羰基亲核加成
          </Link>
        </div>

        <svg className="hero-molecule" viewBox="0 0 120 120" fill="none" aria-hidden>
          <line x1="30" y1="78" x2="60" y2="60" stroke="#fff" strokeWidth="3" />
          <line x1="60" y1="60" x2="90" y2="78" stroke="#fff" strokeWidth="3" />
          <line x1="57" y1="60" x2="57" y2="30" stroke="#fff" strokeWidth="3" />
          <line x1="63" y1="60" x2="63" y2="30" stroke="#fff" strokeWidth="3" />
          <circle cx="30" cy="78" r="9" fill="#fff" />
          <circle cx="90" cy="78" r="9" fill="#fff" />
          <circle cx="60" cy="26" r="11" fill="#ff7a59" />
        </svg>
      </section>

      <section className="feature-grid">
        {FEATURES.map((f) => (
          <div className="feature" key={f.title}>
            <div className="ico" style={{ background: f.bg }}>
              {f.ico}
            </div>
            <h3 style={{ margin: "0 0 6px" }}>{f.title}</h3>
            <p style={{ margin: 0, color: "var(--text-muted)", fontSize: 14 }}>{f.body}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
