"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "motion/react";
import {
  ASK_ASSISTANT_EVENT,
  type AskAssistantDetail,
} from "@/lib/assistant-events";
import {
  MAX_ASSISTANT_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_USER_TURNS,
  MIN_REQUEST_GAP_MS,
} from "@/lib/chat-limits";
import { profile, suggestedQuestions } from "@/lib/profile";
import MagneticButton from "./micro/MagneticButton";
import SkeletonHandoff from "./micro/SkeletonHandoff";
import VelocityTilt from "./micro/VelocityTilt";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  pending?: boolean;
};

export default function ChatWidget() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const scrollY = useMotionValue(0);
  const askRef = useRef<(question: string) => Promise<void>>(async () => {});

  useEffect(() => {
    fetch("/api/chat")
      .then((response) => response.json())
      .then((data: { configured?: boolean }) => setConfigured(Boolean(data.configured)))
      .catch(() => setConfigured(false));
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTop = list.scrollHeight;
    scrollY.set(list.scrollTop);
  }, [messages, open, scrollY]);

  useEffect(() => {
    if (!cooldownUntil) return;
    const wait = cooldownUntil - Date.now();
    if (wait <= 0) {
      setCooldownUntil(0);
      return;
    }
    const timer = window.setTimeout(() => setCooldownUntil(0), wait);
    return () => window.clearTimeout(timer);
  }, [cooldownUntil]);

  const friendlyError = (error: unknown) => {
    if (error instanceof TypeError && /failed to fetch/i.test(error.message)) {
      return "The assistant could not be reached. Refresh the page and try again.";
    }
    if (error instanceof Error && error.message) return error.message;
    return "The assistant could not answer just now.";
  };

  const postChat = async (payload: { role: "user" | "assistant"; content: string }[]) => {
    const request = () =>
      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });

    try {
      return await request();
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      await new Promise((resolve) => setTimeout(resolve, 400));
      return request();
    }
  };

  const userTurns = messages.filter((message) => message.role === "user").length;
  const atTurnLimit = userTurns >= MAX_USER_TURNS;
  const coolingDown = Date.now() < cooldownUntil;
  const inputLocked = busy || configured === false || atTurnLimit || coolingDown;

  const ask = async (question: string) => {
    const content = question.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!content || busy || atTurnLimit || Date.now() < cooldownUntil) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };
    const pendingId = crypto.randomUUID();
    const nextMessages = [...messages, userMessage];

    setMessages([
      ...nextMessages,
      { id: pendingId, role: "assistant", content: "", pending: true },
    ]);
    setInput("");
    setBusy(true);

    try {
      const response = await postChat(
        nextMessages.map(({ role, content: text }) => ({
          role,
          content: role === "assistant" ? text.slice(0, MAX_ASSISTANT_LENGTH) : text,
        }))
      );

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        const retryAfter = Number(response.headers.get("Retry-After") || "0");
        if (response.status === 429 && retryAfter > 0) {
          setCooldownUntil(Date.now() + retryAfter * 1000);
        }
        throw new Error(data?.error || "The assistant could not answer just now.");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let answer = "";

      if (!reader) throw new Error("The assistant could not answer just now.");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages((current) =>
          current.map((message) =>
            message.id === pendingId
              ? { ...message, content: answer, pending: false }
              : message
          )
        );
      }

      if (!answer.trim()) {
        throw new Error("The assistant could not answer just now.");
      }
    } catch (error) {
      const message = friendlyError(error);
      setMessages((current) =>
        current.map((item) =>
          item.id === pendingId ? { ...item, content: message, pending: false } : item
        )
      );
    } finally {
      setBusy(false);
      setCooldownUntil((current) => Math.max(current, Date.now() + MIN_REQUEST_GAP_MS));
    }
  };

  askRef.current = ask;

  useEffect(() => {
    const onAsk = (event: Event) => {
      const question = (event as CustomEvent<AskAssistantDetail>).detail?.question;
      if (!question) return;
      setOpen(true);
      void askRef.current(question);
    };
    window.addEventListener(ASK_ASSISTANT_EVENT, onAsk);
    return () => window.removeEventListener(ASK_ASSISTANT_EVENT, onAsk);
  }, []);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void ask(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Ask about Tshepang"
            className="flex h-[min(32rem,calc(100vh-7rem))] w-[min(24rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-950"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 16 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 16 }}
            transition={{ duration: reduce ? 0.12 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
          >
            <header className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
              <div>
                <p className="font-heading text-base font-semibold">Ask about {profile.firstName}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Projects, skills, availability, and contact
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-lg p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div
              ref={listRef}
              onScroll={(event) => scrollY.set(event.currentTarget.scrollTop)}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {configured === false ? (
                <p className="rounded-2xl bg-neutral-100 px-3 py-2 text-sm text-neutral-600 dark:bg-neutral-900 dark:text-neutral-300">
                  The assistant is not configured yet. Add a Groq API key to enable answers.
                </p>
              ) : atTurnLimit && messages.length > 0 ? (
                <>
                  {messages.map((message) => (
                    <VelocityTilt
                      key={message.id}
                      scrollY={scrollY}
                      className={`max-w-[90%] ${message.role === "user" ? "ml-auto" : ""}`}
                    >
                      <div
                        className={`rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                          message.role === "user"
                            ? "bg-primary-600 text-white"
                            : "bg-neutral-100 text-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
                        }`}
                      >
                        {message.role === "assistant" ? (
                          <SkeletonHandoff loading={Boolean(message.pending)}>
                            <p className="whitespace-pre-wrap">{message.content}</p>
                          </SkeletonHandoff>
                        ) : (
                          <p className="whitespace-pre-wrap">{message.content}</p>
                        )}
                      </div>
                    </VelocityTilt>
                  ))}
                  <p className="rounded-2xl bg-neutral-100 px-3 py-2 text-sm text-neutral-600 dark:bg-neutral-900 dark:text-neutral-300">
                    You have reached the {MAX_USER_TURNS}-question limit for this chat. Use the contact form if you want to continue the conversation.
                  </p>
                </>
              ) : messages.length === 0 ? (
                <div className="space-y-3">
                  <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    Ask anything about {profile.name}&apos;s work, stack, or how to get in touch.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => void ask(question)}
                        disabled={inputLocked}
                        className="rounded-full bg-primary-50 px-3 py-1.5 text-left text-xs font-medium text-primary-700 hover:bg-primary-100 dark:bg-primary-950/50 dark:text-primary-300"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((message) => (
                  <VelocityTilt
                    key={message.id}
                    scrollY={scrollY}
                    className={`max-w-[90%] ${message.role === "user" ? "ml-auto" : ""}`}
                  >
                    <div
                      className={`rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                        message.role === "user"
                          ? "bg-primary-600 text-white"
                          : "bg-neutral-100 text-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <SkeletonHandoff loading={Boolean(message.pending)}>
                          <p className="whitespace-pre-wrap">{message.content}</p>
                        </SkeletonHandoff>
                      ) : (
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      )}
                    </div>
                  </VelocityTilt>
                ))
              )}
            </div>

            <form onSubmit={onSubmit} className="border-t border-neutral-200 p-3 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  maxLength={MAX_MESSAGE_LENGTH}
                  disabled={inputLocked}
                  placeholder={
                    atTurnLimit
                      ? "Question limit reached"
                      : coolingDown
                        ? "Please wait a moment"
                        : "Ask a question"
                  }
                  aria-label="Ask a question about Tshepang"
                  className="h-11 flex-1 rounded-full border border-neutral-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-900"
                />
                <MagneticButton
                  type="submit"
                  disabled={inputLocked || !input.trim()}
                  ariaLabel="Send question"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-600 text-white disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </MagneticButton>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <MagneticButton
        onClick={() => setOpen((value) => !value)}
        ariaLabel={open ? "Close assistant" : "Ask about Tshepang"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/30"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </MagneticButton>
    </div>
  );
}
