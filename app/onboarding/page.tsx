export default function OnboardingPage() {
  return (
    <section className="card">
      <h2>Onboarding</h2>
      <p>Personal-first. Attiva Work e Study se ti servono.</p>
      <form>
        <div className="field">
          <label>Lingua UI</label>
          <select defaultValue="it">
            <option value="it">Italiano</option>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>
        <div className="field">
          <label>Timezone</label>
          <input placeholder="Europe/Rome" defaultValue="Europe/Rome" />
        </div>
        <div className="field">
          <label>Work attivo</label>
          <input type="checkbox" />
        </div>
        <div className="field">
          <label>Study attivo</label>
          <input type="checkbox" />
        </div>
        <div className="field">
          <label>Ruolo personale</label>
          <input placeholder="Es: Founder" />
        </div>
        <div className="field">
          <label>Ruolo lavoro</label>
          <input placeholder="Es: Product" />
        </div>
        <div className="field">
          <label>Preferenze tono</label>
          <select defaultValue="direct">
            <option value="direct">Direct</option>
            <option value="friendly">Friendly</option>
            <option value="formal">Formal</option>
          </select>
        </div>
        <div className="field">
          <label>Canale preferito</label>
          <select defaultValue="internal">
            <option value="internal">In-app</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
          </select>
        </div>
        <button className="button" type="button">Salva (mock)</button>
      </form>
    </section>
  );
}
