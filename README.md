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
| `coaches.html` | Team, court allocation of staff, coach ratios |
| `pricing.html` | Fees, deposit, payment methods for Egypt, refund policy, cost-per-hour comparison |
| `register.html` | Registration form → composes a WhatsApp message (**no server, no payment on site**) |
| `faq.html` | 16 questions, with FAQPage structured data for Google |
| `contact.html` | WhatsApp / email / location, quick message builder |
| `legal.html` | Privacy notice, terms, waiver summary (draft — needs a lawyer's eye) |
| `assets/style.css` | The whole design system, CSS variables at the top |
| `assets/app.js` | Nav toggle, form → WhatsApp, price calculation |

---

## Before launch — replace these

1. **WhatsApp number.** It appears in every page footer, the mobile sticky bar, and `CAMP_WA` in `assets/app.js` (currently `201000000000`). Find and replace `201000000000` with the real number in international format, no `+`.
2. **Phone and email.** `+20 100 000 0000` and `info@rabwacamp.com`.
3. **Prices.** `pricing.html` table **and** the `PRICES` / `WEEK_PRICES` objects in `assets/app.js` — the calculator reads from JavaScript, so both must match.
4. **Venue.** Real club name, gate, and Google Maps link on `contact.html`.
5. **Coach profile.** `coaches.html` — real certifications (ITF / USPTA / PTR level), years coaching, playing history. Parents check exactly this.
6. **Photos.** Every `.slot` block is a labelled placeholder. Replace with real images at 1600×1000 (WebP), plus a 1200×630 `assets/og.png` for link previews.
7. **Legal page.** Legal entity, commercial registration number, and an **Arabic** version of the privacy notice — required under Egyptian PDPL, not optional.
8. **Test the form end to end** on a real phone: submit → WhatsApp opens → message contains every field → price is correct.

---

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
