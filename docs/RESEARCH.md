# Tennis Camp Website — Research Dossier
Compiled 2026-12-22. Egypt-first assumptions (EGP, Paymob, WA-first), verified sources listed at the end.

---

## 1. What the site actually has to do (conversion path)

A camp site is not a brochure. It has exactly one job: **turn a parent scrolling Instagram on a phone into a filled camp slot.**

Ranked by real-world impact:

1. **Answer 6 questions in under 10 seconds**: What is it? Ages/levels? Where? When? How much? How do I sign up?
2. **Register the child** (form -> payment or deposit).
3. **Prove credibility** (coaches with certifications, court photos, parent reviews, real results).
4. **Handle the boring-but-blocking stuff**: schedule, what to bring, medical/waiver, refund policy, contact.

Industry surveys consistently rank clear information, real reviews and clear pricing as the top reasons a customer picks a business (BrightLocal 2026). Price opacity is the #1 killer for camp sites in Egypt — competitors hide fees in WhatsApp.

### Decisions to make before design (all affect structure)
| Decision | Options | Impact |
|---|---|---|
| Registration model | WhatsApp-first / form-only / form+online payment | Determines if you need a backend at all |
| Deposit vs full payment | 25-50% deposit is the local norm | Determines payment page copy |
| Languages | AR (primary) + EN, or EN only | AR needs full RTL + Arabic privacy notice |
| Seasonality | One summer camp vs year-round academy + camps | One-off landing vs full site with blog |

---

## 2. Page map (minimum viable, ~7 pages)

| Page | Must contain |
|---|---|
| **Home** | Headline "Tennis camp in [area] for ages X–Y", next camp dates, price-from, one primary CTA (Register / Book a free trial), 3 trust signals (ITF/USPTA-certified coaches, X courts, X kids trained), 2–3 real reviews, map + phone above the fold on mobile |
| **Camps** (or Programs) | One card per camp type: Mini (5–8), Junior Development (9–14), Competitive/Elite (12–18), Adult clinics. Each: dates, days/week, hours, coach ratio, level, price, what's included, spots left |
| **Schedule** | Week-by-week table (week 1..N), daily rhythm (warmup, drills, match play, fitness, lunch/rest), drop-off/pickup times |
| **Coaches** | Real photos, name, certification (ITF Level I/II/III, USPTA, PTR), years coaching, playing background, one line of personality |
| **Pricing** | Price table, what's included/excluded (racket? lunch? shirt? transport?), sibling/multi-week discounts, payment plan options, deposit amount, refund/cancellation policy in full |
| **Registration** | The form (see §5) + payment method + confirmation email/WA |
| **FAQ** | 10–15 Q&A: age minimum, beginners welcome?, what to bring, rain/heat policy, make-up sessions, refunds, parking, parent watching, phone policy, safety/medical |
| **Contact** | WhatsApp button (primary in Egypt), phone tel: link, email, address + Google Map embed, hours, response time |
| **Legal** | Privacy notice (Arabic required), terms, media/photo consent, liability waiver, cancellation policy |
| **Optional but high ROI** | Gallery, Coaches' blog/"5 drills for U10", Testimonials page, "Book a free trial session" landing for IG ads |

---

## 3. Everything you must collect before building (content intake)

Fill this before a line of code — 80% of project delays are missing content, not missing code.

**Business facts**
- Official name (EN + AR), tagline, logo files (SVG/PNG), brand colors if they exist
- Legal entity name + commercial registration no. (Egyptian law: must appear on site)
- Address with landmark, Google Maps pin, service area
- Phone/WhatsApp number, email, working hours, response-time promise
- Social links (IG is the main channel for camps in Egypt)

**Program facts**
- Camp types + ages + levels + max capacity per group
- Exact dates (start/end per week) and daily hours
- Coach:player ratio, number of courts, surface (clay/hard), indoor/outdoor
- Prices per camp/week, deposit %, early-bird discount, sibling discount
- What's included/excluded (racket rental, balls, shirt, lunch, transport)
- Payment methods accepted (cash / bank transfer / InstaPay / Vodafone Cash / card)
- Refund + cancellation + make-up session policy (written, exact)

**Coaches**
- Name, photo (real, high-res, consistent), certifications + issuing body, years experience, achievements

**Proof**
- 8–15 court/action photos (real, horizontal + vertical for IG/OG images), 1 short video if possible
- 3–6 real parent reviews with first name + child's age + permission to publish (Egypt PDPL + FTC-style rules: never invent reviews)
- Any tournament results / alumni placements

**Legal documents**
- Liability waiver (parent/guardian signature)
- Medical consent + allergy/emergency contact section
- Photo/video consent (separate, opt-out capable)
- Privacy notice in Arabic, plain language

---

## 4. Tech stack — options with real 2026 costs

