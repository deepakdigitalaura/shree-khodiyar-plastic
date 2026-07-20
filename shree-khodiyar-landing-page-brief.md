# Landing Page Development Brief — Shree Khodiyar Plastic

**Phase 1: Google Ads Landing Pages** **Build stack:** Lovable (initial scaffold) → Claude Code (refinement, integrations, polish)

---

## 1\. Project Context

**Client:** Shree Khodiyar Plastic **Business:** Acrylic sheet trading — direct import & wholesale supply **Location:** Ahmedabad, Gujarat (warehouse-based, ships across Gujarat)

**Core positioning:**

- Direct import, no middleman markup (do **not** name the source country anywhere on the page — keep it as "direct import" / "imported stock" only)  
- 15–20% lower pricing than market (do not state exact numbers on the page — just the comparative claim)  
- 100% Virgin PMMA / Virgin Material Guarantee (no yellowing over time)  
- All thickness available: 2mm to 20mm  
- Same-day delivery in Ahmedabad; fast delivery across Gujarat  
- Free sample available  
- 200+ existing customers (social proof)  
- Gujarat's largest acrylic stock (claim to reinforce availability/no stock-out risk)

⚠️ Do not mention credit terms / credit period anywhere on the page — this is not being offered. Do not mention China (or any specific import origin) anywhere — use "direct import" only.

**Primary target audience (in priority order):**

1. Laser cutting businesses (Odhav, Naroda, Vatva, Narol — Ahmedabad GIDC areas)  
2. Signage & advertising businesses  
3. General wholesale/bulk B2B buyers (traders, fabricators)

**Geography to emphasize:** Ahmedabad first, then Surat, then Vadodara,then Rajkot, then rest of Gujarat.

⚠️ Do not include any pricing, service fees, ad spend figures, or commercial/agency terms anywhere in the build. The page should only ever show product/business claims (e.g. "15-20% lower than market"), never actual rupee figures for the product or any figures related to our service.

---

## 2\. Why This Matters for Google Ads (Quality Score)

We are running Search ads against these ad groups, and Google's Quality Score rewards **message match** between ad copy → headline → landing page content. This directly lowers our cost-per-click. Please follow the copy match instructions in Section 4 exactly — don't paraphrase the headlines.

Three things Quality Score cares about that you control on this build:

1. **Landing page experience** — fast load, mobile-first, content clearly relevant to the exact keyword that triggered the ad, transparent business info, easy navigation (or intentionally minimal nav for a focused landing page).  
2. **Expected CTR** — the H1 and hero sub-headline must mirror the ad headline almost word-for-word.  
3. **Ad relevance** — keyword used in the ad should visibly appear in the page's H1, title tag, and meta description.

---

## 3\. Pages to Build (3 landing pages, shared design system)

Build these as **three separate routes** in one Next.js project (shared components, header/footer, form, and design tokens — only hero copy, meta tags, and a couple of proof points change per page). This keeps dev effort low while still giving us dedicated Quality-Score-optimized pages per ad group.

| Route | Ad Group / Keyword Theme | Primary Keywords to Reflect in Copy |
| :---- | :---- | :---- |
| `/wholesale` | High-intent wholesale keywords | acrylic sheet wholesale, acrylic sheet supplier, bulk acrylic sheet, buy acrylic sheet |
| `/ahmedabad` | Location-based keywords | acrylic sheet supplier ahmedabad, acrylic sheet ahmedabad |
| `/laser-cutting` | Application-specific keywords | acrylic sheet for laser cutting, laser cutting acrylic sheet |

Each route should reuse the same lead form, footer, WhatsApp button, and tracking scripts — only the hero, meta tags, and 1–2 supporting sections change.

---

## 3.5 Competitive Research Insights (IndiaMART / TradeIndia)

Looked at how competing acrylic sheet suppliers (Ahmedabad-based traders/manufacturers) present themselves on IndiaMART and TradeIndia. A few patterns are worth borrowing since buyers in this category are used to seeing them, and their absence can look like a red flag:

