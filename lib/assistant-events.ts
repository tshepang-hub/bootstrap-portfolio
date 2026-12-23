export const ASK_ASSISTANT_EVENT = "portfolio:ask-assistant";

export type AskAssistantDetail = {
  question: string;
};

export function askAssistant(question: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<AskAssistantDetail>(ASK_ASSISTANT_EVENT, {
      detail: { question },
    })
  );
}
