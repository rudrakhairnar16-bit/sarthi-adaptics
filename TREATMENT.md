# TREATMENT — Sarthi: "The Silent Morning" (Colored-Pencil Science Edition)

**App:** Sarthi — Elderly Medication Companion  
**Tagline:** "From Missed Dose to Resolved Barrier"  
**Style:** Colored-Pencil Science Illustration (lemo-opuscar)  
**Language:** English  
**Length:** ~60 seconds  
**Project folder:** `sarthi-readme-video/`  
**Style reference:** `styles/colored-pencil/STYLE.md`

---

## Emotional Arc

**Warmth → Fear → Silence → Alarm → Action → Relief → Trust**

Kamla Ben’s routine is loving and familiar. Then one morning, fear replaces habit. She skips her BP pill because of dizziness. No alarm knows why. She waits alone. The soil below goes blank. Then Sarthi asks *why*, Rahul acts, and the barrier is drawn back into view — resolved. She is not alone.

---

## Visual Metaphor (Cutaway = The Hidden Barrier)

- **Above ground:** Kamla Ben’s kitchen — the kettle, the window, her chair, the morning light.
- **Below ground (cut face):** the soil holds what alarms cannot see — fear, dizziness, cost, swallowing trouble. Buried, invisible, growing.
- **The pill:** a structure in the soil. When missed, it stays blank white paper — empty, unfinished.
- **Rahul:** a white pencil grain traveling down from the city into the village soil, through the earth, to the pill.
- **Resolution:** four pencil layers coloring the barrier stroke by stroke — no longer hidden.

---

## Shot-by-Shot Storyboard

| # | Shot | Style Move | What Happens | Text |
|---|------|-----------|-------------|------|
| 1 | **The Familiar Morning** | Blank half — landscape finished above, soil untouched below | Kamla Ben pours tea. Sunlight. A cat on her lap. Peaceful. Below, blank paper. | Every morning |
| 2 | **The Pill She Didn’t Take** | Focus by drawing — pill structure faint, one wash only, not fully drawn | The pill in the soil is pale, half-colored. She looks at it, pushes it away. Fear. | She didn't take it |
| 3 | **The Dizziness** | Magnifier in — circle grows, fills frame with the fear pit | Close-up underground: a knot of dizziness in the soil. A label tag: "Dizzy again." | Dizzy again |
| 4 | **The Long Wait** | Horizon sink — camera drops deeper; silence in the drawing, no grain moves | Hours pass. No sound of footsteps. The pill stays blank. She waits alone. No one knows. | No one knew |
| 5 | **Sarthi Asks Why** | Magnifier in again — tighter on the blank pill | Text appears on a paper tag: "Why was it missed?" The four layers begin to arrive over the fear pit. | Why was it missed? |
| 6 | **Rahul’s Thread** | Grain on a thread — white pencil grain leaves a distant house, trucks across soil, camera follows | Rahul’s phone buzzes. A white grain leaves his city apartment, travels down roads, through earth, straight to the buried pill. | Rahul got the alert |
| 7 | **The Call** | Focus by drawing — Rahul’s face drawn fully, four layers firm; background stays light wash | Rahul speaks into the phone. Kamla Ben answers, tearful but calm. "I'm here, Maa." | I'm here, Maa |
| 8 | **The Next Morning** | Horizon sweep — soil colored fresh left-to-right; the pill is now fully colored, four layers | Sunlight again. She pours tea. She takes the pill. Below, the soil is whole — no blank spaces. | She took it today |
| 9 | **The Plate** | Final wide cutaway — everything drawn; "Sarthi" penciled across the sky | Complete scene: kitchen above, resolved soil below. Title written in pencil stroke by stroke. | Sarthi — From missed dose to resolved barrier |

---

## Sound Palette (per STYLE.md §7)

- **Morning:** kettle whistle, distant birds, light wind  
- **Fear:** dry crackle on soil, graphite scratch (high, thin)  
- **Silence:** near silence — only a low earth tone, no footsteps  
- **Alert:** phone buzz (wooden "tock"), then grain rolling  
- **Call:** Rahul’s voice warm, close-miked; Kamla Ben’s breath steadier  
- **Resolution:** nylon guitar + flute + kalimba, gentle and resolving  
- **Ending:** score lifts, narrator speaks over quiet room tone

---

## Narration Script (English)

> "Every morning, Kamla Ben took her medicine.  
> One morning, she didn't.  
> She was afraid. The pill made her dizzy.  
> She waited.  
> Hours passed.  
> No one knew.  
> Sarthi asked: why?  
> Rahul got the alert.  
> He called. 'I'm here, Maa.'  
> The next morning, she took her pill.  
> She knew — someone was looking after her.  
> Sarthi. From missed dose to resolved barrier."

---

## How to Build This Video

From the lemo-opuscar library root (`C:\Users\Rudra\lemo-opuscar`):

```bash
# 1. Create project folder (lowercase, no spaces)
mkdir sarthi-readme-video

# 2. Copy style assets (not the story) into the project folder
cp -r styles/colored-pencil/* sarthi-readme-video/

# 3. This TREATMENT.md goes in the project folder
cp TREATMENT.md sarthi-readme-video/

# 4. Install core dependencies (first time, takes a few minutes)
sh scripts/setup.sh deps

# 5. Render style frames to check against STYLE.md
cd sarthi-readme-video
node ../core/render/still.mjs sarthi-readme-video 1.5 3

# 6. Produce: Voice → Score → Animation → Mix → Render
# (follow TECHNIQUE.md §5 for the full pipeline)
```

---

## Style Pitfalls to Avoid (STYLE.md §9)

- No glow, no bloom, no depth-of-field blur, no drop shadows on type
- One label per shot only — no worksheet clutter
- Hatching must stick to surfaces (anchor coordinates), not swim across the screen
- No blank paper waiting more than ~1 second without a drawing front moving
- Growing tips start already colored, never as white sticks on dark soil
- Lines thicker than ~1.5px in wide shots; finest detail only in close-ups

---

**Done.** This treatment is ready to hand to the lemo-opuscar build pipeline. The README now references `TREATMENT.md` and the Colored-Pencil Science style.