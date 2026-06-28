/** 通用占位页：尚未实现的路由先用它，保证导航不断链。 */
export default function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <main className="page">
      <div className="card">
        <div className="eyebrow">占位页</div>
        <h2>{title}</h2>
        <p style={{ color: "var(--text-muted)" }}>{note}</p>
      </div>
    </main>
  );
}
