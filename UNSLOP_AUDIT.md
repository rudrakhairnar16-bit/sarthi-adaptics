# Unslop Audit — Saathi Adaptics Landing Page

**Date:** 2025-12-15
**Page:** `/` (src/app/page.tsx)
**Status:** Heavy slop — many signs across color, type, icons, copy, components, landing hero

---

## Audit — Every Sign Found

### Surfaces and Color

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 1 | Multiple colored backgrounds for workflow steps (red-100, yellow-100, blue-100, green-100, purple-100) | Hero visual narrative flow (lines 43-68), Mobile flow (71-85), Loop visualization (326-369) | One neutral surface, accent only where it means something |
| 2 | Colored emoji backgrounds (bg-red-100, bg-yellow-100, etc.) | Hero flow, Mobile flow, Loop visualization | Remove colored backgrounds, use line icons |
| 3 | Colored badges/borders for trust indicators (implicit via emoji) | Line 102-108 | Remove emoji, quiet text |
| 4 | Gradient text on headline (text-[var(--color-brand-primary)] on second line) | Line 32 | Solid primary text, accent only on one key element |
| 5 | Many near-identical colored tints for text (text-red-600, text-yellow-600, text-blue-600, text-green-600, text-purple-600) | Throughout workflow visualizations | Three text roles from one neutral ramp |
| 6 | Colored backgrounds for pillar cards (bg-[var(--color-brand-primary)]/5, bg-blue-500/5, bg-purple-500/5) | Lines 201, 243, 281 | Remove tinted backgrounds, use neutral cards |
| 7 | Colored number circles (bg-[var(--color-brand-primary)]/10, bg-blue-100, bg-purple-100) | Pillar lists (lines 226, 267, 305) | Quiet mono/secondary text, not colored circles |
| 8 | Colored status badges (bg-green-50, bg-blue-50, bg-purple-50 with colored borders) | Lines 235, 273, 314 | Neutral raised surface with hairline |
| 9 | Trust indicators with emoji (🔒, ♿, 🌐, 🛡️, 📴) | Lines 103-107 | Remove emoji, quiet text |
| 10 | Footer trust badges with emoji | Footer | Remove emoji |

### Type

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 11 | Hero headline at text-4xl lg:text-6xl with weight bold (700) | Line 29 | 400-500 weight, size for hierarchy |
| 12 | Section headings at text-3xl lg:text-4xl font-bold | Lines 117, 189, 383, 439, 516 | 400-500 weight, fewer sizes |
| 13 | Pillar titles at text-2xl font-bold | Lines 207, 249, 287 | 400-500 weight |
| 14 | Uppercase/tracked labels not found, but emoji used as labels | Throughout | Remove emoji labels |
| 15 | Too many sizes on one screen (text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl, text-4xl, text-6xl) | Throughout | A few sizes from scale |
| 16 | Numbers in mixed formats (87%, 40%, 25%, 15%, 72, 40, 3, 20px, 64px) | Problem section, Accessibility section | One format, tabular figures where needed |
| 17 | Italic used for emphasis (<em>) | Lines 121, 147, 148, 148, 211, 291, 372, 398 | Color or weight instead |

### Icons

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 18 | Emoji as nav icons/label decoration (🏆, ⏭️, 🧠, 🛡️, ✅, 👵, ❌, 🔍, 📝, 🕌, 🩺, 👁️, 🤲, 🗣️, 🛡️, 🔄, 📊, 👨‍👩‍👧, 🌐, 📱) | Throughout | One line icon set (lucide) or nothing |
| 19 | Emoji inside pills/circles (🏆 in badge, workflow steps) | Lines 24, 45, 50, 55, 60, 65, 73-77 | Plain number/text |
| 20 | Icons in many sizes and colors (w-10 h-10, w-12 h-12, w-16 h-16, w-20 h-20, text-lg, text-2xl, text-xl) | Throughout | One size (16-18px), one stroke, text role color |
| 21 | Emoji nudged off column (different box sizes) | Workflow visualizations | Same icon box width in every row |
| 22 | Sparkle ✨ for AI/Adaptics (🏆 badge, animated pulse on SOS) | Line 24, SOS button | Remove or plain icon only where it explains |

