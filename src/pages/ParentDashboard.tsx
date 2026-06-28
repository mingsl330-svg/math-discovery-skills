/**
 * 家长端理解地图（骨架）—— PRD 第 11 节
 * 重点：展示"理解状态"而非分数；给家长简单的陪学引导问题。
 * 数据先用示例，后续接 LearningState。
 */
const STATUS_COLOR: Record<string, string> = {
  未建立理解: "var(--status-none)",
  部分理解: "var(--status-partial)",
  基本理解: "var(--status-basic)",
  可以迁移: "var(--status-transfer)",
};

const SAMPLE = [
  { topic: "官能团识别", status: "基本理解" },
  { topic: "羰基极化", status: "部分理解" },
  { topic: "亲核/亲电判断", status: "基本理解" },
  { topic: "弯曲箭头", status: "未建立理解" },
  { topic: "产物预测", status: "未建立理解" },
];

const GUIDE_QUESTIONS = [
  "氧和碳谁更吸电子？",
  "羰基碳为什么会偏正？",
  "亲核试剂为什么要进攻羰基碳？",
];

export default function ParentDashboard() {
  return (
    <main className="page">
      <div className="unit-hero">
        <span className="eyebrow">家长端 · 看理解状态，不看分数</span>
        <h1>孩子当前模块：羰基亲核加成</h1>
      </div>

      <div className="card">
        <h2>理解状态</h2>
        {SAMPLE.map((row) => (
          <div
            key={row.topic}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0" }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: STATUS_COLOR[row.status],
                flex: "0 0 auto",
              }}
            />
            <span style={{ flex: 1 }}>{row.topic}</span>
            <span style={{ color: "var(--text-muted)", fontSize: 14 }}>{row.status}</span>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>陪学建议</h2>
        <p style={{ color: "var(--text-muted)" }}>
          不要先让孩子背反应式。先用这 3 个问题，引导孩子说出逻辑链：
        </p>
        <ol>
          {GUIDE_QUESTIONS.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </div>
    </main>
  );
}