- **Verified supplier / GST badge:** Almost every listing displays a "Verified Supplier" or GST-registered badge prominently. Add a small "GST Registered" trust badge near the form or trust strip.  
- **Years in business:** Competitors highlight tenure (e.g. "14 Yrs"). Include Shree Khodiyar's years of experience in the trust strip if this is a strong number — check with the client for the exact figure.  
- **Wide color/finish range called out explicitly:** Competitors list out specific variants — transparent, colored, opaque, mirror/MoP finish, fluorescent, designed sheets. Buyers scan for their specific need. Make sure the product range section names these variants rather than just saying "all types available."  
- **Application/use-case callouts:** Signage, LED sign boards, displays, protective barriers, aquariums, architectural/interior use, laser cutting/engraving. Naming the specific use case a visitor searched for (which we already do per landing page) matches what buyers expect to see.  
- **"Get Best Price" / quick-response CTA pattern:** Competitors use soft CTAs like "Get Best Price" or "Have a requirement? Get Best Quote" rather than showing a fixed price. Our form CTA copy already follows this pattern — keep it that way instead of showing numbers.  
- **Bulk/custom order framing:** Competitors invite bulk and custom-size enquiries directly in the CTA ("Request bulk pricing, custom sizes, or delivery options today"). Worth mirroring this phrasing style in our form micro-copy.  
- **Response speed as a trust signal:** Several listings emphasize fast response to enquiries. If Shree Khodiyar can commit to a response time (e.g. "We respond within X hours"), that's a strong, low-cost trust element to add near the form.

None of this involves showing prices — it's about matching buyer expectations for legitimacy and range, which is a gap Shree Khodiyar can close with a more premium, less "IndiaMART-catalogue-looking" page.

---

## 4\. Per-Page Content Spec

### 4.1 `/wholesale` — Wholesale / High-Intent Page

**Title tag:** `Acrylic Sheet Wholesale Supplier | Direct Import – Shree Khodiyar Plastic` **Meta description:** `Buy acrylic sheets wholesale direct from importer. 15-20% lower than market, all thickness 2mm-20mm, virgin material guarantee. Free sample. Get a quote.`

**H1 (must match ad headline):** `Acrylic Sheet Direct Import — Wholesale` **Sub-headline:** `15–20% Lower Than Market | Gujarat Stock | 100% Virgin Material Guarantee`

**Hero CTA button:** `Get Wholesale Price List` (opens/scrolls to lead form)

**Supporting sections:**

- Why buy direct: direct import, no middleman markup  
- Product range: all thickness 2mm–20mm, color/finish options (transparent, colored, opaque, MoP/mirror finish, fluorescent — see Section 3.5 for why this matters)  
- Trust bar: "200+ Happy Customers" · "No Middleman Markup" · "Free Sample Available"  
- Delivery: fast delivery across Gujarat

---

### 4.2 `/ahmedabad` — Location Page

**Title tag:** `Acrylic Sheet Supplier in Ahmedabad | Same-Day Delivery – Shree Khodiyar Plastic` **Meta description:** `Ahmedabad's leading acrylic sheet supplier. Odhav-area warehouse, same-day delivery across Ahmedabad, direct import at wholesale rates. Request a quote today.`

**H1 (must match ad headline):** `Acrylic Sheet Supplier Ahmedabad` **Sub-headline:** `Odhav Area | Same-Day Delivery Available | Direct Import, Competitive Wholesale Rates`

**Hero CTA button:** `Check Availability & Get Quote`

**Supporting sections:**

- Local trust: "Gujarat's Largest Acrylic Stock," warehouse visit option \+ directions/map embed  
- Delivery promise: free delivery in Ahmedabad, same-day where possible  
- All thickness & colors available

---

### 4.3 `/laser-cutting` — Application-Specific Page

**Title tag:** `Acrylic Sheets for Laser Cutting | Clean Cuts, No Yellowing – Shree Khodiyar Plastic` **Meta description:** `Premium virgin acrylic sheets built for laser cutting — clean cuts, no yellowing, wholesale rates for laser cutting businesses. Bulk discounts. Get a quote.`