| Option | Build effort | Monthly cost | Best when | Risk |
|---|---|---|---|---|
| **A. Static site (Astro/HTML+CSS) on Cloudflare Pages + Git** | Low-medium (I can build it) | $0 hosting, ~$10–12/yr domain | You want speed, zero maintenance, perfect Lighthouse, cheap | Content edits need a redeploy (or a CMS layer) |
| **B. WordPress + Elementor/block theme on shared host** | Medium | $4–15 hosting + $0–60 theme | You (or staff) want to edit text/photos yourself in a browser | Plugins = security/upkeep, often slow (Squarespace/WP score worse on PageSpeed) |
| **C. Next.js on Vercel** | Medium-high | $0–20 | Site will grow into an app (portal, accounts, payments) | Overkill for a camp brochure; JSON/React overhead for a content site |
| **D. Wix / Squarespace / Sitelas** | Very low | $16–36 | Launch in a weekend, no developer, don't care about performance | Page speed, template look, harder to customize, price creeps |

**Recommendation for this case: A (Astro or plain HTML/CSS) on Cloudflare Pages, AR/EN with RTL, with a tiny headless CMS (Decap/Keystatic) only if someone non-technical must edit.** Rationale: static assets + bandwidth are unlimited and free on Cloudflare Pages (500 builds/mo), a custom domain + HTTPS is free, and Astro ships zero JS by default so Core Web Vitals (LCP <2.5 s, INP <200 ms, CLS <0.1) are trivial to hit — which matters because camp parents search on 4G phones. Astro has built-in i18n routing (`/ar/`, `/en/`) and per-language HTML, which is exactly what Arabic-first needs.

Cost floor for option A: **domain $10–12/yr, hosting $0, SSL $0, email via existing Gmail/Google Workspace.** Total year one: roughly $12 + optional paid form/payment fees.

---

## 5. Registration + payments for Egypt (this is where most camps fail)

**Hard facts, verified:**
- **Stripe does not support Egypt-registered businesses.** Any "just use Stripe" advice is wrong without a US LLC.
- **Paymob**: 2.75% + EGP 3 per online card transaction, no monthly fee, weekly settlement. Supports cards, Meeza, mobile wallets, kiosk payments (Aman/Masary), payment links, subscriptions.
- **Kashier**: same 2.75% + EGP 3, plus 14% VAT on the fee itself (≈3.35% effective at EGP 500 tickets); settlement same-day to T+2.
- **PayTabs Egypt**: 2.5% + EGP 2 — cheapest published rate; bespoke above EGP 250k/month.
- **InstaPay** (bank transfer app, CBE-backed): user-side fee 0.1% of amount, min EGP 0.50, max EGP 20; no published merchant fee, limits EGP 70k/transfer, 120k/day, 400k/month.
- **Cash / Vodafone Cash / bank transfer** still dominate for Egyptian parents — the site must support at least "register now, pay by transfer, upload screenshot".

**Three-tier registration approach (start at tier 1, upgrade when volume justifies):**

1. **Tier 1 — zero-cost (launch this week)**: Form (Google Forms / Tally free / Jotform free) -> auto-reply with payment instructions (InstaPay handle + Vodafone Cash number + bank details) -> WhatsApp confirmation. Cost: $0. Ceiling: manual reconciliation, ~30–60 registrations/season handled fine.
2. **Tier 2 — low-code**: Tally/Jotform + **Paymob payment link** per camp/week (Paymob links need no coding; 2.75% + 3 EGP). Confirmation emails automatic. Cost: per-transaction only.
3. **Tier 3 — real camp software** (only if you run multiple camps/locations or need attendance + parent portal):
   - **Camp Network** — pay-as-you-go, 3.95%–4.95% + $0.30/transaction, $0/month, no contract.
   - **Sawyer** — $79/$219/$399 per month ($71/$189/$379 annual) + processing; aimed at kids' activity businesses; 30%/20%/15% marketplace commission if you list there.
   - **ActivityHero** — $99/yr + 1.7% + card costs ($299/yr Plus).
   - **UltraCamp** — $275/$475/$975 per month (500/1,250/3,500 individuals, then per-person overage).
   - **Regpack** — no published price, processing "as low as 1.5%", annual tiers sold via demo.
   - **CampMinder / CIRCUITREE / CampBrain** — enterprise, $2,500–$10,000+/season, quotes only. Skip.
   Note: refunds. Sawyer, ActivityHero and Jumbula keep their booking fee even on a refund — check before committing.

**Form fields that actually matter** (a bare "name + email" form loses you registrations):
Parent name, phone (WA-capable), email, child full name, DOB, age, gender, school, tennis level (never played / recreational / ranked), camp type + weeks selected, medical conditions/allergies, emergency contact, how they heard about you, waiver checkbox, photo-consent checkbox (separate), payment method choice. Auto-calculate total from week selections.

---

## 6. Legal / compliance (Egypt PDPL + camp-specific)

