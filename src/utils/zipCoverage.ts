import { clientConfig } from "../config/clientConfig";
import { formatServiceAreasText } from "./clientHelpers";

export type ZipAvailabilityStatus =
  | "available"
  | "outside_area"
  | "manual_confirmation"
  | "invalid";

export interface ZipCheckResult {
  status: ZipAvailabilityStatus;
  normalizedZip: string;
  message: string;
  canProceedToBook: boolean;
}

export function extractZipCode(input: string): string | null {
  const match = (input || "").match(/\b(\d{5})\b/);
  return match ? match[1] : null;
}

export function checkZipAvailability(
  rawInput: string,
  config = clientConfig
): ZipCheckResult {
  const cleaned = (rawInput || "").trim();
  const zipMatch = cleaned.match(/^(\d{5})(?:-\d{4})?$/);

  if (!zipMatch) {
    return {
      status: "invalid",
      normalizedZip: cleaned,
      message: "Please enter a valid 5-digit Texas ZIP code (for example, 75070).",
      canProceedToBook: false,
    };
  }

  const zip = zipMatch[1];

  if (!config.mobileServiceAvailable) {
    return {
      status: "manual_confirmation",
      normalizedZip: zip,
      message: `Please submit your inquiry for ZIP ${zip} so ${config.companyName} can confirm current studio or appointment availability.`,
      canProceedToBook: true,
    };
  }

  const configuredZips = Array.isArray(config.zipCodesServed)
    ? config.zipCodesServed.map((z) => String(z).trim()).filter(Boolean)
    : [];

  if (configuredZips.length === 0) {
    return {
      status: "manual_confirmation",
      normalizedZip: zip,
      message: `ZIP code coverage for ${zip} requires quick manual confirmation from ${config.companyName}. Submit your booking inquiry and we will confirm mobile routing directly.`,
      canProceedToBook: true,
    };
  }

  if (configuredZips.includes(zip)) {
    return {
      status: "available",
      normalizedZip: zip,
      message: `Mobile detailing is available in ZIP ${zip}. ${config.companyName} serves ${formatServiceAreasText(config)} directly at your home or office.`,
      canProceedToBook: true,
    };
  }

  return {
    status: "outside_area",
    normalizedZip: zip,
    message: `ZIP ${zip} is outside our standard listed mobile zones (${formatServiceAreasText(config)}). Submit a request anyway — extended mobile visits may still be available for multi-service or ceramic coating appointments.`,
    canProceedToBook: true,
  };
}
