export default function ProfilePage() {
  return (
    <section className="card">
      <h2>Profilo</h2>
      <div className="field">
        <label>Ruolo personale</label>
        <input placeholder="Founder" />
      </div>
      <div className="field">
        <label>Ruolo lavoro</label>
        <input placeholder="Product Manager" />
      </div>
      <div className="field">
        <label>Ruolo study</label>
        <input placeholder="Studente" />
      </div>
      <button className="button">Salva (mock)</button>
    </section>
  );
}