- **PDPL No. 151/2020**, with **Executive Regulations No. 816/2025** (in force 1 Nov 2025, one-year grace to comply).
- **Children's data = sensitive personal data.** Under 15 -> **explicit written consent from parent/guardian** (paper or electronic). 15–18 -> child or guardian consent, per Center-approved mechanism.
- **Privacy notice must be in Arabic**, plain language, easy to find — this is a legal requirement, not a nicety.
- Data minimisation: don't collect more than needed for participation; **no profiling/tracking/behavioural monitoring of children**; defined retention periods; consent logs kept (PDPC can inspect).
- Direct electronic marketing (newsletters, WhatsApp blasts) needs **prior explicit opt-in + easy opt-out**.
- Site must carry: legal entity + commercial registration, refund/cancellation policy, liability waiver, media consent, contact.
- Practical implication: the registration form must log consent with timestamp, purpose, and version of the consent text; keep it in one sheet/database.

---

## 7. SEO + local discovery

- **Google Business Profile is worth more than the website for a local camp.** Claim it, category "Tennis club / Sports school", hours, photos, weekly posts, ask every parent for a review. Camp sites routinely rank for "[city] tennis camp" off GBP + a decent site alone.
- One page per camp type and per city/area ("Tennis camp in Sheikh Zayed", "Summer tennis camp New Cairo") — each ranks on its own.
- Structured data: `SportsActivityLocation` / `LocalBusiness` + `Event` for each camp week + `FAQPage` + `Course` where applicable.
- Multiweek dates as an `Event` with startDate/endDate/offers gives free Google rich results.
- Hreflang between `/ar/` and `/en/`; Arabic content should be written by a human, not machine-translated — parents spot it instantly.
- Page weight: real photos compressed to WebP/AVIF, lazy-load gallery, target <200 KB HTML+CSS on the home page.

---

## 8. Build checklist (order of operations)

1. Domain (`.com` if free, `.com.eg` for local trust; ~$10–12/yr) + Google Workspace or alias email.
2. Brand: logo/colors (or pick a system), 1 heading font + 1 body font, AR + Latin pair (e.g. Tajawal/Cairo for AR, Inter/Söhne-like for EN).
3. Content intake filled (see `CONTENT-INTAKE.md`).
4. Static build: Home, Camps, Schedule, Coaches, Pricing, Register, FAQ, Contact, Privacy/Terms. AR + EN, RTL.
5. Registration form + auto-confirmation + WhatsApp CTA sticky bar on mobile.
6. Analytics (Cloudflare Web Analytics or Plausible — cookieless, no consent banner needed) + conversion event on form submit.
7. Google Business Profile + Search Console + sitemap + OG images (1200×630) per page.
8. Test: mobile 4G on a real phone, form submission end-to-end, Arabic rendering, currency display, tap-to-call, WhatsApp deep link.
9. Launch, then 2-week watch on form drop-off.

---

## 9. What Hermes can do for you here

- **`claude-design`** — design process + taste rules for the actual HTML build (surface-first anti-slop discipline).
- **`popular-web-designs`** — 54 real design systems to borrow a visual vocabulary from.
- **`architecture-diagram`**, **`p5js`** — visual assets if needed.
- **`pdf`** — generate the waiver / medical form / parent welcome pack as print-ready PDFs.
- **`google-workspace`** — Sheets as the registration backend, Gmail auto-replies, Calendar for camp weeks.
- **`telegram-messaging`** / WhatsApp links — registration notifications.
- **`firecrawl` deep research** — competitor teardown (Mouratoglou Palm Hills, ATA, A1 Tennis, Smash) if you want a feature-by-feature comparison.

---

## 10. Sources

- Camp software pricing: business-software.com/blog/camp-management-software; campnetwork.com/camp-registration-software-comparison; getenrops.com/post/best-camp-registration-software; regpacks.com/blog/camp-software-comparison
- Egypt payment rates: paymob.com pricing page (2.75% + EGP 3); paymentreview.com/blog/egypt-card-instapay-payment-fees-2026; sysera.tech/blog/payment-gateway-egypt; startupik.com/payment-gateways-for-startups-in-egypt
- Stripe availability: stripe.com/global; agentaos.ai/answers/which-countries-does-stripe-not-support
- Hosting: subnomic.com/compare/static-site-hosting; freecloudzone.com/articles/free-vs-paid-hosting-costs-2026; developers.cloudflare.com/pages/platform/limits
- Framework: cosmicjs.com/blog/nextjs-vs-astro; webaloha.co/astro-vs-nextjs-for-business-websites; docs.astro.build/en/guides/internationalization
- Egypt PDPL: lw.com (Egypt PDPL vs GDPR); bakermckenzie.com Egypt Important Data Protection Update; tamimi.com on Decree 816/2025
- Content/SEO checklists: americanwebguild.com/blog/small-business-website-checklist; ortha.studio/blog/small-business-website-checklist; codestaffhub.com/blog/website-content-checklist-before-launch
- Local market: mouratoglou.com/en/international/egypt-cairo/camps; jotform Advantage Tennis Egypt camp form; a1tennisacademy (New Cairo)
