# Lovable Build Prompt — FINAL — Shree Khodiyar Plastic Landing Pages
**Paste this entire file into Lovable as one prompt.** This consolidates every round of feedback into a single spec: full content, real imagery, premium animation, and an editorial/bento/broken-grid layout system — no generic centered-template sections anywhere.

---

## 0. What This Site Is

A **premium, image-rich, heavily-animated, editorially-composed** landing page system for **Shree Khodiyar Plastic**, an acrylic sheet trading business (direct import & wholesale) based in Ahmedabad, Gujarat. Traffic arrives from **Google Ads Search campaigns**, so message match, mobile performance, and a clear single conversion path (the lead form / WhatsApp / call) matter as much as visual polish.

Three non-negotiables from prior build attempts, stated up front so they aren't lost again:

1. **Build 4 complete, full-length pages — not a homepage of teaser cards.** `/wholesale`, `/ahmedabad`, and `/laser-cutting` are each a full, standalone landing page (hero through footer, every section below). `/` simply redirects to `/wholesale`. `/thank-you` is a light confirmation page.
2. **Every section needs real visual content.** No large blocks of text on a plain dark background — see Section 5 for image sourcing.
3. **No section should look like a generic centered-stack SaaS template** (centered kicker → centered heading → centered paragraph → row of equal-size cards, repeated). Layout composition is specified explicitly per section in Section 4 — follow it exactly.

---

## 1. Business Context & Content Rules

**Client:** Shree Khodiyar Plastic — Acrylic sheet trading, direct import & wholesale supply, warehouse in Odhav GIDC, Ahmedabad, Gujarat. Ships across Gujarat.

**Core claims to work into copy:**
- Direct import, no middleman markup — **never name the source country**, always "direct import" / "imported stock."
- 15–20% lower than market — comparative claim only, **never a rupee figure**.
- 100% Virgin PMMA / Virgin Material Guarantee — no yellowing over time.
- All thickness available: 2mm to 20mm.
- Same-day delivery in Ahmedabad; fast delivery across Gujarat.
- Free sample available.
- 200+ existing customers.
- Gujarat's largest acrylic stock.

**Hard constraints — never violate these:**
- No pricing, service fees, ad budgets, or commercial terms anywhere on the page.
- No credit terms / credit period — not being offered. If the FAQ raises it, the answer must not confirm credit is available.
- No mention of China or any specific import origin — "direct import" only.
- No mention of the marketing agency or campaign details.
- No generic office-stock-photo look — use realistic industrial/warehouse/material photography (placeholder images now, real client photos later — see Section 5).

**Audience priority:** laser cutting businesses (Odhav, Naroda, Vatva, Narol GIDC areas) → signage & advertising businesses → general wholesale/B2B buyers (traders, fabricators).

**Geography priority:** Ahmedabad → Surat → Vadodara → Rajkot → rest of Gujarat.

---

## 2. Site Map

| Route | Purpose |
|---|---|
| `/` | Redirects to `/wholesale` |
| `/wholesale` | Full landing page — high-intent wholesale keywords |
| `/ahmedabad` | Full landing page — location-based keywords |
| `/laser-cutting` | Full landing page — application-specific keywords |
| `/thank-you` | Post-form-submit confirmation page (fires Google Ads conversion) |

All three main routes share one component library (header, footer, form, FAQ, sticky mobile bar) and one **layout/composition system** (Section 4), but each has fully unique hero copy and 1–2 unique sections, per Section 6.

---

## 3. Visual Design System

### Palette & surface
- Base background: deep charcoal/near-black (`#0A0C10`–`#12151A`) — never flat; layer a **slow-drifting animated gradient mesh** (blurred blobs of deep teal/blue with a hint of amber, ~20s loop) behind hero and CTA-heavy sections.
- Subtle **grain/noise texture overlay** across the whole page (~3–5% opacity) — this is what separates "premium dark UI" from "flat dark UI."
- **Glassmorphism** on all card/tile surfaces: real `backdrop-blur`, semi-transparent surface (`rgba(255,255,255,0.03–0.06)`), a 1px border with subtle gradient/glow (not flat gray), layered soft shadows. Vary the tint slightly tile-to-tile so grids don't read as monotone.
- **Accent color**: bright acrylic-edge cyan/blue (~`#5EC8F2`) as primary, warm amber as a sparing secondary accent (CTA glow, key stat highlights).
- **Typography**: bold, tight-tracking display font for headings (Sora / General Sans / Clash Display), Inter for body. H1 56–80px desktop. Give key hero phrases a two-tone treatment (white + animated gradient-shimmer text).

