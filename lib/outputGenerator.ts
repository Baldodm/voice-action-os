const templates = {
  it: {
    summary: "Sintesi",
    actions: "Azioni",
    effort: "Tempo stimato",
    message: "Messaggi pronti",
    risk: "Rischio/blocco",
    next: "Prossimo step",
  },
  en: {
    summary: "Summary",
    actions: "Top actions",
    effort: "Estimated time",
    message: "Ready messages",
    risk: "Risk/blocker",
    next: "Next step",
  },
  es: {
    summary: "Resumen",
    actions: "Acciones",
    effort: "Tiempo estimado",
    message: "Mensajes listos",
    risk: "Riesgo/bloqueo",
    next: "Siguiente paso",
  },
};

export function generateOutputA({
  transcript,
  language,
}: {
  transcript: string;
  language: "it" | "en" | "es";
}): string {
  const t = templates[language];
  return [
    `${t.summary}: ${transcript.slice(0, 60)}...`,
    `${t.actions} P1: 1) Follow-up 2) CRM 3) Calendario`,
    "P2: prepara materiali",
    "P3: revisione note",
    `${t.effort}: 30-45 min`,
    `${t.message}: "Ciao, recap allegato."`,
    `${t.risk}: dati mancanti`,
    `${t.next}: richiedi info`,
  ].join("\n");
}

export function generateOutputB({
  transcript,
  language,
  workspace,
}: {
  transcript: string;
  language: "it" | "en" | "es";
  workspace: "personal" | "work" | "study";
}): string {
  const t = templates[language];
  const workSection = workspace === "work" ? "Task area work: aggiornare CRM, allineare team." : "";
  const studySection = workspace === "study" ? "Piano studio: 2 blocchi da 45 min con review." : "";
  return [
    `${t.summary}: ${transcript.slice(0, 80)}...`,
    "Agenda a blocchi:",
    "- Blocco 1: organizzazione", 
    "- Blocco 2: esecuzione",
    "Checklist:",
    "- item 1\n- item 2\n- item 3",
    workSection,
    studySection,
    `${t.next}: conferma priorità`,
  ].filter(Boolean).join("\n");
}
