import test from "node:test";
import assert from "node:assert/strict";
import { clientConfig } from "../config/clientConfig";
import { pricingConfig } from "../config/pricingConfig";
import {
  calculateEstimate,
  parseBookingParams,
  serializeBookingParams,
} from "./estimator";
import { checkZipAvailability } from "./zipCoverage";
import {
  buildBookingDispatchChannels,
  validateBookingForm,
} from "./booking";
import { processRuleBasedMessage } from "./chatbotEngine";
import {
  buildLocalBusinessJsonLd,
  getTrustBadges,
  getYearsExperienceClaim,
} from "./clientHelpers";

test("estimator calculates vehicle multipliers, base prices, and add-ons accurately", () => {
  const sedanFull = calculateEstimate({
    vehicleTypeId: "sedan",
    serviceId: "fullDetail",
    addOnIds: [],
  });
  assert.equal(sedanFull.totalPrice, 249);
  assert.equal(sedanFull.multiplier, 1.0);

  const suvCeramicWithAddOns = calculateEstimate({
    vehicleTypeId: "suv",
    serviceId: "ceramicCoating",
    addOnIds: ["engineBay", "leatherConditioning"],
  });
  // 699 * 1.25 = 873.75 -> 874 + 65 + 60 = 999
  assert.equal(suvCeramicWithAddOns.adjustedServicePrice, 874);
  assert.equal(suvCeramicWithAddOns.addOnsTotal, 125);
  assert.equal(suvCeramicWithAddOns.totalPrice, 999);

  const exoticCorrection = calculateEstimate({
    vehicleTypeId: "exotic",
    serviceId: "paintCorrection",
    addOnIds: ["petHair"],
  });
  // 399 * 1.50 = 598.5 -> 599 + 55 = 654
  assert.equal(exoticCorrection.adjustedServicePrice, 599);
  assert.equal(exoticCorrection.totalPrice, 654);
});

test("estimator booking query serialization preserves vehicle, service, add-ons, and price", () => {
  const href = serializeBookingParams({
    vehicleTypeId: "suv",
    serviceId: "ceramicCoating",
    addOnIds: ["engineBay", "headlightRestoration"],
    estimatedPrice: 1034,
    source: "estimator",
  });
  const qs = new URLSearchParams(href.split("?")[1]);
  const parsed = parseBookingParams(qs, pricingConfig);

  assert.equal(parsed.vehicleTypeId, "suv");
  assert.equal(parsed.serviceId, "ceramicCoating");
  assert.deepEqual(parsed.addOnIds, ["engineBay", "headlightRestoration"]);
  assert.equal(parsed.estimatedPrice, 1034);
  assert.equal(parsed.source, "estimator");
});

test("ZIP code coverage confirms configured ZIPs, flags outside ZIPs, and never falsely confirms when unconfigured", () => {
  const mckinney = checkZipAvailability("75070", clientConfig);
  assert.equal(mckinney.status, "available");

  const outside = checkZipAvailability("90210", clientConfig);
  assert.equal(outside.status, "outside_area");

  const unconfigured = checkZipAvailability("75070", {
    ...clientConfig,
    zipCodesServed: [],
  });
  assert.equal(unconfigured.status, "manual_confirmation");

  const invalid = checkZipAvailability("abc", clientConfig);
  assert.equal(invalid.status, "invalid");
});

test("booking form validates required fields and builds real SMS/WhatsApp dispatch links", () => {
  const emptyErrors = validateBookingForm({
    fullName: "",
    phoneNumber: "123",
    email: "not-an-email",
    vehicleMakeModel: "",
    vehicleTypeId: "sedan",
    serviceId: "fullDetail",
    addOnIds: [],
    zipCode: "75",
    preferredDate: "",
    preferredTime: "",
    additionalNotes: "",
  });

  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phoneNumber);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.vehicleMakeModel);
  assert.ok(emptyErrors.zipCode);
  assert.ok(emptyErrors.preferredDate);

  const validValues = {
    fullName: "Jordan Vance",
    phoneNumber: "(469) 555-0122",
    email: "jordan@example.com",
    vehicleMakeModel: "2024 Porsche 911 Carrera",
    vehicleTypeId: "exotic",
    serviceId: "ceramicCoating",
    addOnIds: ["leatherConditioning"],
    zipCode: "75070",
    preferredDate: "2026-12-12",
    preferredTime: "Morning (8am – 11am)",
    additionalNotes: "Parked in gated driveway.",
  };

  const validErrors = validateBookingForm(validValues);
  assert.equal(Object.keys(validErrors).length, 0);

  const channels = buildBookingDispatchChannels(validValues, clientConfig);
  assert.ok(channels.summaryText.includes("Jordan Vance"));
  assert.ok(channels.summaryText.includes("2024 Porsche 911 Carrera"));
  assert.ok(channels.smsHref.startsWith("sms:+14695550194"));
  assert.ok(channels.whatsappHref.startsWith("https://wa.me/14695550194"));
  // Default demo config has empty email so emailHref should remain empty
  assert.equal(channels.hasEmail, false);
  assert.equal(channels.emailHref, "");
});