### Depth
- Every section should feel layered: foreground content, a mid-layer glass panel, a background gradient/image layer, sometimes with a slight parallax offset between layers.
- Soft glowing blurred accent shapes behind key content instead of plain dark backgrounds.
- Images get soft shadows/edge-highlights so they feel like they're floating slightly above the page — echoes the glossy, edge-lit quality of acrylic sheet itself.

---

## 4. Layout System — compose each section like this (this is the most important section)

**General rules that apply everywhere:**
- No section uses a plain `grid-cols-N` with all-equal children — if a grid appears, vary at least one tile's span/size.
- No section is perfectly, symmetrically centered end-to-end — alternate asymmetric left/right weighting as the page scrolls.
- Reuse a **"floating overlap card"** motif (a small glass card partially overlapping a photo's edge, half on the image / half on the page background) at least 3 times across the page so it reads as an intentional system, not a one-off.
- Alternate section background treatment (base dark tone / lighter glass tone / gradient-mesh-blob tone) so scrolling feels like moving through distinct scenes, not one long flat panel.

### 4.1 Hero — Editorial Magazine + Layered Floating
- Large asymmetric headline block, **~7/12 column width**, left-aligned (not centered), breaking across 2–3 lines at natural phrase points.
- Hero image **bleeds past the content container's right edge** toward the viewport edge — not boxed neatly inside the layout.
- A small **floating glass stat card** overlaps the bottom-left corner of the hero image (half on image, half on background).
- A thin **vertical rotated kicker label** (e.g. "DIRECT IMPORT · GUJARAT'S LARGEST STOCK") sits in the left margin, rotated -90°, tracked-out caps.
- Mobile: stack vertically (image full-bleed on top, headline below), kicker becomes horizontal.

### 4.2 Trust strip / stats — Bento Grid
- Mixed tile sizes, not a row of equal badges: one dominant tile (e.g. "200+ Customers" with an animated count-up, 2x size), several smaller square tiles, at least one wide tile (e.g. "Free Sample Available").
- Mobile: collapse to a 2-column bento (not single-column stack), keeping at least one tile spanning both columns.

### 4.3 Why buy direct — Broken Grid
- Text column and image **overlap by 10–15%** of the image's width — content deliberately crosses the column gutter instead of sitting in a clean grid.
- A floating stat/quote card partially overlaps the image's edge, reusing the hero's floating-card motif.
- Mobile: keep a small deliberate overlap (e.g. text block's top overlaps image's bottom by ~24px, raised z-index) rather than fully separating them.

### 4.4 Product range (finishes & thickness) — Mosaic
- Mixed tile sizes: give the most-searched finishes (Transparent, Mirror/MoP, Colored) larger tiles; less-common finishes (Fluorescent, Designed/Patterned) smaller tiles.
- The **2mm–20mm thickness range** gets its own distinct wide tile with a visual ruler/scale graphic (tick marks across the range) — not another swatch card.
- Mobile: reflow to a 2-column mosaic preserving the large/small relationship; thickness ruler tile stays full-width.

### 4.5 Delivery / service area — Zig-Zag
- One row per geography (Ahmedabad → Surat → Vadodara → rest of Gujarat), alternating image-left/text-right then text-left/image-right.
- A thin connecting/dotted line runs vertically behind the rows, suggesting a delivery route outward from the warehouse.
- Mobile: collapse to a single alternating column (image always on top) but keep the connecting line.

### 4.6 Warehouse / stock-depth story ("why virgin PMMA matters," "inside our warehouse") — Scroll Storytelling
- Sticky/pinned image or looping video on one side of the section; 3–4 short text beats scroll past it on the other side (e.g. "Sourced direct" → "Quality checked" → "Stocked in Odhav" → "Dispatched same day").
- The active text beat should visually highlight (crossfade the image, animate an underline) as it enters view.
- This is a good home for the loading/dispatch video — video as the sticky element, process beats scrolling beside it.
- Mobile: stack image + beat sequentially with scroll-triggered fade-ins rather than true sticky-scroll.

### 4.7 Testimonials — Broken Grid
- Cards at staggered vertical offsets (e.g. -20px / +30px / -10px translateY), varied widths — not a neat aligned row.
- Mark clearly as placeholder quotes pending real client testimonials.

### 4.8 FAQ — Editorial Split
- Left column (heading + short intro) is **sticky**, right column (accordion list) scrolls independently — asymmetric ~4/12 vs ~8/12 split, not a centered stack.
- Mobile: heading sits above the accordion normally (sticky doesn't apply), keep asymmetric proportions where reasonable.

### 4.9 Lead form — Layered Floating
- Form panel is **offset from center** (e.g. shifted right-of-center on desktop), not perfectly centered.
- Background layer (gradient blob or large faded product image) bleeds beyond the form card's edges.
- Section heading + trust microcopy occupies the asymmetric space beside the form, not stacked directly above it.
- Mobile: form goes full-width/centered out of necessity, but keep the bleeding background layer so it doesn't flatten out.

---

## 5. Image Sourcing

Real client photos (warehouse stock shots, sheet-edge close-ups, color range, loading/dispatch footage) aren't uploaded yet — use **high-quality, realistic placeholder imagery** now (Unsplash/Pexels) so the design reads as premium immediately, and name image components clearly (e.g. `<WarehouseStockImage />`, `<SheetEdgeCloseup />`) so swapping in real photos later is a drop-in replacement.

Search terms to use: "acrylic sheet stack warehouse," "plastic sheet manufacturing," "industrial warehouse stacked sheets," "colored acrylic sheets," "laser cutting machine acrylic," "signage fabrication workshop," "forklift warehouse loading," "glass edge close up macro" (as a stand-in for acrylic edge glow).

**Minimum images per page:**
1. Hero image (bleeding, per Section 4.1).
2. Product range mosaic — 5–6 images/swatch visuals for the finish types.
3. "Why buy direct" section image (warehouse/stock-depth shot).
4. Video/dispatch section — real placeholder video or a strong freeze-frame image with the animated play button, clearly marked as placeholder.
5. Team/owner placeholder portrait near the contact/form section, marked for replacement.
6. `/ahmedabad` only: a stylized map graphic near the warehouse-visit content.

Every image needs descriptive alt text (e.g. `alt="Stacked acrylic sheets in Shree Khodiyar Plastic's Ahmedabad warehouse"`).

---

## 6. Animation Spec

Use **Framer Motion**, `transform`/`opacity` only for performance, respect `prefers-reduced-motion`.

- **Hero:** staggered word/line reveal on headline (blur-to-sharp + fade + rise, 100–150ms stagger); animated gradient-shimmer on the key headline phrase; pulsing glow ring + shine-sweep on hover for the primary CTA; hero image drifts gently on mouse-move (subtle parallax/tilt, desktop only).
- **Scroll reveals:** every section fades/rises/scales in (`whileInView`, 0.95→1 scale) with staggered children (heading → supporting content → image).
- **Mosaic/bento tiles:** staggered scale-in on scroll; hover-lift (translateY -6px + shadow bloom + slight scale, spring easing).
- **Stat counters:** count up from 0 when scrolled into view.
- **Image reveals:** mask-wipe / clip-path curtain reveal rather than plain fade, for hero and key section images.
- **Zig-zag rows:** each row's image and text fade/slide in from their respective sides as they enter view.
- **Scroll-storytelling section:** active text beat triggers a crossfade or underline animation on the sticky image.
- **Video section:** custom pulsing play-button, card fades/scales in on scroll, subtle tilt-on-hover (desktop).
- **FAQ accordion:** smooth height+opacity expand/collapse, chevron rotates 180° with spring easing, active question gets an animated accent-colored left border.
- **Form:** animated border-glow + label float on field focus; SVG checkmark path-draw on submit success (not a static icon); subtle shake on validation error.
- **Sticky mobile bar:** slides up from off-screen after ~300px scroll depth, spring easing.
- **Page transitions:** subtle fade+slide when navigating between routes (`AnimatePresence`).
- **Cursor interaction (desktop, nice-to-have):** subtle magnetic pull toward primary buttons as the cursor nears.

---

## 7. Full Page Blueprints

Each of the three main routes follows this section order, using the layout system from Section 4 for each:

1. Header — logo, click-to-call (sticky on mobile), WhatsApp button. Minimal nav — no other links.
2. Hero (4.1) — unique per page, see Section 8.
3. Trust strip (4.2) — `200+ Happy Customers` · `Direct Import` · `Virgin Material Guarantee` · `Free Sample` · `GST Registered` · `We Respond Within [X Hours]` (placeholder pending client confirmation).
4. Why buy direct (4.3) — no middleman markup, direct import story.
5. Product range (4.4) — all thickness 2mm–20mm, all finishes (transparent, colored, opaque, MoP/mirror, fluorescent, designed).
6. Delivery / service area (4.5) — Ahmedabad → Surat → Vadodara → rest of Gujarat.
7. Warehouse/stock story or video section (4.6).
8. Social proof / testimonials (4.7) — placeholder quotes marked for replacement.
9. FAQ (4.8) — see Section 9 for the shared question list.
10. Lead form (4.9) + WhatsApp CTA — see Section 10 for the form spec.
11. Footer — business name, warehouse address, phone, WhatsApp, service areas list, links to the other 2 landing pages. No pricing anywhere.
12. Sticky mobile bar — Call Now / WhatsApp Us.

Add page-unique sections as noted in Section 8 (e.g. `/ahmedabad` gets a warehouse-visit/map section, `/laser-cutting` gets a "why fabricators choose this material" section).

---

## 8. Page-Specific Content (copy is fixed — must match ad headlines word-for-word)

### `/wholesale`
- **Title tag:** `Acrylic Sheet Wholesale Supplier | Direct Import – Shree Khodiyar Plastic`
- **Meta description:** `Buy acrylic sheets wholesale direct from importer. 15-20% lower than market, all thickness 2mm-20mm, virgin material guarantee. Free sample. Get a quote.`
- **Eyebrow:** `DIRECT IMPORT · GUJARAT'S LARGEST ACRYLIC STOCK`
- **H1:** `Acrylic Sheet Direct Import — Wholesale`
- **Sub-headline:** `15–20% Lower Than Market | Gujarat Stock | 100% Virgin Material Guarantee`
- **Hero CTA:** `Get Wholesale Price List`

### `/ahmedabad`
- **Title tag:** `Acrylic Sheet Supplier in Ahmedabad | Same-Day Delivery – Shree Khodiyar Plastic`
- **Meta description:** `Ahmedabad's leading acrylic sheet supplier. Odhav-area warehouse, same-day delivery across Ahmedabad, direct import at wholesale rates. Request a quote today.`
- **Eyebrow:** `ODHAV GIDC WAREHOUSE · SAME-DAY DELIVERY`
- **H1:** `Acrylic Sheet Supplier Ahmedabad`
- **Sub-headline:** `Odhav Area | Same-Day Delivery Available | Direct Import, Competitive Wholesale Rates`
- **Hero CTA:** `Check Availability & Get Quote`
- **Unique section:** local trust & warehouse — "Gujarat's Largest Acrylic Stock" claim, warehouse-visit invitation, stylized map graphic/directions, Odhav GIDC context. Composed as a broken-grid or layered-floating block (per Section 4 motifs), not a plain map embed.

### `/laser-cutting`
- **Title tag:** `Acrylic Sheets for Laser Cutting | Clean Cuts, No Yellowing – Shree Khodiyar Plastic`
- **Meta description:** `Premium virgin acrylic sheets built for laser cutting — clean cuts, no yellowing, wholesale rates for laser cutting businesses. Bulk discounts. Get a quote.`
- **Eyebrow:** `BUILT FOR CLEAN CUTS · ZERO YELLOWING`
- **H1:** `Acrylic Sheets for Laser Cutting`
- **Sub-headline:** `Clean Cuts | No Yellowing | Wholesale Rates for Laser Cutting Businesses`
- **Hero CTA:** `Get Bulk Quote for Laser Cutting`
- **Unique section:** why fabricators choose this material — 100% virgin PMMA, consistent quality, clean edge cuts, no yellowing over time, ideally with a macro close-up image of a clean cut edge. Include bulk/custom-size order framing near the CTA (no credit-terms language).

### `/thank-you`
- Lightweight page (fires the Google Ads conversion tag — minimal animation/imagery).
- Animated SVG checkmark draw-in, heading "We've received your enquiry," reassurance line referencing the `[X hours]` response placeholder.
- Secondary WhatsApp fallback link: "Didn't mean to submit? Message us on WhatsApp instead."
- Minimal footer link back to the site.

---

## 9. Shared FAQ Content

- "What thickness do you stock?" → 2mm to 20mm, all in stock.
- "Do you offer free samples?" → Yes, free samples available on request.
- "Do you deliver outside Ahmedabad?" → Yes, fast delivery across Surat, Vadodara, Rajkot and the rest of Gujarat.
- "Do you offer credit terms?" → Answer honestly without confirming credit is offered.
- "How fast can I get a quote?" → Reference the `[X hours]` response-time placeholder.

---

## 10. Lead Form Spec

| Field | Type | Required | Notes |
|---|---|---|---|
| Full Name | Text | Yes | |
| Phone Number | Tel | Yes | 10-digit Indian mobile validation |
| Business Name | Text | Yes | |
| City | Dropdown | Yes | Ahmedabad, Surat, Vadodara, Other |
| Monthly Requirement | Dropdown | Yes | `<20 sheets`, `20–50 sheets`, `50–100 sheets`, `100+ sheets` |
| Message / Requirement details | Textarea | No | |

- Single-step form only, no multi-step wizard.
- Submit button copy matches the page's hero CTA.
- Short response-time trust line under the form (`[X hours]` placeholder).
- Inline animated success state (SVG checkmark draw-in), then redirect to `/thank-you` after ~1.5s.
- Secondary "or WhatsApp us directly" click-to-chat link, pre-filled: "Hi, I'm interested in acrylic sheets."
- Mobile-first: large tappable fields, numeric keyboard for the phone field.

---

## 11. Technical Requirements

- Mobile-first, fully responsive.
- Optimize/compress all images, lazy-load below-the-fold sections and video.
- Target sub-3-second mobile load — keep all animation GPU-accelerated (`transform`/`opacity` only), avoid layout-shift-triggering effects.
- Single `<h1>` per page, semantic heading structure, sufficient contrast against the dark theme.
- Placeholder hooks for GA4 events (`generate_lead`, `whatsapp_click`, `phone_click`) and a Google Ads conversion tag on `/thank-you` — clearly named functions for easy real-ID insertion later.
- Placeholder `LocalBusiness` JSON-LD structured data (name, address, phone, service area).
- Consistent NAP (Name/Address/Phone) across every page.
- No unrelated navigation anywhere — header stays minimal (logo + phone/WhatsApp only).

---

## 12. Build Order

1. Design system first: color tokens, gradient-mesh background component, glassmorphism tile/card component, typography scale, reusable Framer Motion presets (fade-rise-stagger, scale-in, mask-reveal, floating-overlap-card).
2. Build `/wholesale` completely, section by section, in the order from Section 7, using the exact layout composition from Section 4 for each section (hero → bento trust strip → broken-grid why-buy-direct → mosaic product range → zig-zag delivery → scroll-storytelling warehouse section → broken-grid testimonials → editorial-split FAQ → layered-floating form → footer). This page is the quality bar for the other two.
3. Build `/ahmedabad` and `/laser-cutting`, reusing all shared components and layout logic, swapping in their unique hero/sections per Section 8.
4. Build `/thank-you`.
5. Set `/` to redirect to `/wholesale`.
6. Final QA pass: confirm every section has real imagery, every section follows its assigned layout system (no equal-width generic grids, no fully-centered symmetric sections), all animations run smoothly, forms work end-to-end with the success animation, and mobile responsiveness/performance holds up.

The bar for "done": someone scrolling the finished page should feel like they're moving through a designed editorial spread — image-rich, asymmetric, alive with motion — not a stacked list of identical template sections.