### Spacing

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 23 | Arbitrary spacing values (py-12, lg:py-20, mb-6, mb-8, mb-12, mb-16, gap-2, gap-3, gap-4, gap-6, gap-8) | Throughout | Steps on 4px scale |
| 24 | Rows in workflow with different heights/gaps | Desktop vs mobile flow | One height, one gap per list |
| 25 | Uneven padding inside sibling cards (p-6, p-4, p-3, p-8) | Problem cards, Pillar cards, Accessibility cards | One padding per card type |
| 26 | Big empty gaps above sections and cramped below | py-20 sections with mb-16 headers | Balanced rhythm (32-64 between sections) |

### Copy

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 27 | Exclamation marks in trust indicators ("Offline-first, no API key needed" - no, but "Works without internet" - no exclamation, wait...) | Actually no exclamation marks found in copy ✓ | - |
| 28 | Hype words: "cinematic", "supercharge" (not found), "revolutionize" (not found) | Page title comment | What the product actually does |
| 29 | Trailing periods on labels/buttons: "Try Elder Demo", "View Caregiver Dashboard" | Lines 91, 96 | None (already correct ✓) |
| 30 | Fake/unverified claims: "87% of missed doses" | Line 121 | Ask if real, make quiet/specific or remove |
| 31 | Greeting headline not found, but badge "Adaptics Open Innovation Hackathon Edition" | Line 25 | Remove or quiet text link if real news |
| 32 | Wordy button labels: "View Caregiver Dashboard" | Line 96 | "Caregiver Dashboard" |

### Components

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 33 | Glowing pills for counts/status (workflow step circles, pillar number circles) | Lines 45, 50, 55, 60, 65, 226, 267, 305 | Quiet mono text or keycap |
| 34 | Badge "Adaptics Open Innovation Hackathon Edition" with 🏆 | Line 23-26 | Remove or quiet text |
| 35 | Every element a full pill (rounded-full on workflow steps, pillar badges) | Throughout | Radius by size, nested radius math |
| 36 | Feature cards with emoji, bold title, vague line | Problem section (4 cards), Pillar section (3 cards), Accessibility (4 cards), Differentiation (6 cards) | Fewer features, concrete copy, line icons or none |
| 37 | Equal cards side by side, same layout | Problem grid (2x2), Pillar grid (3), Accessibility grid (2x2), Differentiation grid (3x2) | Varied widths, rhythm |
| 36 | Logo as gradient tile - not found, but brand name "Saathi" in header | Line 128 | Product name as text plus simple flat mark |

### Landing Page / Hero

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 37 | Pill badge above headline: "Adaptics Open Innovation Hackathon Edition" with 🏆 | Lines 23-26 | Remove or quiet text link |
| 38 | Headline could fit another product if swapped? "Reminders only nudge. Saathi Adaptics resolves the barrier." — Specific enough ✓ | Line 29-33 | Keep, it's specific |
| 39 | Gradient text on headline (brand color on second line) | Line 32 | Solid text |
| 40 | Everything stacked and centered (hero, narrative, CTA, trust) | Lines 19-110 | Asymmetric split or text over product view |
| 41 | Two primary buttons (Try Elder Demo, View Caregiver Dashboard) | Lines 89-98 | One primary, one secondary |
| 42 | Trust indicators row with 5 items, emoji + text | Lines 102-108 | Remove emoji, quiet text |
| 43 | Feature cards with emoji, bold title, vague line (Problem section) | Lines 125-181 | Concrete copy, line icons or none |
| 44 | Visual narrative flow with emoji circles — decorative filler | Lines 43-68 | Replace with product preview or real visual |
| 45 | No product visual in hero — only emoji workflow | Hero section | Show product preview (elder screen) |

