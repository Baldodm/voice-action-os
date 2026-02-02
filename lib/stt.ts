export interface STTProvider {
  transcribe(audioUrl: string, languageHint?: string): Promise<{ text: string; language: string }>;
}

export class MockSTTProvider implements STTProvider {
  async transcribe(): Promise<{ text: string; language: string }> {
    return {
      text: "Mock transcript: ricordami di inviare il recap e fissare la prossima call.",
      language: "it",
    };
  }
}
