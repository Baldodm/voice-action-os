export default function CardDetailPage({ params }: { params: { id: string } }) {
  return (
    <section className="card">
      <h2>ActionCard {params.id}</h2>
      <p>Status: ready</p>
      <h3>Output A</h3>
      <pre style={{ whiteSpace: "pre-wrap" }}>
Sintesi: follow-up con cliente A.
P1: invia recap email.
P1: aggiorna CRM.
P1: schedula call.
P2: prepara proposta.
P3: rivedi note.
Tempo stimato: 45 min.
Messaggio: Ciao, recap allegato.
Rischio: mancano dati budget.
Prossimo step: chiedi budget.
      </pre>
      <button className="button">Espandi</button>
      <button className="button secondary" style={{ marginLeft: 8 }}>Salva come task</button>
    </section>
  );
}
