"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import { pricingConfig } from "@/src/config/pricingConfig";
import {
  formatCurrency,
  formatServiceAreasText,
  getDisplayPhone,
  getEmailHref,
  getInstagramHandle,
  getInstagramHref,
  getPhoneHref,
  hasConfiguredEmail,
  hasConfiguredPhone,
} from "@/src/utils/clientHelpers";
import { calculateEstimate, parseBookingParams } from "@/src/utils/estimator";
import { checkZipAvailability } from "@/src/utils/zipCoverage";
import {
  BookingDispatchChannels,
  BookingFormValues,
  BookingValidationErrors,
  buildBookingDispatchChannels,
  hasValidationErrors,
  validateBookingForm,
} from "@/src/utils/booking";

const PREFERRED_TIMES = [
  "Morning (8:00 AM – 11:00 AM)",
  "Midday (11:00 AM – 2:00 PM)",
  "Afternoon (2:00 PM – 5:00 PM)",
  "Flexible / First Available",
];

export function BookingForm() {
  const searchParams = useSearchParams();
  const queryKey = searchParams.toString();
  const prefill = useMemo(
    () => parseBookingParams(searchParams, pricingConfig),
    [searchParams]
  );

  return <BookingFormContent key={queryKey} prefill={prefill} />;
}

