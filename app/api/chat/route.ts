import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { clientConfig } from "@/src/config/clientConfig";
import {
  buildConciergeSystemPrompt,
  CapturedLeadData,
  INITIAL_QUICK_REPLIES,
  LeadCaptureStep,
  processRuleBasedMessage,
} from "@/src/utils/chatbotEngine";
import { extractZipCode } from "@/src/utils/zipCoverage";

interface ChatRequestBody {
  message?: string;
  history?: Array<{ role: "user" | "assistant"; text: string }>;
  step?: LeadCaptureStep;
  leadData?: CapturedLeadData;
}

function shouldUseDeterministicFlow(message: string, step: LeadCaptureStep): boolean {
  if (step !== "idle" && step !== "lead_complete") return true;
  const lower = message.toLowerCase();
  if (/^(book my detail|get an instant quote|check mobile service)$/i.test(lower.trim())) {
    return true;
  }
  if (/^\d{5}$/.test(message.trim())) return true;
  if (extractZipCode(message) && /(zip|mobile|area|cover|service)/i.test(lower)) {
    return true;
  }
  if (/\b(book|schedule|reserve|appointment|instant quote)\b/i.test(lower)) {
    return true;
  }
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequestBody;
    const message = (body.message || "").trim();
    const step: LeadCaptureStep = body.step || "idle";
    const leadData: CapturedLeadData = body.leadData || {};
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    // Structured lead-capture and ZIP checks always run deterministically
    if (shouldUseDeterministicFlow(message, step)) {
      const deterministic = processRuleBasedMessage(message, step, leadData);
      return NextResponse.json({
        ...deterministic,
        aiConfigured: Boolean(
          process.env.GEMINI_API_KEY &&
            process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
        ),
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const hasLiveApiKey = Boolean(
      apiKey && apiKey.trim() && apiKey.trim() !== "MY_GEMINI_API_KEY"
    );

    if (!hasLiveApiKey) {
      const fallback = processRuleBasedMessage(message, step, leadData);
      return NextResponse.json({
        ...fallback,
        aiConfigured: false,
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const conversationContext = history
        .map((m) => `${m.role === "user" ? "Customer" : clientConfig.companyName}: ${m.text}`)
        .join("\n");

      const prompt = conversationContext
        ? `Recent conversation:\n${conversationContext}\n\nCustomer: ${message}`
        : `Customer: ${message}`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction: buildConciergeSystemPrompt(),
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const text = (response.text || "").trim();
      if (!text) {
        throw new Error("Empty model response");
      }

      return NextResponse.json({
        reply: text,
        nextStep: "idle" as LeadCaptureStep,
        leadData,
        quickReplies: INITIAL_QUICK_REPLIES.slice(0, 3),
        mode: "ai" as const,
        aiConfigured: true,
      });
    } catch {
      const fallback = processRuleBasedMessage(message, step, leadData);
      return NextResponse.json({
        ...fallback,
        aiConfigured: false,
      });
    }
  } catch {
    return NextResponse.json(
      { error: "Unable to process concierge request." },
      { status: 500 }
    );
  }
}