**H1 (must match ad headline):** `Acrylic Sheets for Laser Cutting` **Sub-headline:** `Clean Cuts | No Yellowing | Wholesale Rates for Laser Cutting Businesses`

**Hero CTA button:** `Get Bulk Quote for Laser Cutting`

**Supporting sections:**

- Why fabricators choose this material: 100% virgin PMMA, consistent quality, clean edge cuts  
- Bulk/credit terms for regular customers  
- Call-for-quote micro-copy near CTA

---

## 5\. Shared Components (all 3 pages)

### Header

- Logo/business name, click-to-call phone number (sticky on mobile), WhatsApp icon button

### Trust strip (below hero, all pages)

Short row of badges/icons: `200+ Customers` · `Direct Import` · `Virgin Material Guarantee` · `Free Sample` · `We Respond Within [X Hours]` — confirm the exact response-time commitment with the client before build; keep it realistic since it'll be tested by every lead.

### Lead Form (see Section 6 — identical across all 3 pages)

### FAQ section (optional but helps dwell time / relevance)

3–5 short Q\&As, e.g. "What thickness do you stock?", "Do you offer free samples?", "Do you deliver outside Ahmedabad?", "Do you offer credit terms?"

### Footer

Business name, warehouse address, phone, WhatsApp number, service areas list (Ahmedabad, Surat, Vadodara, Gujarat), simple site links. No pricing anywhere.

### Sticky mobile bar

Persistent bottom bar on mobile with two buttons: `Call Now` and `WhatsApp Us` — this matters a lot for B2B mobile conversion.

---

## 6\. Lead Generation Form Spec

This is the primary conversion action. Keep it short — every extra field drops conversion rate on paid traffic.

**Fields:** | Field | Type | Required | Notes | |---|---|---|---| | Full Name | Text | Yes | | | Phone Number | Tel | Yes | Add basic pattern validation for 10-digit Indian mobile numbers | | Business Name | Text | Yes | | | City | Dropdown | Yes | Options: Ahmedabad, Surat, Vadodara, Other | | Monthly Requirement | Dropdown | Yes | Options: `<20 sheets`, `20–50 sheets`, `50–100 sheets`, `100+ sheets` | | Message / Requirement details | Textarea | No | Optional free-text |

**Form behavior:**

- Single-step form (no multi-step wizard — adds friction for paid traffic)  
- Submit button copy should match page CTA (e.g. "Get Wholesale Price List")  
- Add a short response-time line directly under the form (e.g. "We respond within \[X hours\]") — this is a trust signal buyers on IndiaMART/TradeIndia are used to seeing; confirm the real number with the client first  
- On submit: show inline success state ("Thanks\! We'll call you within a few hours.") — do not hard-redirect away from page unless a dedicated thank-you page is being used for conversion tracking (recommended — see Section 7\)  
- Also show a secondary "or WhatsApp us directly" option next to the form with a click-to-chat WhatsApp link pre-filled with a generic message like "Hi, I'm interested in acrylic sheets."  
- Mobile-first: large tappable fields, numeric keyboard for phone field

---

## 7\. Tracking & Analytics (required for ad optimization)