test("trust badges and yearsInBusiness strictly obey clientConfig flags", () => {
  assert.equal(getYearsExperienceClaim({ ...clientConfig, yearsInBusiness: 0 }), null);
  assert.equal(
    getYearsExperienceClaim({ ...clientConfig, yearsInBusiness: 7 }),
    "7+ Years of Automotive Care"
  );

  const defaultBadges = getTrustBadges(clientConfig);
  assert.equal(
    defaultBadges.some((b) => b.id === "licensed-insured"),
    false,
    "Licensed & Insured must stay hidden when licensedAndInsured is false"
  );
  assert.equal(
    defaultBadges.some((b) => b.id === "deionized-water"),
    true
  );

  const licensedBadges = getTrustBadges({
    ...clientConfig,
    licensedAndInsured: true,
    deionizedWaterAvailable: false,
  });
  assert.equal(licensedBadges.some((b) => b.id === "licensed-insured"), true);
  assert.equal(licensedBadges.some((b) => b.id === "deionized-water"), false);

  const jsonLd = buildLocalBusinessJsonLd(clientConfig);
  assert.equal(jsonLd.name, clientConfig.companyName);
  assert.equal("aggregateRating" in jsonLd, false);
});

test("concierge rule-based flow handles ZIP checks and full lead capture to /book", () => {
  const askMobile = processRuleBasedMessage("Check Mobile Service", "idle", {});
  assert.equal(askMobile.nextStep, "awaiting_zip_check");

  const zipOk = processRuleBasedMessage("75034", askMobile.nextStep, askMobile.leadData);
  assert.equal(zipOk.nextStep, "idle");
  assert.equal(zipOk.leadData.zipCode, "75034");
  assert.ok(zipOk.reply.includes("available"));

  // Start lead capture
  const s1 = processRuleBasedMessage("Book My Detail", "idle", {});
  assert.equal(s1.nextStep, "lead_name");
  const s2 = processRuleBasedMessage("Elena Brooks", s1.nextStep, s1.leadData);
  assert.equal(s2.nextStep, "lead_vehicle_model");
  const s3 = processRuleBasedMessage("2025 Audi RS Q8", s2.nextStep, s2.leadData);
  assert.equal(s3.nextStep, "lead_vehicle_type");
  const s4 = processRuleBasedMessage("SUV / Truck", s3.nextStep, s3.leadData);
  assert.equal(s4.nextStep, "lead_service");
  const s5 = processRuleBasedMessage("Ceramic Coating", s4.nextStep, s4.leadData);
  assert.equal(s5.nextStep, "lead_zip");
  const s6 = processRuleBasedMessage("75070", s5.nextStep, s5.leadData);
  assert.equal(s6.nextStep, "lead_phone");
  const s7 = processRuleBasedMessage("469-555-0188", s6.nextStep, s6.leadData);
  assert.equal(s7.nextStep, "lead_date");
  const s8 = processRuleBasedMessage("Next Saturday", s7.nextStep, s7.leadData);

  assert.equal(s8.nextStep, "lead_complete");
  assert.ok(s8.bookingHref?.startsWith("/book?"));
  assert.ok(s8.bookingHref?.includes("vehicle=suv"));
  assert.ok(s8.bookingHref?.includes("service=ceramicCoating"));
  assert.ok(s8.bookingHref?.includes("zip=75070"));
});
