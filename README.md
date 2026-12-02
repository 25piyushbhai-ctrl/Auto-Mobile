# Meridian Web Systems — Luxury Mobile Auto Detailing Template

A production-ready, multi-page automotive detailing showroom template engineered for **60-second client rebranding** across Texas markets (McKinney, Frisco, Celina, Plano, and beyond).

Built with Next.js App Router, React, TypeScript, Tailwind CSS, Motion for React, Lucide icons, and an optional server-side Gemini AI Detailing Concierge with deterministic rule-based fallback.

---

## Routes Included

| Route | Purpose |
| :--- | :--- |
| `/` | Cinematic Hero, Trust Strip, 6-Service Preview, Interactive Vehicle & Package Estimator, Before/After Preview, Ceramic Coating Benefits, Mobile Service Area & ZIP Lookup, Demo Testimonials, Final CTA |
| `/services` | Full breakdown of all 6 detailing packages, "What's Included", "Ideal Customer", Ceramic Coating deep-dive, and Traditional Wax vs. Ceramic Coating comparison table |
| `/gallery` | Filterable automotive portfolio, interactive Before/After comparison sliders, and keyboard-accessible Lightbox viewer |
| `/book` | Pre-filled quote & appointment inquiry form (carries estimator & chatbot selections), live estimate summary, ZIP coverage check, and real SMS / WhatsApp / Email / External Booking dispatch |

---

## 60-Second Client Replacement Workflow

### 1. Replace `src/config/clientConfig.js`
Open **`src/config/clientConfig.js`** — the single source of truth for the entire website. Update the top block:
- `companyName`: Client's brand name (updates navbar, footer, SEO metadata, Schema.org JSON-LD, chatbot, and booking summaries automatically).
- `logoText`: Short brand monogram for compact mobile views.
- `city`: Primary city (e.g., `"McKinney, TX"`).
- `serviceAreas`: Array of cities served (e.g., `["McKinney", "Frisco", "Celina", "Plano"]`).
- `yearsInBusiness`: Set to a verified integer (`5`, `8`, etc.). Leave `0` when unknown — all experience claims stay automatically hidden.
- `demoMode`: Keep `true` when presenting personalized demos so sample pricing, demo photography, and placeholder reviews remain transparently labeled. Flip to `false` once genuine client content is loaded.

### 2. Change Brand Colors
In **`src/config/clientConfig.js`**, update the accent tokens:
- **Metallic Gold (Default):** `brandAccent: "#EAB308"`, `brandAccentHover: "#FACC15"`
- **Electric Cyan (Alternative):** `brandAccent: "#06B6D4"`, `brandAccentHover: "#22D3EE"`

The site injects `--brand-accent` at the root layout level, updating CTAs, highlights, estimator totals, sliders, and the floating concierge automatically.

### 3. Replace Gallery & Service Images
1. Drop the client's real Instagram / detailing photos into **`/public/images/`** (optimized `.jpg` or `.webp`, ~1200–1600px wide).
2. Update image paths and vehicle captions in **`src/data/galleryData.js`** and **`src/data/services.js`**.
3. Update `heroImage` inside **`src/config/clientConfig.js`**.
4. **Reminder:** Always replace demo photography with the client's authentic work before delivering a live site.

### 4. Edit Service Pricing & Multipliers
Open **`src/config/pricingConfig.js`** (and `startingPrices` in `src/config/clientConfig.js`):
- Edit `vehicleTypes` multipliers (`Sedan / Coupe: 1.00`, `SUV / Truck: 1.25`, `Exotic / Sports Car: 1.50`).
- Edit base service starting prices (`Interior`, `Exterior`, `Full Detail`, `Paint Correction`, `Ceramic Coating`).
- Edit optional add-on prices (`Pet Hair Removal`, `Engine Bay Cleaning`, `Headlight Restoration`, `Leather Conditioning`).
- Set `isDemoPricing: false` once verified client pricing is entered.

### 5. Configure the Phone Number
Set `phoneNumber` in **`src/config/clientConfig.js`** (e.g., `"+1-469-555-0194"`).
- All `Call Now`, `Text Now`, mobile sticky CTA buttons, and booking SMS/WhatsApp dispatch links format and update automatically.
- Leave empty `""` to automatically hide phone actions without dead links.

### 6. Configure Instagram & Social Links
Set `instagramHandle` (e.g., `"@clientdetailing"`) in **`src/config/clientConfig.js`**.
- If `instagramUrl` is left blank, the full Instagram URL is generated automatically from `instagramHandle`.
- Optionally set `facebookUrl` and `googleReviewUrl` (hidden automatically when blank).

### 7. Configure Service ZIP Codes & Trust Claims
In **`src/config/clientConfig.js`**:
- Populate `zipCodesServed` with the client's verified 5-digit Texas ZIP codes.
- If left empty (`[]`), both the Service Area ZIP Checker and the Detailing Concierge automatically request manual confirmation instead of falsely claiming availability.
- Enable `licensedAndInsured`, `deionizedWaterAvailable`, and `mobileServiceAvailable` **only** when verified for that client.

### 8. Connect a Real Booking System
The `/book` page validates all required fields and generates a structured inquiry summary with working **SMS**, **WhatsApp**, **Email** (`mailto:`), and **Copy Summary** dispatch actions — never a fake "Booking Confirmed" state.
- To integrate a live booking calendar (e.g., Urable, OrbisX, Square, Acuity, Calendly), paste the client's booking link into `bookingUrl` in `src/config/clientConfig.js` and set `bookingMode: "external"`.

### 9. Connect the 24/7 AI Detailing Concierge
The floating concierge (`src/components/chatbot/ChatbotWidget.tsx`) calls the secure server-side endpoint **`/app/api/chat/route.ts`**:
- **With `GEMINI_API_KEY` configured** (server environment variable — never exposed to the browser): conversational Q&A runs through `@google/genai` (`gemini-4-hydrogen`) grounded strictly on `clientConfig` and `pricingConfig`, while ZIP lookups and multi-step lead capture run deterministically and hand off cleanly to `/book`.
- **Without an API key configured:** the concierge seamlessly operates in its full deterministic rule-based mode with zero dead states.
- Set `chatbotEnabled: false` in `clientConfig.js` to disable the widget completely.

### 10. Deploy the Website
```bash
npm install
npm run build
npm run start
```
Set `APP_URL` (e.g., `https://clientdomain.com`) and optionally `GEMINI_API_KEY` in your hosting provider's environment variables (Vercel, Cloud Run, Netlify, etc.) so canonical URLs, Open Graph tags, and the AI Concierge operate seamlessly.

---

## Verification & Testing

Run the pure business logic test suite (estimator math, ZIP coverage, booking validation/dispatch, trust flags, and concierge lead capture):

```bash
npx --yes tsx --test src/utils/logic.test.ts
```
