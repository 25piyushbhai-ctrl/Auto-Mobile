/**
 * ============================================================================
 * GALLERY & BEFORE / AFTER TRANSFORMATION DATA (DEMO SHOWCASE)
 * ============================================================================
 * IMPORTANT:
 * Replace these demo images with the client's actual Instagram detailing
 * photos before presenting the final website.
 *
 * Each item supports:
 * - id, vehicle, serviceCategory ("interior" | "exterior" | "paint-correction" | "ceramic-coating")
 * - serviceLabel, caption, imageUrl, beforeImage, afterImage, hasComparison
 * ============================================================================
 */

export const galleryCategories = [
  { id: "all", label: "All Work" },
  { id: "paint-correction", label: "Paint Correction" },
  { id: "ceramic-coating", label: "Ceramic Coating" },
  { id: "interior", label: "Interior Detailing" },
  { id: "exterior", label: "Exterior Detailing" },
];

export const galleryItems = [
  {
    id: "demo-correction-01",
    vehicle: "Obsidian Black Sports Coupe",
    serviceCategory: "paint-correction",
    serviceLabel: "Paint Correction",
    hasComparison: true,
    beforeImage: "/images/gallery-before-swirls.jpg",
    afterImage: "/images/service-paint-correction.jpg",
    imageUrl: "/images/service-paint-correction.jpg",
    caption:
      "Sample demonstration: multi-stage machine polishing to level circular wash swirls and restore crisp overhead light reflections on dark clear coat.",
    notes: "Demo showcase · Replace with verified client correction photo",
  },
  {
    id: "demo-ceramic-01",
    vehicle: "Jet-Black Grand Tourer",
    serviceCategory: "ceramic-coating",
    serviceLabel: "Ceramic Coating",
    hasComparison: true,
    beforeImage: "/images/gallery-before-swirls.jpg",
    afterImage: "/images/service-ceramic-beading.jpg",
    imageUrl: "/images/service-ceramic-beading.jpg",
    caption:
      "Sample demonstration: gloss enhancement prep followed by SiO2 ceramic surface coating for crisp depth and tight hydrophobic water beading.",
    notes: "Demo showcase · Replace with verified client coating photo",
  },
  {
    id: "demo-atelier-01",
    vehicle: "Luxury Performance Coupe",
    serviceCategory: "ceramic-coating",
    serviceLabel: "Full Prep & Ceramic Coating",
    hasComparison: false,
    beforeImage: "",
    afterImage: "",
    imageUrl: "/images/hero-atelier.jpg",
    caption:
      "Sample demonstration: deep liquid reflection across sculpted body lines after full paint decontamination, refinement, and ceramic protection.",
    notes: "Demo showcase · Studio lighting finish study",
  },
  {
    id: "demo-interior-01",
    vehicle: "Black Nappa Leather Sports Cabin",
    serviceCategory: "interior",
    serviceLabel: "Interior Detailing",
    hasComparison: false,
    beforeImage: "",
    afterImage: "",
    imageUrl: "/images/service-interior.jpg",
    caption:
      "Sample demonstration: pH-neutral leather cleansing, carbon trim detailing, and dry-touch matte conditioning with zero artificial grease.",
    notes: "Demo showcase · Cabin restoration study",
  },
  {
    id: "demo-exterior-01",
    vehicle: "Metallic Gray Performance SUV",
    serviceCategory: "exterior",
    serviceLabel: "Mobile Exterior Detail",
    hasComparison: false,
    beforeImage: "",
    afterImage: "",
    imageUrl: "/images/service-mobile-driveway.jpg",
    caption:
      "Sample demonstration: complete mobile driveway decontamination, wheel barrel detailing, and hydrophobic paint sealant at a North Texas residence.",
    notes: "Demo showcase · Residential mobile detail study",
  },
  {
    id: "demo-correction-02",
    vehicle: "Jet-Black Performance Hood",
    serviceCategory: "paint-correction",
    serviceLabel: "Swirl & Haze Inspection",
    hasComparison: false,
    beforeImage: "",
    afterImage: "",
    imageUrl: "/images/gallery-before-swirls.jpg",
    caption:
      "Sample inspection view: direct LED lighting reveals hidden wash marring and light oxidation prior to calibrated machine polishing.",
    notes: "Demo showcase · Pre-correction inspection study",
  },
];

export default galleryItems;
