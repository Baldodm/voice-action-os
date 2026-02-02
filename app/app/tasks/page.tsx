const tasks = [
  { id: "t1", title: "Invia recap", status: "today" },
  { id: "t2", title: "Pianifica sprint", status: "scheduled" }
];

export default function TasksPage() {
  return (
    <section>
      <div className="card">
        <h2>Tasks</h2>
        <p>Inbox, today, scheduled, done.</p>
      </div>
      {tasks.map((task) => (
        <div key={task.id} className="card">
          <strong>{task.title}</strong>
          <div className="badge">{task.status}</div>
        </div>
      ))}
    </section>
  );
}
