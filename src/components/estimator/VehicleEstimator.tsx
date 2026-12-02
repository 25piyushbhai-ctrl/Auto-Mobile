"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Car,
  Check,
  Gauge,
  RotateCcw,
  Truck,
} from "lucide-react";
import { clientConfig } from "@/src/config/clientConfig";
import { pricingConfig } from "@/src/config/pricingConfig";
import { formatCurrency } from "@/src/utils/clientHelpers";
import {
  calculateEstimate,
  DEFAULT_ESTIMATOR_SELECTION,
  serializeBookingParams,
} from "@/src/utils/estimator";
import { SectionHeading } from "@/src/components/shared/SectionHeading";

interface VehicleEstimatorProps {
  compactHeading?: boolean;
}

function VehicleIcon({ type }: { type: string }) {
  if (type === "truck") {
    return <Truck className="h-5 w-5" aria-hidden="true" />;
  }
  if (type === "gauge") {
    return <Gauge className="h-5 w-5" aria-hidden="true" />;
  }
  return <Car className="h-5 w-5" aria-hidden="true" />;
}

export function VehicleEstimator({ compactHeading = false }: VehicleEstimatorProps) {
  const router = useRouter();
  const [vehicleTypeId, setVehicleTypeId] = useState<string>(
    DEFAULT_ESTIMATOR_SELECTION.vehicleTypeId
  );
  const [serviceId, setServiceId] = useState<string>(
    DEFAULT_ESTIMATOR_SELECTION.serviceId
  );
  const [addOnIds, setAddOnIds] = useState<string[]>(
    DEFAULT_ESTIMATOR_SELECTION.addOnIds
  );

  const breakdown = useMemo(
    () =>
      calculateEstimate({
        vehicleTypeId,
        serviceId,
        addOnIds,
      }),
    [vehicleTypeId, serviceId, addOnIds]
  );

  function toggleAddOn(id: string) {
    setAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleReset() {
    setVehicleTypeId(DEFAULT_ESTIMATOR_SELECTION.vehicleTypeId);
    setServiceId(DEFAULT_ESTIMATOR_SELECTION.serviceId);
    setAddOnIds([]);
  }

  function handleContinueToBooking() {
    const href = serializeBookingParams({
      vehicleTypeId: breakdown.vehicleTypeId,
      serviceId: breakdown.serviceId,
      addOnIds: breakdown.selectedAddOns.map((a) => a.id),
      estimatedPrice: breakdown.totalPrice,
      source: "estimator",
    });
    router.push(href);
  }

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="border-t border-white/10 bg-[#09090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div id="estimator-heading">
            <SectionHeading
              eyebrow="INSTANT PACKAGE ESTIMATOR"
              title={
                compactHeading
                  ? "Build Your Tailored Estimate"
                  : "Calculate Your Starting Detailing Price in Seconds"
              }
              description="Select your vehicle category, detailing package, and optional refinements for a transparent starting estimate — no form required first."
            />
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-md border border-white/12 bg-[#18181B] px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F8FAFC] md:self-auto whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Selections</span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 8 Columns: Interactive Steps */}
          <div className="space-y-10 lg:col-span-8">
            {/* Step 1: Vehicle Category */}
            <div>
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                  01. Select Vehicle Category
                </h3>
                <span className="text-xs text-[#71717A]">
                  Size &amp; surface area calibration
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {pricingConfig.vehicleTypes.map((vehicle) => {
                  const selected = vehicle.id === vehicleTypeId;
                  return (
                    <button
                      key={vehicle.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setVehicleTypeId(vehicle.id)}
                      className={`group flex min-h-[112px] flex-col justify-between rounded-lg border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)] ${
                        selected
                          ? "border-[var(--brand-accent)] bg-[#18181B] ring-1 ring-[var(--brand-accent)]/40"
                          : "border-white/10 bg-[#141417] hover:border-white/25 hover:bg-[#18181B]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-md ${
                            selected
                              ? "bg-[var(--brand-accent)] text-[#09090B]"
                              : "bg-[#202024] text-[#A1A1AA] group-hover:text-[#F8FAFC]"
                          }`}
                        >
                          <VehicleIcon type={vehicle.icon} />
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[#A1A1AA]">
                          {vehicle.multiplier.toFixed(2)}×
                        </span>
                      </div>

                      <div className="mt-4">
                        <p className="text-sm font-semibold text-[#F8FAFC]">
                          {vehicle.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                          {vehicle.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Service Package */}
            <div>
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                  02. Choose Detailing Service
                </h3>
                <span className="text-xs text-[#71717A]">
                  Adjusted automatically for {breakdown.vehicleLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {pricingConfig.services.map((service, idx) => {
                  const selected = service.id === serviceId;
                  const adjusted = Math.round(
                    service.basePrice * breakdown.multiplier
                  );
                  const isSpanFull =
                    pricingConfig.services.length % 2 === 1 &&
                    idx === pricingConfig.services.length - 1;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setServiceId(service.id)}
                      className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)] ${
                        isSpanFull ? "sm:col-span-2" : ""
                      } ${
                        selected
                          ? "border-[var(--brand-accent)] bg-[#18181B] ring-1 ring-[var(--brand-accent)]/40"
                          : "border-white/10 bg-[#141417] hover:border-white/25 hover:bg-[#18181B]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-[#F8FAFC]">
                            {service.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#71717A]">
                            Est. {service.estimatedHours}
                          </p>
                        </div>
                        <span
                          className={`font-[family-name:var(--font-mono)] text-base font-medium tabular-nums ${
                            selected
                              ? "text-[var(--brand-accent)]"
                              : "text-[#F8FAFC]"
                          }`}
                        >
                          {formatCurrency(adjusted)}
                        </span>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
                        {service.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional Add-Ons */}
            <div>
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                  03. Optional Refinements
                </h3>
                <span className="text-xs text-[#71717A]">
                  Select any combination
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {pricingConfig.addOns.map((addOn) => {
                  const selected = addOnIds.includes(addOn.id);
                  return (
                    <button
                      key={addOn.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleAddOn(addOn.id)}
                      className={`flex items-start justify-between gap-3 rounded-lg border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)] ${
                        selected
                          ? "border-[var(--brand-accent)] bg-[#18181B]"
                          : "border-white/10 bg-[#141417] hover:border-white/25 hover:bg-[#18181B]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                            selected
                              ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-[#09090B]"
                              : "border-white/25 bg-transparent"
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#F8FAFC]">
                            {addOn.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                            {addOn.description}
                          </p>
                        </div>
                      </div>
                      <span className="font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums text-[var(--brand-accent)] shrink-0">
                        +{formatCurrency(addOn.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Live Summary Panel */}
          <aside
            aria-label="Estimated price summary"
            className="rounded-xl border border-white/12 bg-[#18181B] p-6 lg:sticky lg:top-24 lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-medium tracking-[0.14em] text-[#A1A1AA]">
                ESTIMATED STARTING PRICE
              </span>
              {(clientConfig.demoMode || pricingConfig.isDemoPricing) && (
                <span className="text-xs text-[#71717A]">Sample Rates</span>
              )}
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <p
                data-testid="estimator-total-price"
                className="font-[family-name:var(--font-mono)] text-4xl font-semibold tracking-tight tabular-nums text-[#F8FAFC] sm:text-5xl"
              >
                {formatCurrency(breakdown.totalPrice)}
              </p>
              <span className="text-xs text-[#A1A1AA]">est. starting</span>
            </div>

            <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#A1A1AA]">Vehicle Class</dt>
                <dd className="font-medium text-[#F8FAFC]">
                  {breakdown.vehicleLabel}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#A1A1AA]">{breakdown.serviceLabel}</dt>
                <dd className="font-[family-name:var(--font-mono)] tabular-nums text-[#F8FAFC]">
                  {formatCurrency(breakdown.adjustedServicePrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#A1A1AA]">Estimated Time</dt>
                <dd className="text-[#F8FAFC]">{breakdown.estimatedHours}</dd>
              </div>

              {breakdown.selectedAddOns.length > 0 && (
                <div className="space-y-2 border-t border-white/10 pt-3">
                  <dt className="text-xs tracking-[0.12em] text-[#71717A]">
                    SELECTED ADD-ONS
                  </dt>
                  {breakdown.selectedAddOns.map((addOn) => (
                    <div
                      key={addOn.id}
                      className="flex items-center justify-between gap-4 text-xs"
                    >
                      <span className="text-[#A1A1AA]">{addOn.label}</span>
                      <span className="font-[family-name:var(--font-mono)] tabular-nums text-[#F8FAFC]">
                        +{formatCurrency(addOn.price)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </dl>

            <button
              type="button"
              onClick={handleContinueToBooking}
              className="mt-7 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[var(--brand-accent)] px-5 py-3 text-sm font-semibold text-[#09090B] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
            >
              <span>Continue to Booking</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="mt-4 text-xs leading-relaxed text-[#71717A]">
              {pricingConfig.disclaimer}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default VehicleEstimator;