### Visuals

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 46 | Decorative emoji circles as "visual" for workflow | Lines 43-68, 71-85, 326-369 | Product preview or one concrete metaphor |
| 47 | No real product screenshot/preview anywhere | Entire page | Build preview in code of elder/caregiver screen |
| 48 | Colored circles don't blend into page (hard edges, different colors) | Workflow visualizations | Match page background, soft mask |

### Motion

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 49 | animate-pulse on SOS button | SOSButton.tsx line 43 | Static, motion only with purpose |
| 50 | transition-all on BigButton | BigButton.tsx line 42 | Named transitions only |
| 51 | active:scale-[0.98] on BigButton | BigButton.tsx line 44 | Tiny scale down on press (0.97-0.98) - OK |
| 52 | animate-spin on loading | BigButton.tsx line 80 | Keep for loading state |

### Template Look (Post-pass check)

| # | Sign | Location | Fix |
|---|------|----------|-----|
| 53 | Pure grey page with Inter, white text, old brand color on one button | Uses CSS variables, not pure grey | Tint ramp toward world, accent from world |
| 54 | Headline would fit another product if swapped | "Reminders only nudge. Saathi Adaptics resolves the barrier." — Specific ✓ | Keep |
| 55 | Hero visual is empty box/generic picture | Emoji workflow only | Product preview in code |
| 56 | Every product getting same layout/type/palette | Uses project's design tokens | Direction chooses |

---

## Decision: Heavy Slop — Full Process Required

**Audit shows heavy slop across all categories.** The page has:
- 56 slop signs identified
- Emoji everywhere as icons
- Multiple colored backgrounds
- Stacked centered hero
- No real product visual
- Generic feature card grids

**Action:** Run full 9-pass unslop process with new direction.

---

## Direction (5 Lines)

**Product.** Saathi Adaptics is a medication companion for elders (70+) that turns every missed dose into a resolved barrier — identifying why it was missed, guiding caregiver action, and confirming resolution so the elder sees it's handled.

**Character.** calm, exact, a little warm — like a trusted family doctor's office at afternoon light

**World.** paper, ink, medicine bottles, kitchen tables, morning chai — the quiet domestic world where elders actually take medicines

**Moments.** 
1. Hero: A rendered elder's medicine card (the actual BigButton "Take My Medicine" card) rising from the bottom, showing the real interface with plausible data (Kamla Ben's Glycomet 500, Telma 40, Ecosprin 75)
2. Pillar section: One small rendered object per pillar — a tap card for Kyun Chhoda?, a doctor's note card for Doctor Ki Baat, a fasting calendar card for Vrat Planner

**Signature.** A subtle pill-shaped status dot (not a pill badge — a 6px dot) that appears on every skipped-dose reference, using the resolution color (green=resolved, amber=in-progress, red=escalated). The same dot appears in the hero medicine card on the skipped dose.

---

## Passes Plan

1. **Spacing** — 4px grid, equal gaps, balanced rhythm
2. **Color** — One warm neutral ramp, three text roles, one accent (warm amber/coral from medicine world), no colored backgrounds
3. **Icons** — Lucide line icons, 16-18px, stroke 1.5, muted text color, same box width
4. **Copy** — Specific, no hype, no emoji, one primary action
5. **Type** — Instrument Sans (warm, human) for interface, Newsreader for hero headline only, weights 400/500
6. **Layout** — Asymmetric hero (text left, product preview right), varied card widths, rhythm
7. **Details** — Nested radii, quiet stat cards, tabular numbers, signature pill dot
8. **Visuals** — Hero: rendered elder medicine card preview; Pillars: small rendered objects
9. **Motion** — Remove animate-pulse, transition-all; keep only purposeful transitions

---

Ready to apply. Shall I proceed with the full rewrite of `src/app/page.tsx`?