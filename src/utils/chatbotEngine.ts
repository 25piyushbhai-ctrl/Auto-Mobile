import { clientConfig } from "../config/clientConfig";
import { pricingConfig } from "../config/pricingConfig";
import {
  formatCurrency,
  formatServiceAreasText,
  getDisplayPhone,
  getInstagramHandle,
  hasConfiguredPhone,
} from "./clientHelpers";
import { calculateEstimate, serializeBookingParams } from "./estimator";
import { checkZipAvailability, extractZipCode } from "./zipCoverage";

export type LeadCaptureStep =
  | "idle"
  | "awaiting_zip_check"
  | "lead_name"
  | "lead_vehicle_model"
  | "lead_vehicle_type"
  | "lead_service"
  | "lead_zip"
  | "lead_phone"
  | "lead_date"
  | "lead_complete";

export interface CapturedLeadData {
  fullName?: string;
  vehicleModel?: string;
  vehicleTypeId?: string;
  serviceId?: string;
  zipCode?: string;
  phone?: string;
  preferredDate?: string;
}

export interface ConciergeResponse {
  reply: string;
  nextStep: LeadCaptureStep;
  leadData: CapturedLeadData;
  quickReplies?: string[];
  bookingHref?: string;
  mode: "rule-based" | "ai";
}

export const INITIAL_QUICK_REPLIES = [
  "View Detailing Packages",
  "Ceramic Coating Questions",
  "Check Mobile Service",
  "Get an Instant Quote",
  "Book My Detail",
];

function matchVehicleType(text: string): string | undefined {
  const lower = text.toLowerCase();
  if (/exotic|sports|porsche|ferrari|lambo|mclaren|corvette|aston|gt3/i.test(lower)) {
    return "exotic";
  }
  if (/suv|truck|pickup|f-?150|tahoe|escalade|raptor|g-?wagon|range rover|crossover/i.test(lower)) {
    return "suv";
  }
  if (/sedan|coupe|tesla|bmw|mercedes|audi|lexus|accord|camry|car/i.test(lower)) {
    return "sedan";
  }
  return undefined;
}

function matchService(text: string): string | undefined {
  const lower = text.toLowerCase();
  if (/ceramic|coating|sio2/i.test(lower)) return "ceramicCoating";
  if (/paint|correction|polish|swirl/i.test(lower)) return "paintCorrection";
  if (/full\s*detail|inside.*out|both|complete/i.test(lower)) return "fullDetail";
  if (/interior|cabin|leather|carpet|inside/i.test(lower)) return "interior";
  if (/exterior|wash|outside|clay/i.test(lower)) return "exterior";
  return undefined;
}

export function buildLeadSummaryReply(
  lead: CapturedLeadData,
  config = clientConfig,
  pricing = pricingConfig
): { text: string; bookingHref: string } {
  const estimate = calculateEstimate(
    {
      vehicleTypeId: lead.vehicleTypeId || "sedan",
      serviceId: lead.serviceId || "fullDetail",
      addOnIds: [],
    },
    pricing
  );

  const bookingHref = serializeBookingParams({
    fullName: lead.fullName,
    vehicleModel: lead.vehicleModel,
    vehicleTypeId: estimate.vehicleTypeId,
    serviceId: estimate.serviceId,
    zipCode: lead.zipCode,
    phone: lead.phone,
    preferredDate: lead.preferredDate,
    estimatedPrice: estimate.totalPrice,
    source: "chatbot",
  });

  const zipNote = lead.zipCode
    ? checkZipAvailability(lead.zipCode, config).status === "available"
      ? `${lead.zipCode} (Mobile coverage confirmed)`
      : `${lead.zipCode} (Pending manual coverage check)`
    : "Not provided";

  const text = [
    `Thank you, ${lead.fullName || "there"}. Here is your prepared detailing inquiry for ${config.companyName}:`,
    `• Vehicle: ${lead.vehicleModel || "Unspecified"} (${estimate.vehicleLabel})`,
    `• Service: ${estimate.serviceLabel}`,
    `• Estimated Starting Price: ${formatCurrency(estimate.totalPrice, config)} (final pricing confirmed after inspection)`,
    `• ZIP Code: ${zipNote}`,
    `• Phone: ${lead.phone || "Not provided"}`,
    `• Preferred Date: ${lead.preferredDate || "Flexible"}`,
    `Click "Continue to Booking Form" below to review and send your request directly to ${config.companyName}.`,
  ].join("\n");

  return { text, bookingHref };
}

