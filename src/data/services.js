/**
 * ============================================================================
 * SERVICES & PACKAGES DATA
 * ============================================================================
 * Replace images with the client's actual detailing photos before presenting
 * the final website. Starting prices sync automatically from clientConfig.js
 * and pricingConfig.js.
 * ============================================================================
 */

import { clientConfig } from "../config/clientConfig";

export const servicesData = [
  {
    id: "interior",
    slug: "interior-detailing",
    number: "01",
    title: "Interior Detailing",
    shortTitle: "Interior Detail",
    category: "interior",
    estimatorServiceId: "interior",
    startingPrice: clientConfig.startingPrices?.interior ?? 149,
    duration: "2–3 hours",
    image: "/images/service-interior.jpg",
    imageAlt: "Freshly detailed black Nappa leather luxury sports car cockpit",
    shortDescription:
      "Precision cabin restoration with dry-vapor steam sanitization, pH-neutral leather care, and factory-matte trim protection.",
    fullDescription:
      "Every surface inside your cabin is treated with material-specific formulas — never greasy silicone sprays. From perforated Nappa leather to piano-black switchgear and Alcantara bolsters, we restore a crisp, factory-fresh cabin finish.",
    idealCustomer:
      "Daily drivers, family SUVs, and luxury cabins needing a deep reset from Texas dust, sunscreen transfer, and daily wear.",
    benefits: [
      "Restores natural factory-matte appearance to leather and dash trim",
      "Deep-cleans vents, seat tracks, crevices, and high-touch controls",
      "Neutralizes lingering cabin odors rather than masking them",
    ],
    included: [
      "Thorough vacuuming of carpets, mats, trunk, and seat rails",
      "Soft-bristle brush agitation of console, switches, and vents",
      "Gentle leather cleansing and matte UV conditioning",
      "Carpet and upholstery spot extraction where needed",
      "Streak-free interior glass and panoramic roof polishing",
    ],
  },
  {
    id: "exterior",
    slug: "exterior-detailing",
    number: "02",
    title: "Exterior Detailing",
    shortTitle: "Exterior Detail",
    category: "exterior",
    estimatorServiceId: "exterior",
    startingPrice: clientConfig.startingPrices?.exterior ?? 129,
    duration: "1.5–2.5 hours",
    image: "/images/service-mobile-driveway.jpg",
    imageAlt: "Freshly detailed metallic dark gray luxury performance SUV in a Texas residential driveway",
    shortDescription:
      "Swirl-safe two-bucket hand wash, iron fallout decontamination, clay bar treatment, and hydrophobic paint sealant.",
    fullDescription:
      "Automated tunnel washes strip protection and inflict micro-marring into clear coat. Our exterior detail safely lifts bonded road film, brake dust, and Texas highway bugs while leaving a slick, glossy hydrophobic layer.",
    idealCustomer:
      "Owners who want spotless paintwork, clean wheel barrels, and durable gloss without automated brush damage.",
    benefits: [
      "Eliminates embedded iron particles and bonded road grime",
      "Deep-cleans wheel faces, lug recesses, calipers, and fender liners",
      "Adds crisp depth and water-repellent gloss to painted panels",
    ],
    included: [
      "Pre-rinse and pH-neutral snow foam soak",
      "Safe microfiber hand wash and door jamb wipe-down",
      "Chemical iron remover and fine-grade clay decontamination",
      "Wheel barrel, tire sidewall, and exhaust tip detailing",
      "Durable SiO2-infused spray sealant and satin tire dressing",
    ],
  },
  {
    id: "fullDetail",
    slug: "full-detail",
    number: "03",
    title: "Full Detail",
    shortTitle: "Full Detail",
    category: "exterior",
    estimatorServiceId: "fullDetail",
    startingPrice: clientConfig.startingPrices?.fullDetail ?? 249,
    duration: "4–5 hours",
    image: "/images/hero-atelier.jpg",
    imageAlt: "Jet-black luxury coupe gleaming inside an architectural detailing bay after a full detail",
    shortDescription:
      "Our complete inside-and-out signature reset combining deep interior rejuvenation with full exterior decontamination and gloss sealant.",
    fullDescription:
      "Designed as the comprehensive quarterly or seasonal reset for discerning drivers. We pair our complete Interior Detailing and Exterior Detailing protocols into a single seamless appointment at your location.",
    idealCustomer:
      "Vehicles preparing for special occasions, lease return, private sale, or a complete top-to-bottom showroom refresh.",
    benefits: [
      "Complete cabin and exterior transformation in one appointment",
      "Balanced value compared to booking interior and exterior separately",
      "Leaves paintwork slick, glass crystal clear, and cabin spotless",
    ],
    included: [
      "Every step of our signature Interior Detailing package",
      "Every step of our signature Exterior Detailing package",
      "Complete door jamb, trunk channel, and fuel door cleaning",
      "Trim conditioning for exterior rubber seals and black plastics",
      "Final walk-around inspection under direct light",
    ],
  },
  {
    id: "paintCorrection",
    slug: "paint-correction",
    number: "04",
    title: "Paint Correction",
    shortTitle: "Paint Correction",
    category: "paint-correction",
    estimatorServiceId: "paintCorrection",
    startingPrice: clientConfig.startingPrices?.paintCorrection ?? 399,
    duration: "5–8 hours",
    image: "/images/service-paint-correction.jpg",
    imageAlt: "Dual-action machine polisher on a mirror-gloss black hood under studio inspection lights",
    shortDescription:
      "Precision machine polishing that removes wash swirls, light oxidation, and haze to unlock mirror-like optical clarity.",
    fullDescription:
      "Modern automotive clear coats reveal every swirl mark under direct Texas sun. Using calibrated dual-action polishers, paint depth awareness, and refined pad-and-polish pairings, we level surface defects to restore deep, liquid reflection.",
    idealCustomer:
      "Dark-colored vehicles, sports cars, pre-owned acquisitions, and anyone preparing paintwork for ceramic coating.",
    benefits: [
      "Dramatically improves reflection sharpness and metallic flake pop",
      "Safely refines circular swirl marks, holograms, and light water etching",
      "Creates the optically clean foundation required before ceramic protection",
    ],
    included: [
      "Full decontamination wash, iron removal, and clay bar treatment",
      "Precision masking of sensitive trim, badges, and rubber seals",
      "Single-stage or multi-stage machine polishing tailored to paint hardness",
      "Isopropyl panel wipe to verify true defect removal without fillers",
      "Protective sealant application (or seamless upgrade to Ceramic Coating)",
    ],
  },
  {
    id: "ceramicCoating",
    slug: "ceramic-coating",
    number: "05",
    title: "Ceramic Coating",
    shortTitle: "Ceramic Coating",
    category: "ceramic-coating",
    estimatorServiceId: "ceramicCoating",
    startingPrice: clientConfig.startingPrices?.ceramicCoating ?? 699,
    duration: "Full day",
    image: "/images/service-ceramic-beading.jpg",
    imageAlt: "Tight spherical water beads resting on mirror-gloss dark ceramic coated paint",
    shortDescription:
      "Advanced SiO2 surface protection engineered for deep candy-like gloss, strong hydrophobic water beading, and effortless maintenance washes.",
    fullDescription:
      "Unlike traditional carnauba waxes that melt quickly in Texas summer heat, a professional ceramic coating chemically bonds to your clear coat — creating a slick, glossy, hydrophobic barrier that resists UV oxidation, road grime, and staining.",
    idealCustomer:
      "New vehicle deliveries, freshly corrected finishes, and owners seeking lasting gloss and noticeably easier routine washing.",
    benefits: [
      "Rich, glass-like optical depth and heightened color saturation",
      "Strong hydrophobic water beading that helps shed rain and road film",
      "Helps shield clear coat from UV exposure, bug splatter, and bird droppings",
    ],
    included: [
      "Complete decontamination wash, iron treatment, and clay prep",
      "Single-stage gloss enhancement polish prior to coating",
      "Panel-by-panel solvent prep wipe for clean chemical bonding",
      "Precision hand application and leveling of professional SiO2 coating",
      "Aftercare wash guide to help preserve hydrophobic performance",
    ],
  },
  {
    id: "maintenance",
    slug: "maintenance-detailing",
    number: "06",
    title: "Maintenance Detailing",
    shortTitle: "Maintenance Plan",
    category: "exterior",
    estimatorServiceId: "exterior",
    startingPrice: clientConfig.startingPrices?.maintenance ?? 99,
    duration: "60–90 mins",
    image: "/images/service-mobile-driveway.jpg",
    imageAlt: "Well-maintained luxury SUV parked in a residential driveway after recurring maintenance detailing",
    shortDescription:
      "Scheduled bi-weekly or monthly upkeep exclusively for previously detailed or ceramic-coated vehicles to keep them perpetually showroom-ready.",
    fullDescription:
      "Once your vehicle has been properly detailed or coated, keeping it pristine takes disciplined, coating-safe technique. Our maintenance visits preserve your finish on a predictable schedule right at your home or workplace.",
    idealCustomer:
      "Returning clients with ceramic-coated vehicles or busy executives wanting an effortlessly clean car every month.",
    benefits: [
      "Preserves hydrophobic slickness on ceramic-coated surfaces",
      "Prevents dirt, brake dust, and interior dust from accumulating",
      "Convenient recurring scheduling directly at your home or office",
    ],
    included: [
      "Coating-safe pH-neutral hand wash and blow-dry",
      "Wheel face cleaning and fresh non-sling tire finish",
      "SiO2 topper mist to refresh water beading and slickness",
      "Quick interior vacuum, dust purge, and glass polish",
    ],
  },
];