- **Google Analytics 4**: page views \+ custom event on form submit (`generate_lead`) and on WhatsApp click (`whatsapp_click`) and on phone click (`phone_click`)  
- **Google Ads conversion tracking**: install the Google Ads conversion tag/snippet; fire conversion on successful form submit (ideally via a dedicated `/thank-you` page redirect after submit, since that's the cleanest way to fire a Google Ads conversion tag)  
- Add a `/thank-you` route (simple, on-brand, "We've received your enquiry" \+ a WhatsApp fallback link) that the form redirects to after successful submission  
- Ensure all three landing pages point their conversion events to the same GA4 property / same Google Ads conversion action so we can compare performance by ad group

---

## 8\. Technical Requirements

- **Framework:** Next.js (matches agency's standard stack — scaffold in Lovable, then refine in Claude Code)  
- **Responsive:** Mobile-first, fully responsive (majority of B2B search traffic in this niche is mobile)  
- **Performance:** Optimize images (WebP), lazy-load below-the-fold sections, target sub-3-second load on mobile — page speed directly affects Quality Score  
- **Structured data:** Add `LocalBusiness` schema markup (name, address, phone, service area) to help local relevance  
- **Consistent NAP:** Name / Address / Phone must be identical across all three pages and match Google Business Profile exactly  
- **No unrelated navigation:** Keep top nav minimal (logo \+ phone/WhatsApp only) — this is a paid-traffic landing page, not the main company website. Avoid links that let visitors wander off before converting.  
- **Accessibility basics:** Proper alt text on images, sufficient color contrast, semantic heading structure (single H1 per page)

---

## 9\. What NOT to Include

- No pricing, service fees, ad budgets, or commercial terms of any kind  
- No credit terms / credit period — this is not being offered  
- No mention of China, or any other import origin — say "direct import" only  
- No mention of the marketing agency or campaign management details — this is the client's own business page  
- No generic stock-photo look — use real client photos/video per Section 10

---

## 10\. Photos & Video Guidance

**Photos — yes, definitely use real client photos, not stock:**

- Warehouse/stock shots: stacked sheets showing depth of inventory (reinforces "Gujarat's largest acrylic stock" claim)  
- Close-up shots of sheet edges/colors — buyers are visually evaluating material quality  
- Color/finish range laid out (ties directly to the variant-naming point in Section 3.5)  
- Loading/dispatch activity (ties into the video point below)  
- If available: a genuine team/owner photo near the contact section — small trust boost for a B2B buyer who's about to hand over money

**Video — yes, use the truck-unloading footage, but placed deliberately:**

- Best use: a short (10–15 sec), muted, looping, compressed clip (WebM/MP4, heavily optimized) embedded in the "why buy from us" / stock-availability section — not autoplaying full-screen in the hero, since large hero video will hurt mobile page speed and directly hurt Quality Score.  
- Alternative/better for performance: extract 3–4 strong freeze-frames from the video as photos for the page, and save the actual video file for Meta/Instagram ads and WhatsApp catalogue sharing — it works better as social proof content in those channels than as an embedded page asset.  
- If it's embedded on the page, lazy-load it below the fold and keep it silent/no-autoplay-with-sound, with a simple play button — never force autoplay with sound.  
- Caption idea (no numbers/prices): "Bulk stock, dispatched fast" — reinforces the same-day/fast-delivery claim visually.

**Notes on the specific assets provided (client photo \+ 2 videos):**

- The photo (stock stacked in a container, team member for scale) is strong proof content. Before use: crop tighter to remove the visible shipping-container ID markings near the top of the frame (avoid anything that visually implies a specific import origin), and crop/clone out the phone visible in the bottom-right corner. Light color/contrast grading is fine to make it feel polished; avoid over-editing to the point it looks staged.  
- The two videos are portrait orientation (\~20–30 sec each) — good length, but don't force them into a wide desktop hero. Use a centered vertical player or phone-mockup-style card on desktop, and full-width on mobile. These work well repurposed for Instagram Reels/WhatsApp status too, exactly as discussed.

---

## 11\. Suggested Build Order

1. Scaffold shared layout, header, footer, sticky mobile bar, and lead form component in Lovable  
2. Build `/wholesale` first (primary ad group, highest budget share) — validate design direction with the team  
3. Duplicate layout for `/ahmedabad` and `/laser-cutting`, swap hero \+ supporting content per Section 4  
4. Add `/thank-you` page  
5. Wire up GA4 \+ Google Ads conversion tag \+ WhatsApp click-to-chat links  
6. Move into Claude Code for QA pass: mobile responsiveness, form validation, page speed check, schema markup, final copy proofread against Section 4 (headline word-for-word match is critical)  
7. Final review against the "What NOT to Include" checklist before handoff