/**
 * Deterministic rule-based concierge engine.
 * Handles ZIP availability, multi-step lead capture, packages, ceramic basics,
 * and contact details cleanly even when no live AI API is configured.
 */
export function processRuleBasedMessage(
  userMessage: string,
  currentStep: LeadCaptureStep,
  currentLead: CapturedLeadData,
  config = clientConfig,
  pricing = pricingConfig
): ConciergeResponse {
  const text = (userMessage || "").trim();
  const lower = text.toLowerCase();
  const lead = { ...currentLead };

  // Allow cancelling lead capture at any time
  if (currentStep !== "idle" && /^(cancel|stop|nevermind|reset|start over)$/i.test(lower)) {
    return {
      reply: `No problem — I cleared that request. How else can I help you with ${config.companyName}?`,
      nextStep: "idle",
      leadData: {},
      quickReplies: INITIAL_QUICK_REPLIES,
      mode: "rule-based",
    };
  }

  // 1. Handle ZIP check flow
  if (currentStep === "awaiting_zip_check") {
    const zip = extractZipCode(text) || text;
    const result = checkZipAvailability(zip, config);
    if (result.status === "invalid") {
      return {
        reply: result.message,
        nextStep: "awaiting_zip_check",
        leadData: lead,
        quickReplies: ["75070", "75034", "Book My Detail"],
        mode: "rule-based",
      };
    }
    lead.zipCode = result.normalizedZip;
    return {
      reply: `${result.message}\n\nWould you like to prepare a booking request or view our starting packages?`,
      nextStep: "idle",
      leadData: lead,
      quickReplies: ["Book My Detail", "View Detailing Packages", "Get an Instant Quote"],
      bookingHref: serializeBookingParams({ zipCode: lead.zipCode, source: "chatbot" }),
      mode: "rule-based",
    };
  }

  // 2. Handle structured lead capture steps
  if (currentStep === "lead_name") {
    lead.fullName = text;
    return {
      reply: `Great to meet you, ${text}. What is the year, make, and model of your vehicle? (For example: 2024 Porsche Macan or 2023 Ford F-150)`,
      nextStep: "lead_vehicle_model",
      leadData: lead,
      mode: "rule-based",
    };
  }

  if (currentStep === "lead_vehicle_model") {
    lead.vehicleModel = text;
    return {
      reply: `Got it — ${text}. Which vehicle category best matches it?`,
      nextStep: "lead_vehicle_type",
      leadData: lead,
      quickReplies: ["Sedan / Coupe", "SUV / Truck", "Exotic / Sports Car"],
      mode: "rule-based",
    };
  }

  if (currentStep === "lead_vehicle_type") {
    const matched = matchVehicleType(text);
    if (!matched) {
      return {
        reply: "Please choose one of our three vehicle categories so I can calculate an accurate starting estimate:",
        nextStep: "lead_vehicle_type",
        leadData: lead,
        quickReplies: ["Sedan / Coupe", "SUV / Truck", "Exotic / Sports Car"],
        mode: "rule-based",
      };
    }
    lead.vehicleTypeId = matched;
    return {
      reply: "Which service are you most interested in?",
      nextStep: "lead_service",
      leadData: lead,
      quickReplies: [
        "Full Detail",
        "Interior Detail",
        "Exterior Detail",
        "Paint Correction",
        "Ceramic Coating",
      ],
      mode: "rule-based",
    };
  }

  if (currentStep === "lead_service") {
    const matched = matchService(text);
    if (!matched) {
      return {
        reply: "Please select one of our core services below:",
        nextStep: "lead_service",
        leadData: lead,
        quickReplies: [
          "Full Detail",
          "Interior Detail",
          "Exterior Detail",
          "Paint Correction",
          "Ceramic Coating",
        ],
        mode: "rule-based",
      };
    }
    lead.serviceId = matched;
    if (lead.zipCode) {
      return {
        reply: `We already have ZIP ${lead.zipCode} noted. What is the best phone number to reach you for confirmation?`,
        nextStep: "lead_phone",
        leadData: lead,
        mode: "rule-based",
      };
    }
    return {
      reply: "What 5-digit Texas ZIP code is the vehicle located in?",
      nextStep: "lead_zip",
      leadData: lead,
      mode: "rule-based",
    };
  }

  if (currentStep === "lead_zip") {
    const zip = extractZipCode(text) || text;
    const result = checkZipAvailability(zip, config);
    if (result.status === "invalid") {
      return {
        reply: result.message,
        nextStep: "lead_zip",
        leadData: lead,
        mode: "rule-based",
      };
    }
    lead.zipCode = result.normalizedZip;
    return {
      reply: `${result.message}\n\nWhat is the best phone number to reach you?`,
      nextStep: "lead_phone",
      leadData: lead,
      mode: "rule-based",
    };
  }

  if (currentStep === "lead_phone") {
    const digits = text.replace(/[^\d]/g, "");
    if (digits.length < 10) {
      return {
        reply: "Please enter a 10-digit phone number (for example: 469-555-0194).",
        nextStep: "lead_phone",
        leadData: lead,
        mode: "rule-based",
      };
    }
    lead.phone = text;
    return {
      reply: "Finally, what preferred date or day works best for your detail? (e.g., This Saturday or 2026-12-10)",
      nextStep: "lead_date",
      leadData: lead,
      quickReplies: ["This Weekend", "Next Available Weekday", "Flexible"],
      mode: "rule-based",
    };
  }

  if (currentStep === "lead_date") {
    lead.preferredDate = text;
    const summary = buildLeadSummaryReply(lead, config, pricing);
    return {
      reply: summary.text,
      nextStep: "lead_complete",
      leadData: lead,
      bookingHref: summary.bookingHref,
      quickReplies: ["View Detailing Packages", "Check Another ZIP"],
      mode: "rule-based",
    };
  }

  // 3. Intent matching from idle / lead_complete
  // Check if user pasted a 5-digit ZIP directly
  const directZip = extractZipCode(text);
  if (directZip && (lower.includes("zip") || lower.includes("mobile") || lower.includes("area") || lower.includes("service") || /^\d{5}$/.test(text))) {
    const result = checkZipAvailability(directZip, config);
    lead.zipCode = result.normalizedZip;
    return {
      reply: `${result.message}\n\nWould you like to start a booking request for ZIP ${result.normalizedZip}?`,
      nextStep: "idle",
      leadData: lead,
      quickReplies: ["Book My Detail", "View Detailing Packages"],
      bookingHref: serializeBookingParams({ zipCode: lead.zipCode, source: "chatbot" }),
      mode: "rule-based",
    };
  }

  if (/book|schedule|appointment|reserve|quote me|instant quote|get an instant quote/i.test(lower)) {
    return {
      reply: `I can prepare your booking inquiry for ${config.companyName} in under a minute and carry everything straight into the booking form.\n\nFirst, what is your full name?`,
      nextStep: "lead_name",
      leadData: lead,
      mode: "rule-based",
    };
  }

  if (/mobile|come to|driveway|office|zip|coverage|where|area|location/i.test(lower)) {
    if (!config.mobileServiceAvailable) {
      return {
        reply: `${config.companyName} operates in ${config.city} (${formatServiceAreasText(config)}). Share your 5-digit ZIP code or submit an inquiry on our booking page to confirm appointment availability.`,
        nextStep: "awaiting_zip_check",
        leadData: lead,
        quickReplies: ["Book My Detail", "View Detailing Packages"],
        mode: "rule-based",
      };
    }
    return {
      reply: `We provide mobile detailing across ${formatServiceAreasText(config)}. Enter your 5-digit Texas ZIP code and I will check mobile service availability right away.`,
      nextStep: "awaiting_zip_check",
      leadData: lead,
      mode: "rule-based",
    };
  }

  if (/ceramic|coating|wax|hydrophobic|bead/i.test(lower)) {
    const ceramicPrice = formatCurrency(
      pricing.services.find((s) => s.id === "ceramicCoating")?.basePrice ?? 699,
      config
    );
    return {
      reply: `Our Ceramic Coating package starts at ${ceramicPrice} (demo starting price, Sedan/Coupe baseline) and includes full decontamination plus a single-stage gloss prep before SiO2 application.\n\nCeramic protection enhances optical gloss, delivers tight hydrophobic water beading, and makes routine hand washes easier while helping shield clear coat from UV and road film. (Note: ceramic coatings are not scratch-proof or rock-chip proof.)\n\nWould you like to calculate a quote for your specific vehicle?`,
      nextStep: "idle",
      leadData: lead,
      quickReplies: ["Book My Detail", "Check Mobile Service", "View Detailing Packages"],
      bookingHref: serializeBookingParams({ serviceId: "ceramicCoating", source: "chatbot" }),
      mode: "rule-based",
    };
  }

  if (/package|service|price|pricing|cost|much|rate|interior|exterior|correction|polish/i.test(lower)) {
    const list = pricing.services
      .map((s) => `• ${s.label}: from ${formatCurrency(s.basePrice, config)} (${s.estimatedHours})`)
      .join("\n");
    return {
      reply: `Here are our sample starting rates for Sedan / Coupe (SUV / Truck 1.25×, Exotic / Sports 1.50×):\n${list}\n\n${pricing.disclaimer}\n\nWant me to put together an estimate and booking summary for your vehicle?`,
      nextStep: "idle",
      leadData: lead,
      quickReplies: ["Book My Detail", "Ceramic Coating Questions", "Check Mobile Service"],
      mode: "rule-based",
    };
  }

  if (/phone|call|text|contact|instagram|dm|email/i.test(lower)) {
    const parts: string[] = [`You can reach ${config.companyName} in ${config.city} via:`];
    if (hasConfiguredPhone(config)) {
      parts.push(`• Call / Text: ${getDisplayPhone(config)}`);
    }
    const ig = getInstagramHandle(config);
    if (ig) {
      parts.push(`• Instagram: ${ig}`);
    }
    if (config.email) {
      parts.push(`• Email: ${config.email}`);
    }
    parts.push("Or start a quick booking inquiry right here and I will pre-fill your details.");
    return {
      reply: parts.join("\n"),
      nextStep: "idle",
      leadData: lead,
      quickReplies: ["Book My Detail", "Check Mobile Service"],
      mode: "rule-based",
    };
  }

  return {
    reply: `I can help with ${config.companyName} detailing packages, starting estimates, ceramic coating questions, mobile service ZIP checks across ${formatServiceAreasText(config)}, or preparing a booking request. Choose a quick option below or type your question.`,
    nextStep: "idle",
    leadData: lead,
    quickReplies: INITIAL_QUICK_REPLIES,
    mode: "rule-based",
  };
}

