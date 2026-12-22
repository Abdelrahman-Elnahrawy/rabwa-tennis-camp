# RABWA Tennis Camp — Image brief and generation prompts

Twelve images fill the site. Three are wired into labelled slots; the rest are for a gallery section that should be added once they exist.

## Rules before any prompt

1. **Anything with a player in it must be a real photograph of a real camp.** AI-generated children or adults on a winter-camp page misrepresents the product, and under Egyptian PDPL (Law 151/2020) a child's image needs written guardian consent — which you can only get for real people. AI and stock are for textures, kit, food, courts, hands and over-the-shoulder frames.
2. **Consistency beats individual beauty.** Every real shoot: same time of day, same grade, same lens. Shot list below is written to be repeatable across a morning.
3. **Grade and lens are stated in every prompt** so twelve images sit together: warm neutral, slight grain, no HDR, no teal-and-orange, 35–50 mm, f/2–f/2.8, natural morning light.
4. **Deliverables:** WebP, sRGB, 80% quality, each under 180 KB. Keep a 2× master.

---

## 1. Hero — warm-up on court
**File:** `assets/hero-warmup.webp` · **Size:** 1600×1000 · **Placement:** home page, section 03 · **Must be real:** yes

```
Editorial sports photograph, early morning on an outdoor tennis court in Sheikh Zayed, Giza in late December:
a male player in his early twenties mid-serve toss, body extended, seen from a three-quarter rear angle
so the face is not the subject. Clay court surface with fresh sweep lines, low warm sun raking from
the left, long soft shadows, light haze, palm silhouettes far out of focus in the background.
Shot on 50 mm at f/2.8, 1/1000 s, natural light only, warm neutral colour grade, slight film grain,
muted greens, no HDR. Documentary sports-book feel, not an advertisement.
```

**Negative:** text, logos, watermarks, brand marks on clothing, extra limbs, distorted racket, plastic skin, oversaturated teal-orange grade, lens flare, dramatic clouds.

---

## 2. Coach briefing
**File:** `assets/coach-briefing.webp` · **Size:** 1600×1000 · **Placement:** program page, sources section · **Must be real:** yes

```
Documentary photograph of a tennis coach on court at mid-morning, holding a clipboard and pointing at
a small tactical diagram, two teenage players listening with rackets resting on their shoulders.
Over-the-shoulder framing so faces are secondary. Three outdoor courts visible behind them, one group
training on the far court. Soft overcast Cairo-area winter light, neutral shadows, warm neutral grade,
35 mm at f/4, slight grain, unposed, reportage style.
```

**Negative:** stock-photo smiles at camera, posed handshake, clip-art diagrams, text on the clipboard legible, logos, HDR, heavy vignette.

---

## 3. Head coach portrait
**File:** `assets/coach-portrait.webp` · **Size:** 900×1200 (3:4) · **Placement:** coaches page · **Must be real:** yes

```
Environmental portrait of a male tennis coach in his forties, standing on a clay court, arms relaxed,
racket held loosely at his side, looking directly at the camera with a calm, direct expression.
Waist-up, subject on the right third of the frame, court and net falling out of focus to the left.
Late-morning side light, soft shadow side, warm neutral grade, 85 mm at f/2, shallow depth of field,
slight grain. Clean, honest, no smile-for-the-camera performance.
```

**Negative:** studio backdrop, formal suit, heavy retouching, smiling catalogue pose, logos, text, HDR.

---

## 4. Social share card (OG)
**File:** `assets/og.png` · **Size:** 1200×630 · **Placement:** link previews on WhatsApp / Facebook / X · **Must be real:** no — make it graphically

Do not prompt a model for this one. It is typography plus court lines on the ink background (`#0B1220`) with the optic-ball accent (`#D8F32A`): the camp name, "TEN DAYS. TWO GROUPS. ONE STANDARD.", the dates, and three thin vertical court lines. Generate it from `assets/og-source.html` by rendering that page at exactly 1200×630. Text in an AI image is always wrong.

---

## 5. Junior drill line
**File:** `assets/juniors-drill.webp` · **Size:** 1200×900 · **Placement:** gallery / home page proof · **Must be real:** yes (guardian consent required)

```
Documentary sports photograph of a junior tennis session: four children aged nine to eleven in a drill
line across a court, mid-side-step, rackets ready, one coach feeding balls from a basket at the net.
Shoot from behind and slightly above the line so faces are not identifiable. Bright but soft winter
morning light, hard-court blue surface, orange training cones, warm neutral grade, 35 mm at f/2.8,
slight grain, energetic and unposed.
```

**Negative:** children looking at camera, posed group photo, school-uniform formality, logos, text, oversaturation, AI-looking faces.

---

## 6. Three-court overview
**File:** `assets/courts-overview.webp` · **Size:** 1600×900 · **Placement:** program page, capacity section · **Must be real:** no (drone stock is fine)