function BookingFormContent({
  prefill,
}: {
  prefill: ReturnType<typeof parseBookingParams>;
}) {
  const [values, setValues] = useState<BookingFormValues>({
    fullName: prefill.fullName || "",
    phoneNumber: prefill.phone || "",
    email: "",
    vehicleMakeModel: prefill.vehicleModel || "",
    vehicleTypeId: prefill.vehicleTypeId || "sedan",
    serviceId: prefill.serviceId || "fullDetail",
    addOnIds: prefill.addOnIds || [],
    zipCode: prefill.zipCode || "",
    preferredDate:
      prefill.preferredDate && /^\d{4}-\d{2}-\d{2}$/.test(prefill.preferredDate)
        ? prefill.preferredDate
        : "",
    preferredTime: PREFERRED_TIMES[0],
    additionalNotes:
      prefill.preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(prefill.preferredDate)
        ? `Preferred timing from concierge: ${prefill.preferredDate}`
        : "",
  });

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [dispatch, setDispatch] = useState<BookingDispatchChannels | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const estimate = useMemo(
    () =>
      calculateEstimate({
        vehicleTypeId: values.vehicleTypeId,
        serviceId: values.serviceId,
        addOnIds: values.addOnIds,
      }),
    [values.vehicleTypeId, values.serviceId, values.addOnIds]
  );

  const zipStatus = useMemo(() => {
    const trimmed = values.zipCode.trim();
    if (trimmed.length < 5) return null;
    return checkZipAvailability(trimmed);
  }, [values.zipCode]);

  function updateField<K extends keyof BookingFormValues>(
    field: K,
    nextValue: BookingFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field in errors) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field as keyof BookingValidationErrors];
        return copy;
      });
    }
    if (dispatch) {
      setDispatch(null);
    }
  }

  function toggleAddOn(id: string) {
    setValues((prev) => ({
      ...prev,
      addOnIds: prev.addOnIds.includes(id)
        ? prev.addOnIds.filter((item) => item !== id)
        : [...prev.addOnIds, id],
    }));
    if (dispatch) setDispatch(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validateBookingForm(values);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      setDispatch(null);
      return;
    }

    const channels = buildBookingDispatchChannels(values);
    setDispatch(channels);
    setCopiedSummary(false);
  }

  async function handleCopySummary() {
    if (!dispatch) return;
    try {
      await navigator.clipboard.writeText(dispatch.summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 3000);
    } catch {
      setCopiedSummary(false);
    }
  }

  const hasPhone = hasConfiguredPhone();
  const displayPhone = getDisplayPhone();
  const telHref = getPhoneHref("tel");
  const smsDirectHref = getPhoneHref(
    "sms",
    `Hi ${clientConfig.companyName}, I have a question about booking a detail.`
  );
  const hasEmail = hasConfiguredEmail();
  const emailDirectHref = getEmailHref(`Detailing Inquiry — ${clientConfig.companyName}`);
  const instagramHref = getInstagramHref();
  const instagramHandle = getInstagramHandle();

  const arrivedWithPrefill = Boolean(
    prefill.source || prefill.serviceId || prefill.vehicleTypeId || prefill.estimatedPrice
  );

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left 7 Columns: Validated Inquiry Form + Real Dispatch Handoff */}
      <div className="space-y-6 lg:col-span-7">
        {arrivedWithPrefill && (
          <div className="flex items-start gap-3 rounded-lg border border-[var(--brand-accent)]/35 bg-[#18181B] px-4 py-3.5 text-sm text-[#F8FAFC]">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium">
                {prefill.source === "chatbot"
                  ? "Concierge details carried over"
                  : "Estimator selections carried over"}
              </p>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">
                {estimate.vehicleLabel} · {estimate.serviceLabel}
                {estimate.selectedAddOns.length > 0
                  ? ` + ${estimate.selectedAddOns.length} add-on${
                      estimate.selectedAddOns.length > 1 ? "s" : ""
                    }`
                  : ""}{" "}
                · Estimated starting price {formatCurrency(estimate.totalPrice)}
              </p>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-xl border border-white/12 bg-[#18181B] p-6 sm:p-8"
        >
          <div className="border-b border-white/10 pb-5">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
              Request Your Appointment &amp; Quote
            </h2>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">
              Complete your vehicle and preferred schedule below to generate a ready-to-send inquiry for {clientConfig.companyName}.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div>
              <label
                htmlFor="booking-full-name"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Full Name <span className="text-[var(--brand-accent)]">*</span>
              </label>
              <input
                id="booking-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "err-full-name" : undefined}
                placeholder="Jordan Vance"
                className="h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[var(--brand-accent)] focus:outline-none"
              />
              {errors.fullName && (
                <p id="err-full-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="booking-phone"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Phone Number <span className="text-[var(--brand-accent)]">*</span>
              </label>
              <input
                id="booking-phone"
                name="phoneNumber"
                type="tel"
                autoComplete="tel"
                value={values.phoneNumber}
                onChange={(e) => updateField("phoneNumber", e.target.value)}
                aria-invalid={Boolean(errors.phoneNumber)}
                aria-describedby={errors.phoneNumber ? "err-phone" : undefined}
                placeholder="(469) 555-0194"
                className="h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[var(--brand-accent)] focus:outline-none"
              />
              {errors.phoneNumber && (
                <p id="err-phone" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phoneNumber}</span>
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="booking-email"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Email Address <span className="text-[#71717A]">(Optional)</span>
              </label>
              <input
                id="booking-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => updateField("email", e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "err-email" : undefined}
                placeholder="you@example.com"
                className="h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[var(--brand-accent)] focus:outline-none"
              />
              {errors.email && (
                <p id="err-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Vehicle Make & Model */}
            <div>
              <label
                htmlFor="booking-vehicle-model"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Vehicle Year, Make &amp; Model{" "}
                <span className="text-[var(--brand-accent)]">*</span>
              </label>
              <input
                id="booking-vehicle-model"
                name="vehicleMakeModel"
                type="text"
                value={values.vehicleMakeModel}
                onChange={(e) => updateField("vehicleMakeModel", e.target.value)}
                aria-invalid={Boolean(errors.vehicleMakeModel)}
                aria-describedby={
                  errors.vehicleMakeModel ? "err-vehicle-model" : undefined
                }
                placeholder="2024 Porsche Macan GTS"
                className="h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[var(--brand-accent)] focus:outline-none"
              />
              {errors.vehicleMakeModel && (
                <p
                  id="err-vehicle-model"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.vehicleMakeModel}</span>
                </p>
              )}
            </div>

            {/* Vehicle Type */}
            <div>
              <label
                htmlFor="booking-vehicle-type"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Vehicle Category <span className="text-[var(--brand-accent)]">*</span>
              </label>
              <select
                id="booking-vehicle-type"
                name="vehicleTypeId"
                value={values.vehicleTypeId}
                onChange={(e) => updateField("vehicleTypeId", e.target.value)}
                className="h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] focus:border-[var(--brand-accent)] focus:outline-none"
              >
                {pricingConfig.vehicleTypes.map((vt) => (
                  <option key={vt.id} value={vt.id}>
                    {vt.label} ({vt.multiplier.toFixed(2)}×)
                  </option>
                ))}
              </select>
            </div>

            {/* Desired Service */}
            <div>
              <label
                htmlFor="booking-service"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Desired Service <span className="text-[var(--brand-accent)]">*</span>
              </label>
              <select
                id="booking-service"
                name="serviceId"
                value={values.serviceId}
                onChange={(e) => updateField("serviceId", e.target.value)}
                className="h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] focus:border-[var(--brand-accent)] focus:outline-none"
              >
                {pricingConfig.services.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.label} (from {formatCurrency(svc.basePrice)})
                  </option>
                ))}
              </select>
            </div>

            {/* ZIP Code */}
            <div>
              <label
                htmlFor="booking-zip"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Service ZIP Code <span className="text-[var(--brand-accent)]">*</span>
              </label>
              <input
                id="booking-zip"
                name="zipCode"
                type="text"
                inputMode="numeric"
                maxLength={10}
                value={values.zipCode}
                onChange={(e) => updateField("zipCode", e.target.value)}
                aria-invalid={Boolean(errors.zipCode)}
                aria-describedby={errors.zipCode ? "err-zip" : undefined}
                placeholder="75070"
                className="h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[var(--brand-accent)] focus:outline-none"
              />
              {errors.zipCode ? (
                <p id="err-zip" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.zipCode}</span>
                </p>
              ) : (
                zipStatus && (
                  <p
                    className={`mt-1.5 text-xs ${
                      zipStatus.status === "available"
                        ? "text-emerald-400"
                        : "text-[#A1A1AA]"
                    }`}
                  >
                    {zipStatus.status === "available"
                      ? `Mobile service available in ${zipStatus.normalizedZip}.`
                      : zipStatus.message}
                  </p>
                )
              )}
            </div>

            {/* Preferred Date */}
            <div>
              <label
                htmlFor="booking-date"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Preferred Date <span className="text-[var(--brand-accent)]">*</span>
              </label>
              <input
                id="booking-date"
                name="preferredDate"
                type="date"
                value={values.preferredDate}
                onChange={(e) => updateField("preferredDate", e.target.value)}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={errors.preferredDate ? "err-date" : undefined}
                className="h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] focus:border-[var(--brand-accent)] focus:outline-none"
              />
              {errors.preferredDate && (
                <p id="err-date" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.preferredDate}</span>
                </p>
              )}
            </div>

            {/* Preferred Time */}
            <div className="sm:col-span-2">
              <label
                htmlFor="booking-time"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Preferred Arrival Window
              </label>
              <select
                id="booking-time"
                name="preferredTime"
                value={values.preferredTime}
                onChange={(e) => updateField("preferredTime", e.target.value)}
                className="h-11 w-full rounded-md border border-white/15 bg-[#09090B] px-3.5 text-sm text-[#F8FAFC] focus:border-[var(--brand-accent)] focus:outline-none"
              >
                {PREFERRED_TIMES.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {/* Optional Add-Ons Checkboxes */}
            <div className="sm:col-span-2">
              <span className="mb-2 block text-xs font-medium text-[#F8FAFC]">
                Optional Add-Ons
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {pricingConfig.addOns.map((addOn) => {
                  const checked = values.addOnIds.includes(addOn.id);
                  return (
                    <button
                      key={addOn.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleAddOn(addOn.id)}
                      className={`flex min-h-[44px] items-center justify-between gap-2 rounded-md border px-3.5 py-2 text-left text-xs transition-colors ${
                        checked
                          ? "border-[var(--brand-accent)] bg-[#09090B] text-[#F8FAFC]"
                          : "border-white/10 bg-[#09090B]/60 text-[#A1A1AA] hover:border-white/25 hover:text-[#F8FAFC]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-[#09090B]"
                              : "border-white/25"
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <span>{addOn.label}</span>
                      </span>
                      <span className="font-[family-name:var(--font-mono)] tabular-nums text-[var(--brand-accent)]">
                        +{formatCurrency(addOn.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Additional Notes */}
            <div className="sm:col-span-2">
              <label
                htmlFor="booking-notes"
                className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
              >
                Additional Notes{" "}
                <span className="text-[#71717A]">
                  (Paint concerns, pet hair, garage access, gate code notes)
                </span>
              </label>
              <textarea
                id="booking-notes"
                name="additionalNotes"
                rows={3}
                value={values.additionalNotes}
                onChange={(e) => updateField("additionalNotes", e.target.value)}
                placeholder="Tell us about paint condition, shaded driveway access, or specific focus areas..."
                className="w-full rounded-md border border-white/15 bg-[#09090B] p-3.5 text-sm text-[#F8FAFC] placeholder:text-[#71717A] focus:border-[var(--brand-accent)] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[#71717A]">
              Appointments are confirmed directly by {clientConfig.companyName} after reviewing vehicle details and service-area availability.
            </p>
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Prepare Inquiry to Send</span>
            </button>
          </div>
        </form>

        {/* Honest Inquiry Summary & Direct Dispatch Panel (Replaces fake confirmation) */}
        {dispatch && (
          <section
            aria-live="polite"
            data-testid="booking-dispatch-panel"
            className="rounded-xl border border-[var(--brand-accent)]/45 bg-[#18181B] p-6 sm:p-8"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                  Inquiry Ready to Dispatch
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  Your appointment is not confirmed yet — choose your preferred channel below to send your pre-filled detailing request directly to {clientConfig.companyName}.
                </p>
              </div>
            </div>

            <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-[#09090B] p-4 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[#E4E4E7]">
              {dispatch.summaryText}
            </pre>

            <div className="mt-5 flex flex-wrap gap-3">
              {dispatch.hasPhone && dispatch.smsHref && (
                <a
                  href={dispatch.smsHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--brand-accent)] px-4 py-2.5 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90 whitespace-nowrap"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Text (SMS)</span>
                </a>
              )}

              {dispatch.hasPhone && dispatch.whatsappHref && (
                <a
                  href={dispatch.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-[#202024] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/30 whitespace-nowrap"
                >
                  <ExternalLink className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
              )}

              {dispatch.hasEmail && dispatch.emailHref && (
                <a
                  href={dispatch.emailHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-[#202024] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/30 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
              )}

              {dispatch.hasExternalBooking && dispatch.externalBookingHref && (
                <a
                  href={dispatch.externalBookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--brand-accent)]/50 bg-[#09090B] px-4 py-2.5 text-sm font-semibold text-[var(--brand-accent)] whitespace-nowrap"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Live Booking Calendar</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-[#09090B] px-4 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#F8FAFC] whitespace-nowrap"
              >
                {copiedSummary ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">Summary Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>
            </div>
          </section>
        )}
      </div>

      {/* Right 5 Columns: Live Booking Summary, Direct Contact Options, & Mobile Coverage Note */}
      <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
        {/* Live Quote Summary Card */}
        <div className="rounded-xl border border-white/12 bg-[#18181B] p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#A1A1AA]">
              BOOKING SUMMARY
            </h2>
            {(clientConfig.demoMode || pricingConfig.isDemoPricing) && (
              <span className="text-xs text-[#71717A]">Demo Estimate</span>
            )}
          </div>

          <div className="mt-5 flex items-baseline justify-between gap-4">
            <span className="text-sm text-[#A1A1AA]">Estimated Starting Price</span>
            <span
              data-testid="booking-summary-price"
              className="font-[family-name:var(--font-mono)] text-3xl font-semibold tabular-nums text-[var(--brand-accent)]"
            >
              {formatCurrency(estimate.totalPrice)}
            </span>
          </div>

          <dl className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#A1A1AA]">Vehicle Class</dt>
              <dd className="font-medium text-[#F8FAFC]">{estimate.vehicleLabel}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#A1A1AA]">Selected Package</dt>
              <dd className="font-medium text-[#F8FAFC]">{estimate.serviceLabel}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#A1A1AA]">Estimated Duration</dt>
              <dd className="text-[#F8FAFC]">{estimate.estimatedHours}</dd>
            </div>
            {estimate.selectedAddOns.length > 0 && (
              <div className="space-y-1.5 border-t border-white/10 pt-3">
                <dt className="text-xs text-[#71717A]">Selected Add-Ons</dt>
                {estimate.selectedAddOns.map((a) => (
                  <div key={a.id} className="flex justify-between text-xs">
                    <span className="text-[#A1A1AA]">{a.label}</span>
                    <span className="font-[family-name:var(--font-mono)] tabular-nums text-[#F8FAFC]">
                      +{formatCurrency(a.price)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </dl>

          <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#71717A]">
            {pricingConfig.disclaimer}
          </p>
        </div>

        {/* Direct Contact Channels */}
        <div className="rounded-xl border border-white/10 bg-[#18181B] p-6">
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
            Direct Contact Options
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
            Prefer to talk or send photos of your vehicle directly? Reach {clientConfig.companyName} below.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {hasPhone && telHref && (
              <a
                href={telHref}
                className="flex min-h-[48px] items-center gap-3 rounded-md border border-white/12 bg-[#121215] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[var(--brand-accent)]/50"
              >
                <Phone className="h-4 w-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                <span className="truncate">Call {displayPhone}</span>
              </a>
            )}

            {hasPhone && smsDirectHref && (
              <a
                href={smsDirectHref}
                className="flex min-h-[48px] items-center gap-3 rounded-md border border-white/12 bg-[#121215] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[var(--brand-accent)]/50"
              >
                <MessageSquare className="h-4 w-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                <span>Text Now</span>
              </a>
            )}

            {instagramHref && (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center gap-3 rounded-md border border-white/12 bg-[#121215] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[var(--brand-accent)]/50"
              >
                <Instagram className="h-4 w-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                <span className="truncate">DM {instagramHandle || "Instagram"}</span>
              </a>
            )}

            {hasEmail && emailDirectHref && (
              <a
                href={emailDirectHref}
                className="flex min-h-[48px] items-center gap-3 rounded-md border border-white/12 bg-[#121215] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[var(--brand-accent)]/50"
              >
                <Mail className="h-4 w-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                <span className="truncate">Email Us</span>
              </a>
            )}
          </div>
        </div>

        {/* Mobile Service Area Info */}
        <div className="rounded-xl border border-white/10 bg-[#121215] p-6">
          <div className="flex items-start gap-3">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#F8FAFC]">
                Mobile Service Availability
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                {clientConfig.mobileServiceAvailable
                  ? `Mobile appointments are available across ${formatServiceAreasText()}, subject to safe residential driveway or office parking access and configured ZIP code coverage.`
                  : `Service availability across ${clientConfig.city} is confirmed directly after inquiry submission.`}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default BookingForm;