export function buildConciergeSystemPrompt(
  config = clientConfig,
  pricing = pricingConfig
): string {
  const servicesList = pricing.services
    .map(
      (s) =>
        `- ${s.label}: Demo starting price ${formatCurrency(s.basePrice, config)} (${s.estimatedHours}) — ${s.summary}`
    )
    .join("\n");

  const addOnsList = pricing.addOns
    .map((a) => `- ${a.label}: +${formatCurrency(a.price, config)}`)
    .join("\n");

  const zips =
    Array.isArray(config.zipCodesServed) && config.zipCodesServed.length > 0
      ? config.zipCodesServed.join(", ")
      : "NOT CONFIGURED (must instruct visitor to submit ZIP for manual confirmation; never claim coverage)";

  return `You are the 24/7 Luxury Automotive Detailing Concierge for ${config.companyName}, operating in ${config.city} and serving ${formatServiceAreasText(config)}.

BUSINESS FACTS (STRICT — NEVER INVENT FACTS OUTSIDE THIS LIST):
- Company Name: ${config.companyName}
- Primary City: ${config.city}
- Service Areas: ${formatServiceAreasText(config)}
- Mobile Service Available: ${config.mobileServiceAvailable ? "Yes" : "No"}
- Spot-Free Deionized Water: ${config.deionizedWaterAvailable ? "Yes" : "Not listed (do not claim)"}
- Licensed & Insured Claim: ${config.licensedAndInsured ? "Licensed & Insured in Texas" : "Not configured (do not claim)"}
- Years in Business: ${config.yearsInBusiness > 0 ? `${config.yearsInBusiness} years` : "Not configured (never mention or guess years in business)"}
- Phone: ${hasConfiguredPhone(config) ? getDisplayPhone(config) : "Not configured"}
- Instagram: ${getInstagramHandle(config) || "Not configured"}
- Configured Service ZIP Codes: ${zips}

DEMO PRICING STRUCTURE (ALWAYS note these are estimated starting prices subject to vehicle condition & inspection):
Vehicle Multipliers: Sedan/Coupe 1.00x, SUV/Truck 1.25x, Exotic/Sports Car 1.50x.
Services:
${servicesList}
Add-Ons:
${addOnsList}

STRICT RULES:
1. Keep responses concise (2–4 crisp sentences or short bullet points), refined, and helpful like a luxury automotive studio concierge.
2. Never claim ceramic coating is scratch-proof, rock-chip proof, or permanent.
3. Never invent warranties, exact coating lifespan years, reviews, awards, or unconfigured business hours.
4. When a user asks about mobile service availability, ask for their 5-digit ZIP code and compare strictly against Configured Service ZIP Codes above. If not configured, ask them to submit for manual confirmation.
5. Encourage qualified visitors to click "Book My Detail" or use the online booking page.`;
}
