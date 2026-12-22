# RABWA Tennis Camp — website

Static site for a two-week high-performance tennis camp in 6th of October City, Giza, Egypt.
Camp dates: **27–31 December 2026** and **3–7 January 2027** (Sunday–Thursday, rest Friday and Saturday).
Head coach: **Walid Mazen**.

No build step, no framework, no dependencies to install. Open `index.html` and it works.

---

## Pages

| File | What it does |
|---|---|
| `index.html` | Home — positioning, the two groups, why-this-camp, price snapshots |
| `program.html` | Training volumes vs published guidance, both group programmes, intensity distribution, 3-court capacity model |
| `schedule.html` | Full 10-day calendar for both groups + daily timetables |
| `coaches.html` | Head coach, team roles, what the camp promises on court |
| `pricing.html` | Fees, deposit, payment methods for Egypt, refund policy, cost-per-hour comparison |
| `register.html` | Registration form → composes a WhatsApp message (**no server, no payment on site**) |
| `faq.html` | 16 questions, with FAQPage structured data for Google |
| `contact.html` | WhatsApp / email / location, quick message builder |
| `legal.html` | Privacy notice, terms, waiver summary (draft — needs a lawyer's eye) |
| `assets/style.css` | The whole design system, CSS variables at the top |
| `assets/app.js` | Nav toggle, form → WhatsApp, price calculation |

---

## Before launch — replace these

1. **Photos.** The 10 photos now on the site (`assets/img/*.webp`) are **AI-generated concept images** supplied as visual placeholders — not real camp photos. Replace them with real photos of the camp (same filenames, 1600px wide, WebP) before launch; the mapping is in the Photos section below. The 1200×630 `assets/og.png` link preview is still a rendered placeholder card.
2. **Venue.** Real club name, gate and Google Maps link on `contact.html` — it must match the Google Business Profile exactly.
3. **Coach profile.** `coaches.html` needs real certifications (ITF / USPTA / PTR level), years coaching and playing history. This is the block parents check hardest.
4. **Email address.** Still `info@rabwacamp.com` — change if the camp uses a different one.
5. **Legal page.** Legal entity, commercial registration number, and an **Arabic** version of the privacy notice — required under Egyptian PDPL, not optional.
6. **Test the form end to end** on a real phone: submit → WhatsApp opens → message contains every field → price is correct.

### Done and live

- **WhatsApp / phone:** `+20 110 366 0450` (`201103660450`) in every footer, the sticky bar, and `CAMP_WA` in `assets/app.js`.
- **Prices:** weekly only, no daily rates published. A 10% discount is built in: adults 4,320/week on 5 days (standard 4,800) or 2,916/week on 3 days (standard 3,240); juniors 2,268/week on 3 days (standard 2,520) or 3,348/week on 5 days (standard 3,720). **Booking both weeks (5-day or 3-day) takes a further 10% off the two-week total**, rounded to the pound: adults 7,776 (5 days) or 5,249 (3 days); juniors 6,026 (5 days) or 4,082 (3 days).
- **Meals:** healthy meals included for the adult group; juniors bring a snack.

## Photos

All images live in `assets/img/` as WebP (82 quality, max 1280 px wide, ~1.5 MB total).

| File | Used on | Shows |
|---|---|---|
| `courts-aerial.webp` | `index.html` gallery (wide) | Aerial of five clay courts |
| `analysis-bench.webp` | `index.html` gallery | Coach and player reviewing a tablet on a bench |
| `match-clay.webp` | `index.html` gallery | Forehand rally on clay |
| `conditioning.webp` | `index.html` gallery | Medicine-ball throw with coach watching |
| `meal.webp` | `index.html` gallery | Lunch plate (adult group meal) |
| `gear.webp` | `index.html` gallery | Kit flat lay |
| `ball-strings.webp` | `index.html` gallery | Macro of ball on strings |
| `serve.webp` | `index.html` — "The shape of a day" | Serve on clay |
| `coach-walid.webp` | `coaches.html` | Head coach portrait (2:3) |
| `juniors-coaching.webp` | `program.html` — Sources panel | Coach briefing with two juniors |

Gallery captions are in `index.html`; image boxes use CSS `aspect-ratio` + `object-fit: cover`, so replacement files can be any orientation, though 4:3, 16:9 (aerial) and 2:3 (portrait) need the least cropping.

## Where the prices live (two places, both must match)

| Place | What |
|---|---|
| `pricing.html` | the rate card table, the three headline cards, and the cost-per-hour table |
| `assets/app.js` | the `PLANS` object — `weekly` (what is charged) and `standard` (list price before the 10% discount); `TWO_WEEK` = the extra 10% when both weeks are booked |

The calculator multiplies `weekly × weeks`, and for 2 weeks applies the extra 10% (`Math.round(weekly × 2 × 0.9)`). Nothing on the site publishes a daily rate. The site never states how many coaches are on court, and no camp week is longer than 5 days.

## Local preview

```bash
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Hosted on GitHub Pages from the `main` branch root — push and it rebuilds.

```bash
git add -A && git commit -m "Update site" && git push
```

Any static host works the same way (Cloudflare Pages, Netlify, Vercel). Cloudflare Pages is the cheapest good option for a business site: unlimited free bandwidth, free HTTPS, free custom domain.

---

## Registration model

Deliberately no backend:

1. The form validates in the browser.
2. On submit it builds a plain-text message and opens `https://wa.me/<number>?text=...`.
3. Nothing is stored anywhere — no database, no consent-log server, no third-party booking fee.

**Limitation to know about:** because nothing is stored, you have no automatic consent log or backup of registrations. The WhatsApp message is the record. If you need a proper consent register (recommended once you exceed roughly 60 registrations a season), point the form at a Google Form or Tally form as well, or add a tiny serverless function — ask and it can be added.

## Payments

No card form on the site. Deposit is paid by InstaPay, bank transfer, cash, or a Paymob payment link sent on request.

- InstaPay (bank transfer app): parent pays max EGP 20 per transfer.
- Paymob / Kashier card link: **2.75% + EGP 3** per transaction, no monthly fee.
- PayTabs Egypt: **2.5% + EGP 2**, cheapest published rate.
- Stripe does not onboard Egyptian businesses — do not plan around it.

## Docs

- `docs/TRAINING-PROGRAM.md` — the coaching document behind `program.html`: load assessment, revised timetables, 10-day calendars, court allocation, junior safety, sources.
- `docs/RESEARCH.md` — market/tech/legal research for the site itself.
- `docs/CONTENT-INTAKE.md` — what to collect from the camp owner.

## Notes on the build

- Vanilla HTML/CSS/JS. No framework, so nothing to patch or upgrade.
- System fallback fonts if Google Fonts is blocked (the site stays readable).
- Mobile sticky CTA bar under 620px.
- Palette: court-night ink `#0B1220`, paper `#F5F2EA`, optic ball `#D8F32A`, clay `#B5502E`.
- Accessibility: skip link, 48px minimum tap targets, visible focus rings, labelled form fields, `prefers-reduced-motion` not currently needed (no animation beyond a 2px hover shift).
