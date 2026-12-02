/**
 * ============================================================================
 * CENTRALIZED PRICING CONFIGURATION — DEMO PRICES ONLY
 * ============================================================================
 * Edit vehicle multipliers, base package rates, and add-on pricing here.
 * All numbers below are editable DEMO STARTING PRICES — never verified
 * client quotes until updated during client onboarding.
 * ============================================================================
 */

import { clientConfig } from "./clientConfig";

export const pricingConfig = {
  isDemoPricing: true,
  disclaimer:
    "Final pricing may vary depending on vehicle condition, size, and service requirements.",

  vehicleTypes: [
    {
      id: "sedan",
      label: "Sedan / Coupe",
      shortLabel: "Sedan / Coupe",
      description: "2-door coupes, compact & mid-size luxury sedans",
      multiplier: 1.0,
      icon: "car",
    },
    {
      id: "suv",
      label: "SUV / Truck",
      shortLabel: "SUV / Truck",
      description: "Full-size SUVs, crossovers, and crew-cab pickups",
      multiplier: 1.25,
      icon: "truck",
    },
    {
      id: "exotic",
      label: "Exotic / Sports Car",
      shortLabel: "Exotic / Sports",
      description: "Collector vehicles, supercars, and bespoke finishes",
      multiplier: 1.5,
      icon: "gauge",
    },
  ],

  services: [
    {
      id: "interior",
      label: "Interior Detail",
      basePrice: clientConfig.startingPrices?.interior ?? 149,
      estimatedHours: "2–3 hrs",
      summary: "Deep steam sanitization, leather nourishment, and matte trim finish.",
    },
    {
      id: "exterior",
      label: "Exterior Detail",
      basePrice: clientConfig.startingPrices?.exterior ?? 129,
      estimatedHours: "1.5–2.5 hrs",
      summary: "pH-neutral foam bath, iron decontamination, clay bar, and paint sealant.",
    },
    {
      id: "fullDetail",
      label: "Full Detail",
      basePrice: clientConfig.startingPrices?.fullDetail ?? 249,
      estimatedHours: "4–5 hrs",
      summary: "Complete interior restoration combined with exterior decontamination and sealant.",
    },
    {
      id: "paintCorrection",
      label: "Paint Correction",
      basePrice: clientConfig.startingPrices?.paintCorrection ?? 399,
      estimatedHours: "5–8 hrs",
      summary: "Machine compounding and polishing to refine swirl marks, haze, and light defects.",
    },
    {
      id: "ceramicCoating",
      label: "Ceramic Coating",
      basePrice: clientConfig.startingPrices?.ceramicCoating ?? 699,
      estimatedHours: "Full day",
      summary: "Single-stage gloss prep followed by SiO2 ceramic surface protection.",
    },
  ],

  addOns: [
    {
      id: "petHair",
      label: "Pet Hair Removal",
      price: 55,
      description: "Specialized rubber extraction and compressed air purge for embedded fur.",
    },
    {
      id: "engineBay",
      label: "Engine Bay Cleaning",
      price: 65,
      description: "Safe degreasing, rinse, and dry-touch satin dressing for under-hood plastics.",
    },
    {
      id: "headlightRestoration",
      label: "Headlight Restoration",
      price: 95,
      description: "Multi-grit wet sanding, optical polishing, and UV clear-coat sealing.",
    },
    {
      id: "leatherConditioning",
      label: "Leather Conditioning",
      price: 60,
      description: "pH-balanced hide conditioning to preserve natural matte suppleness.",
    },
  ],
};

export default pricingConfig;