```
Aerial drone photograph at golden hour of three adjacent outdoor tennis courts, two clay and one hard,
with a small group of players mid-session on each. Long shadows, crisp court lines, green perimeter
planting, a low clubhouse roof at the edge of frame. Slightly off-vertical, 24 mm equivalent,
natural warm light, neutral grade, no HDR, no tilt-shift, documentary rather than glossy real-estate.
```

**Negative:** resort-postcard look, empty courts, infinity pools, palm-heavy tourism clichés, text, watermarks, HDR.

---

## 7. Match play
**File:** `assets/match-play.webp` · **Size:** 1200×900 · **Placement:** gallery · **Must be real:** yes

```
Action photograph of a competitive point on a clay court: a player sliding into a wide forehand,
clay spraying from the foot, ball frozen just off the strings. Shot from behind the baseline at player
height, 70 mm at f/2.8, 1/1600 s, late-morning light, warm neutral grade, dust and depth, slight grain.
Sports photojournalism, not a highlight-reel composite.
```

**Negative:** multiple balls in frame, cartoon motion blur, duplicated limbs, logos, text, oversaturated red clay, HDR.

---

## 8. Fitness block
**File:** `assets/fitness-block.webp` · **Size:** 1200×900 · **Placement:** program page, fitness content · **Must be real:** yes

```
Documentary photograph of a tennis-specific conditioning session beside the courts: a player mid
rotational medicine-ball throw against a wall, coach counting, resistance bands and a ladder on the
ground. Side light, shaded hard surface, warm neutral grade, 35 mm at f/2.8, slight grain, honest and
unposed, effort visible.
```

**Negative:** gym-bro aesthetic, bodybuilder physiques, mirrored gym, spandex advertising look, text, logos, HDR.

---

## 9. Healthy meal
**File:** `assets/meal.webp` · **Size:** 1200×800 · **Placement:** pricing page, inclusions ("healthy meals are included") · **Must be real:** no (stock or AI both fine — no people)

```
Overhead food photograph on a plain light wooden table: a simple athlete's lunch — grilled chicken,
rice, roasted vegetables, olive oil, water glass, a small bowl of dates. Natural window light from the
left, soft shadows, warm neutral grade, 50 mm at f/4, slight grain, restrained and appetising without
food-styling excess. No branding on any dish.
```

**Negative:** fast food, burgers, alcohol, restaurant table clutter, many plates, text, logos, oversaturated colours.

---

## 10. Kit flat lay
**File:** `assets/kit-flatlay.webp` · **Size:** 1200×800 · **Placement:** pricing page / FAQ "what to bring" · **Must be real:** no

```
Overhead flat lay on a warm grey concrete surface: a plain white tennis shirt, a racket with a fresh
grip, two cans of balls, a one-litre water bottle, a cap, wristbands and sunscreen. Neat, evenly spaced,
soft daylight from above, gentle shadows, warm neutral grade, 50 mm at f/8, slight grain.
Plain unbranded items only.
```

**Negative:** visible brand logos, cluttered composition, flowers, knick-knacks, text, glossy advertising sheen.

---

## 11. Detail — ball and strings
**File:** `assets/detail-strings.webp` · **Size:** 1200×1200 · **Placement:** section dividers, social tiles · **Must be real:** no

```
Extreme close-up of a tennis ball resting against racket strings, shallow depth of field, the optic
yellow felt texture and string pattern clearly readable, dark background, single soft light from the
upper left, warm neutral grade, 100 mm macro at f/2.8, fine grain. Quiet, textural, almost abstract.
```

**Negative:** motion blur, water droplets, neon lighting, text, logos, HDR.

---

## 12. Coach and player, court-side
**File:** `assets/court-side.webp` · **Size:** 1200×900 · **Placement:** gallery / "individual targets" claim · **Must be real:** yes

```
Documentary photograph courtside between points: a coach kneeling at the bench, tablet in hand,
showing a player a video frame, player leaning in with a towel round the neck. Faces partly turned away.
Late-morning shade, warm neutral grade, 50 mm at f/2, slight grain, quiet and specific rather than
inspirational.
```

**Negative:** thumbs-up, high-five stock moment, posed teaching pose, text, logos, HDR.

---

## Shot list for one real morning (covers 1, 2, 3, 5, 7, 8, 12)

- 08:30 warm-up, backlit, player from behind — item 1
- 09:15 coach briefing before sessions — items 2 and 12
- 09:45 junior drill line, from above and behind — item 5
- 11:00 live points, baseline height — item 7
- 11:50 conditioning block beside the court — item 8
- 12:15 head coach portrait, court behind, shaded — item 3

Shoot vertical variants of every frame as well — Instagram and the mobile hero both want 4:5, and re-shooting for social is what usually gets skipped.
