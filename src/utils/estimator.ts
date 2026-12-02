import { pricingConfig } from "../config/pricingConfig";

export interface EstimatorSelection {
  vehicleTypeId: string;
  serviceId: string;
  addOnIds: string[];
}

export interface EstimateBreakdown {
  vehicleTypeId: string;
  vehicleLabel: string;
  multiplier: number;
  serviceId: string;
  serviceLabel: string;
  baseServicePrice: number;
  adjustedServicePrice: number;
  selectedAddOns: Array<{ id: string; label: string; price: number }>;
  addOnsTotal: number;
  totalPrice: number;
  estimatedHours: string;
}

export const DEFAULT_ESTIMATOR_SELECTION: EstimatorSelection = {
  vehicleTypeId: pricingConfig.vehicleTypes[0]?.id || "sedan",
  serviceId: "fullDetail",
  addOnIds: [],
};

export function calculateEstimate(
  selection: EstimatorSelection,
  config = pricingConfig
): EstimateBreakdown {
  const vehicle =
    config.vehicleTypes.find((v) => v.id === selection.vehicleTypeId) ||
    config.vehicleTypes[0];

  const service =
    config.services.find((s) => s.id === selection.serviceId) ||
    config.services[0];

  const uniqueAddOnIds = Array.from(new Set(selection.addOnIds || []));
  const selectedAddOns = uniqueAddOnIds
    .map((id) => config.addOns.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((a) => ({ id: a.id, label: a.label, price: a.price }));

  const adjustedServicePrice = Math.round(service.basePrice * vehicle.multiplier);
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const totalPrice = adjustedServicePrice + addOnsTotal;

  return {
    vehicleTypeId: vehicle.id,
    vehicleLabel: vehicle.label,
    multiplier: vehicle.multiplier,
    serviceId: service.id,
    serviceLabel: service.label,
    baseServicePrice: service.basePrice,
    adjustedServicePrice,
    selectedAddOns,
    addOnsTotal,
    totalPrice,
    estimatedHours: service.estimatedHours,
  };
}

export interface BookingPrefillData {
  vehicleTypeId?: string;
  serviceId?: string;
  addOnIds?: string[];
  estimatedPrice?: number;
  fullName?: string;
  phone?: string;
  vehicleModel?: string;
  zipCode?: string;
  preferredDate?: string;
  source?: "estimator" | "chatbot" | "services";
}

export function serializeBookingParams(data: BookingPrefillData): string {
  const params = new URLSearchParams();
  if (data.vehicleTypeId) params.set("vehicle", data.vehicleTypeId);
  if (data.serviceId) params.set("service", data.serviceId);
  if (data.addOnIds && data.addOnIds.length > 0) {
    params.set("addons", data.addOnIds.join(","));
  }
  if (typeof data.estimatedPrice === "number" && data.estimatedPrice > 0) {
    params.set("estimate", String(Math.round(data.estimatedPrice)));
  }
  if (data.fullName) params.set("name", data.fullName);
  if (data.phone) params.set("phone", data.phone);
  if (data.vehicleModel) params.set("model", data.vehicleModel);
  if (data.zipCode) params.set("zip", data.zipCode);
  if (data.preferredDate) params.set("date", data.preferredDate);
  if (data.source) params.set("source", data.source);
  const qs = params.toString();
  return qs ? `/book?${qs}` : "/book";
}

export function parseBookingParams(
  searchParams: URLSearchParams | Record<string, string | string[] | undefined>,
  config = pricingConfig
): BookingPrefillData {
  const getVal = (key: string): string => {
    if (searchParams instanceof URLSearchParams) {
      return (searchParams.get(key) || "").trim();
    }
    const raw = searchParams[key];
    if (Array.isArray(raw)) return (raw[0] || "").trim();
    return (raw || "").trim();
  };

  const rawVehicle = getVal("vehicle");
  const rawService = getVal("service");
  const rawAddons = getVal("addons");
  const rawEstimate = getVal("estimate");
  const rawSource = getVal("source");

  const validVehicle = config.vehicleTypes.some((v) => v.id === rawVehicle)
    ? rawVehicle
    : undefined;
  const validService = config.services.some((s) => s.id === rawService)
    ? rawService
    : undefined;

  const validAddOns = rawAddons
    ? rawAddons
        .split(",")
        .map((id) => id.trim())
        .filter((id) => config.addOns.some((a) => a.id === id))
    : [];

  const parsedEstimate = Number(rawEstimate);
  const source =
    rawSource === "estimator" || rawSource === "chatbot" || rawSource === "services"
      ? rawSource
      : undefined;

  return {
    vehicleTypeId: validVehicle,
    serviceId: validService,
    addOnIds: validAddOns.length > 0 ? validAddOns : undefined,
    estimatedPrice:
      Number.isFinite(parsedEstimate) && parsedEstimate > 0
        ? Math.round(parsedEstimate)
        : undefined,
    fullName: getVal("name") || undefined,
    phone: getVal("phone") || undefined,
    vehicleModel: getVal("model") || undefined,
    zipCode: getVal("zip") || undefined,
    preferredDate: getVal("date") || undefined,
    source,
  };
}
