"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import {
  CapturedLeadData,
  INITIAL_QUICK_REPLIES,
  LeadCaptureStep,
  processRuleBasedMessage,
} from "@/src/utils/chatbotEngine";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  bookingHref?: string;
  mode?: "ai" | "rule-based";
}

interface ChatbotWidgetProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  mobileStickyVisible?: boolean;
}

function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: "welcome-1",
      role: "assistant",
      text: `Welcome to ${clientConfig.companyName}. Looking to bring your vehicle back to its best?`,
      mode: "rule-based",
    },
  ];
}

export function ChatbotWidget({
  isOpen,
  setIsOpen,
  mobileStickyVisible = true,
}: ChatbotWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(createInitialMessages);
  const [inputValue, setInputValue] = useState("");
  const [quickReplies, setQuickReplies] = useState<string[]>(INITIAL_QUICK_REPLIES);
  const [step, setStep] = useState<LeadCaptureStep>("idle");
  const [leadData, setLeadData] = useState<CapturedLeadData>({});
  const [isSending, setIsSending] = useState(false);
  const [activeMode, setActiveMode] = useState<"ai" | "rule-based">("rule-based");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const msgIdRef = useRef<number>(2);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      const timer = setTimeout(() => inputRef.current?.focus(), 160);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, setIsOpen]);

  if (!clientConfig.chatbotEnabled) {
    return null;
  }

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `user-${msgIdRef.current++}`,
      role: "user",
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputValue("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          step,
          leadData,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!response.ok) {
        throw new Error("Concierge endpoint unavailable");
      }

      const data = await response.json();
      setStep(data.nextStep || "idle");
      setLeadData(data.leadData || leadData);
      setQuickReplies(
        Array.isArray(data.quickReplies) ? data.quickReplies : []
      );
      setActiveMode(data.mode === "ai" ? "ai" : "rule-based");

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${msgIdRef.current++}`,
          role: "assistant",
          text: data.reply,
          bookingHref: data.bookingHref,
          mode: data.mode === "ai" ? "ai" : "rule-based",
        },
      ]);
    } catch {
      const fallback = processRuleBasedMessage(trimmed, step, leadData);
      setStep(fallback.nextStep);
      setLeadData(fallback.leadData);
      setQuickReplies(fallback.quickReplies || []);
      setActiveMode("rule-based");

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${msgIdRef.current++}`,
          role: "assistant",
          text: fallback.reply,
          bookingHref: fallback.bookingHref,
          mode: "rule-based",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  function handleReset() {
    setMessages(createInitialMessages());
    setQuickReplies(INITIAL_QUICK_REPLIES);
    setStep("idle");
    setLeadData({});
    setInputValue("");
  }

  return (
    <>
      {/* Floating Launcher Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(true)}
            aria-label={`Open ${clientConfig.companyName} Detailing Concierge`}
            className={`fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--brand-accent)] text-[#09090B] shadow-[0_12px_32px_rgba(0,0,0,0.55)] ring-1 ring-white/20 transition-transform duration-150 hover:scale-105 md:bottom-6 md:right-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-accent)] ${
              mobileStickyVisible ? "bottom-20" : "bottom-5"
            }`}
          >
            <MessageSquare className="h-6 w-6" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Concierge Drawer / Bottom Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label={`${clientConfig.companyName} Detailing Concierge`}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 flex h-[82vh] max-h-[640px] flex-col overflow-hidden border border-white/12 bg-[#121215] shadow-[0_24px_64px_rgba(0,0,0,0.75)] md:inset-x-auto md:bottom-6 md:right-6 md:h-[580px] md:w-[400px] md:rounded-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#18181B] px-4 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--brand-accent)]/15 text-[var(--brand-accent)] ring-1 ring-[var(--brand-accent)]/30">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-[family-name:var(--font-display)] text-sm font-semibold text-[#F8FAFC]">
                    Detailing Concierge
                  </h2>
                  <p className="truncate text-xs text-[#A1A1AA]">
                    {clientConfig.companyName} ·{" "}
                    {activeMode === "ai" ? "AI Concierge" : "Instant Service Guide"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset concierge conversation"
                  title="Restart conversation"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-white/5 hover:text-[#F8FAFC]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close concierge"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-white/5 hover:text-[#F8FAFC]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[var(--brand-accent)] font-medium text-[#09090B]"
                        : "border border-white/10 bg-[#18181B] text-[#F8FAFC]"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.bookingHref && (
                    <Link
                      href={msg.bookingHref}
                      onClick={() => setIsOpen(false)}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[var(--brand-accent)] px-3.5 py-2 text-xs font-semibold text-[#09090B] transition-opacity hover:opacity-90"
                    >
                      <span>Continue to Booking Form</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              ))}

              {isSending && (
                <div className="flex items-start">
                  <div className="rounded-lg border border-white/10 bg-[#18181B] px-3.5 py-2.5 text-xs text-[#A1A1AA]">
                    Preparing response…
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {quickReplies.length > 0 && !isSending && (
              <div className="border-t border-white/8 bg-[#121215] px-4 py-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {quickReplies.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => sendMessage(option)}
                      className="rounded-md border border-white/12 bg-[#18181B] px-2.5 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[var(--brand-accent)]/60 hover:text-[var(--brand-accent)]"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(inputValue);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-[#18181B] p-3"
              style={{
                paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
              }}
            >
              <label htmlFor="concierge-input" className="sr-only">
                Ask about detailing services, pricing, or ZIP coverage
              </label>
              <input
                ref={inputRef}
                id="concierge-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  step === "awaiting_zip_check" || step === "lead_zip"
                    ? "Enter your 5-digit Texas ZIP code…"
                    : "Ask about packages, ceramic, or ZIP…"
                }
                className="h-11 flex-1 rounded-md border border-white/12 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[var(--brand-accent)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isSending}
                aria-label="Send message"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[var(--brand-accent)] text-[#09090B] transition-opacity hover:opacity-90 disabled:opacity-40"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

export default ChatbotWidget;
