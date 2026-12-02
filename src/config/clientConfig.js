/**
 * ============================================================================
 * MERIDIAN WEB SYSTEMS — 60-SECOND CLIENT REBRANDING CONFIGURATION
 * ============================================================================
 * SINGLE SOURCE OF TRUTH for all client-specific business details.
 *
 * HOW TO REBRAND FOR A NEW LEAD IN ~60 SECONDS:
 * 1. Update the CORE BUSINESS IDENTITY block below (companyName, city,
 *    serviceAreas, phoneNumber, instagramHandle, yearsInBusiness).
 * 2. Optionally update brandAccent ("#EAB308" Metallic Gold default,
 *    or "#06B6D4" Electric Cyan alternative) and logoText.
 * 3. Add the client's verified ZIP codes, email, or bookingUrl if available.
 * 4. Toggle trust flags ONLY for verified client capabilities
 *    (licensedAndInsured, deionizedWaterAvailable, mobileServiceAvailable).
 * 5. Replace demo photos inside /public/images/ and update galleryData.js.
 * 6. Set demoMode: false once verified client content and reviews are loaded.
 * ============================================================================
 */

export const clientConfig = {
  // --------------------------------------------------------------------------
  // DEMO MODE FLAG
  // Keep `true` when presenting personalized agency demos so sample pricing,
  // demo gallery photography, and sample testimonials are transparently marked.
  // --------------------------------------------------------------------------
  demoMode: true,

  // --------------------------------------------------------------------------
  // 1. CORE BUSINESS IDENTITY (Required — Edit these first)
  // --------------------------------------------------------------------------
  companyName: "Apex Auto Detailing",
  logoText: "APEX",
  city: "McKinney, TX",
  serviceAreas: ["McKinney", "Frisco", "Celina", "Plano"],
  // Reserved North American demo placeholder (555-01xx). Replace with client's real phone:
  phoneNumber: "+1-469-555-0194",
  instagramHandle: "@example.detailing",
  // Set to 0 when unknown — UI automatically hides experience claims when <= 0
  yearsInBusiness: 0,

  // --------------------------------------------------------------------------
  // 2. THEME & DESIGN TOKENS
  // Default Metallic Gold: "#EAB308"
  // Alternative Electric Cyan: "#06B6D4"
  // --------------------------------------------------------------------------
  brandAccent: "#EAB308",
  brandAccentHover: "#FACC15",
  brandAccentForeground: "#09090B",

  // --------------------------------------------------------------------------
  // 3. CONTACT, LOCATION & BOOKING INTEGRATION (Optional — Leave "" if unused)
  // --------------------------------------------------------------------------
  email: "",
  websiteUrl: "",
  businessAddress: "",
  bookingUrl: "",
  // "inquiry" (built-in quote & SMS/WhatsApp/Email dispatch) | "external" (links to bookingUrl)
  bookingMode: "inquiry",
  // Configured Texas ZIP codes served for instant mobile coverage verification.
  // Leave [] if unconfirmed — the site & chatbot will request manual confirmation.
  zipCodesServed: [
    "75069",
    "75070",
    "75071",
    "75072", // McKinney
    "75033",
    "75034",
    "75035", // Frisco
    "75009", // Celina
    "75023",
    "75024",
    "75025",
    "75074",
    "75075",
    "75093", // Plano
  ],

  // --------------------------------------------------------------------------
  // 4. SOCIAL & REVIEW LINKS (Leave "" to hide)
  // If instagramUrl is empty, URL is built automatically from instagramHandle.
  // --------------------------------------------------------------------------
  instagramUrl: "",
  facebookUrl: "",
  googleReviewUrl: "",

  // --------------------------------------------------------------------------
  // 5. VERIFIED SERVICE CAPABILITIES (Only enable if verified for the client)
  // --------------------------------------------------------------------------
  mobileServiceAvailable: true,
  deionizedWaterAvailable: true,
  // Keep false in demo mode; enable only when the client confirms Texas coverage
  licensedAndInsured: false,

  // --------------------------------------------------------------------------
  // 6. REGIONAL & OPERATIONAL SETTINGS
  // --------------------------------------------------------------------------
  currency: "USD",
  timezone: "America/Chicago",
  // Leave {} if hours are not confirmed; UI hides hours block automatically when empty
  businessHours: {},

  // --------------------------------------------------------------------------
  // 7. HERO CUSTOMIZATION (Leave "" to use tailored defaults)
  // --------------------------------------------------------------------------
  heroHeadline: "Your Car Deserves More Than a Wash.",
  heroSubheadline:
    "Bespoke mobile auto detailing, multi-stage paint correction, and ceramic protection delivered directly to your driveway.",
  heroImage: "/images/hero-atelier.jpg",

  // --------------------------------------------------------------------------
  // 8. STARTING PRICES OVERRIDE (Optional — falls back to pricingConfig.js)
  // --------------------------------------------------------------------------
  startingPrices: {
    interior: 149,
    exterior: 129,
    fullDetail: 249,
    paintCorrection: 399,
    ceramicCoating: 699,
    maintenance: 99,
  },

  // --------------------------------------------------------------------------
  // 9. AI CONCIERGE & AGENCY SETTINGS
  // --------------------------------------------------------------------------
  chatbotEnabled: true,
};

export default clientConfig;