export const waxVsCeramicComparison = [
  {
    attribute: "Surface Bonding",
    wax: "Sits loosely on top of clear coat and wears off rapidly with heat and detergents.",
    ceramic: "Forms a durable chemical bond with the clear coat surface for far greater resilience.",
  },
  {
    attribute: "Texas Heat & UV Resistance",
    wax: "Carnauba softens quickly in high summer temperatures and intense sun.",
    ceramic: "Engineered to withstand intense heat while helping shield paint from UV fading.",
  },
  {
    attribute: "Hydrophobic Water Behavior",
    wax: "Mild water beading that diminishes after a few washes.",
    ceramic: "Tight, slick water beading and sheeting that helps shed water and light grime.",
  },
  {
    attribute: "Ease of Maintenance",
    wax: "Requires frequent reapplication and offers minimal release against road film.",
    ceramic: "Slick surface reduces dirt adhesion, making safe hand washes faster and easier.",
  },
  {
    attribute: "Gloss & Clarity",
    wax: "Warm, temporary shine that fades within weeks.",
    ceramic: "Deep, reflective glass-like clarity that enhances metallic flake and dark finishes.",
  },
  {
    attribute: "Realistic Expectations",
    wax: "Basic short-term cosmetic shine only.",
    ceramic: "Enhances chemical/UV resistance and gloss — not scratch-proof or rock-chip proof; proper hand washing still matters.",
  },
];

export default servicesData;
