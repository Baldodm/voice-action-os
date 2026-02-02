const cards = [
  { id: "1", title: "Call cliente A", status: "ready", tag: "today" },
  { id: "2", title: "Sprint planning", status: "transcribing", tag: "week" }
];

export default function AppHome() {
  return (
    <section>
      <div className="card">
        <h2>Timeline</h2>
        <p>Conversation-first ActionCards.</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <span className="badge">Personal</span>
          <span className="badge">Work</span>
          <span className="badge">Study</span>
        </div>
        <div style={{ marginTop: 12 }}>
          <button className="button">Registra audio</button>
          <button className="button secondary" style={{ marginLeft: 8 }}>Tag rapido</button>
        </div>
      </div>
      {cards.map((card) => (
        <a key={card.id} href={`/app/card/${card.id}`} className="card">
          <strong>{card.title}</strong>
          <div>
            <span className="badge">{card.status}</span>
            <span className="badge">{card.tag}</span>
          </div>
        </a>
      ))}
    </section>
  );
}
