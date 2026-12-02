import { clientConfig } from "../config/clientConfig";
import { pricingConfig } from "../config/pricingConfig";
import {
  formatCurrency,
  getEmailHref,
  getInstagramHref,
  getPhoneHref,
  getWhatsAppHref,
  hasConfiguredEmail,
  hasConfiguredPhone,
} from "./clientHelpers";
import { calculateEstimate } from "./estimator";

export interface BookingFormValues {
  fullName: string;
  phoneNumber: string;
  email: string;
  vehicleMakeModel: string;
  vehicleTypeId: string;
  serviceId: string;
  addOnIds: string[];
  zipCode: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
}

export interface BookingValidationErrors {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  vehicleMakeModel?: string;
  vehicleTypeId?: string;
  serviceId?: string;
  zipCode?: string;
  preferredDate?: string;
}

export function validateBookingForm(
  values: BookingFormValues
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const phoneDigits = (values.phoneNumber || "").replace(/[^\d]/g, "");
  if (phoneDigits.length < 10) {
    errors.phoneNumber = "Please enter a valid 10-digit phone number.";
  }

  if (
    values.email &&
    values.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.vehicleMakeModel || values.vehicleMakeModel.trim().length < 2) {
    errors.vehicleMakeModel = "Please enter your vehicle year, make, and model.";
  }

  if (!values.vehicleTypeId) {
    errors.vehicleTypeId = "Please select a vehicle category.";
  }

  if (!values.serviceId) {
    errors.serviceId = "Please select a desired service.";
  }

  if (!values.zipCode || !/^\d{5}(?:-\d{4})?$/.test(values.zipCode.trim())) {
    errors.zipCode = "Please enter a valid 5-digit Texas ZIP code.";
  }

  if (!values.preferredDate || !values.preferredDate.trim()) {
    errors.preferredDate = "Please select a preferred date.";
  }

  return errors;
}

export function hasValidationErrors(errors: BookingValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatBookingSummary(
  values: BookingFormValues,
  config = clientConfig,
  pricing = pricingConfig
): string {
  const estimate = calculateEstimate(
    {
      vehicleTypeId: values.vehicleTypeId,
      serviceId: values.serviceId,
      addOnIds: values.addOnIds,
    },
    pricing
  );

  const addOnList =
    estimate.selectedAddOns.length > 0
      ? estimate.selectedAddOns.map((a) => a.label).join(", ")
      : "None";

  const lines = [
    `Detailing Inquiry — ${config.companyName}`,
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phoneNumber.trim()}`,
    values.email.trim() ? `Email: ${values.email.trim()}` : null,
    `Vehicle: ${values.vehicleMakeModel.trim()} (${estimate.vehicleLabel})`,
    `Service: ${estimate.serviceLabel}`,
    `Add-Ons: ${addOnList}`,
    `Estimated Starting Price: ${formatCurrency(estimate.totalPrice, config)} (subject to vehicle inspection)`,
    `ZIP Code: ${values.zipCode.trim()}`,
    `Preferred Date: ${values.preferredDate}${values.preferredTime ? ` · ${values.preferredTime}` : ""}`,
    values.additionalNotes.trim()
      ? `Notes: ${values.additionalNotes.trim()}`
      : null,
  ].filter(Boolean);

  return lines.join("\n");
}

export interface BookingDispatchChannels {
  summaryText: string;
  smsHref: string;
  whatsappHref: string;
  emailHref: string;
  externalBookingHref: string;
  instagramHref: string;
  hasPhone: boolean;
  hasEmail: boolean;
  hasExternalBooking: boolean;
}

export function buildBookingDispatchChannels(
  values: BookingFormValues,
  config = clientConfig,
  pricing = pricingConfig
): BookingDispatchChannels {
  const summaryText = formatBookingSummary(values, config, pricing);
  const subject = `Detailing Quote Request — ${values.vehicleMakeModel.trim()} (${values.zipCode.trim()})`;

  const hasPhone = hasConfiguredPhone(config);
  const hasEmail = hasConfiguredEmail(config);
  const externalBookingHref =
    config.bookingUrl && config.bookingUrl.trim() ? config.bookingUrl.trim() : "";

  return {
    summaryText,
    smsHref: hasPhone ? getPhoneHref("sms", summaryText, config) : "",
    whatsappHref: hasPhone ? getWhatsAppHref(summaryText, config) : "",
    emailHref: hasEmail ? getEmailHref(subject, summaryText, config) : "",
    externalBookingHref,
    instagramHref: getInstagramHref(config),
    hasPhone,
    hasEmail,
    hasExternalBooking: Boolean(externalBookingHref),
  };
}
