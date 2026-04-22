# Momo — Mascot Artist Brief

Self-contained brief. A designer should be able to produce all six variants from this alone. For brand context and tone, see [DESIGN-GUIDE.md](../../../DESIGN-GUIDE.md).

---

## Shared constraints (apply to every variant)

### Format & canvas

- 1024×1024 px PNG with transparency (source) → WebP for the repo.
- Character contained within a centered 900×900 safe area so corner-anchored UI placements never clip.

### Character consistency

- **Same Momo across all frames.** Head size, body proportions, ear position, eye spacing, fur-tuft silhouette, belly-patch shape identical. Flipping between any two frames should read as "the monkey moved", not "a different monkey".
- **Camera:** straight-on front view, eye-level. No dramatic perspective shifts.
- **Scale:** character occupies ~70–80% of canvas height. No variant noticeably bigger or smaller.
- **Baseline:** character's feet (or keyboard-bottom) sit at y ≈ 880 in all frames. Keeps placements stable when variants swap in the UI.

### Keyboard rule

- Every variant includes the rainbow keyboard at the bottom of the frame as a ground-plane element. Momo sits/stands behind it. Keyboard stays same size, same position, same angle across all variants — it is the visual anchor.
- Exception: `dance` may shrink or tilt the keyboard playfully at Momo's feet, since success is the one screen where Momo celebrates freely.
- The keyboard is always part of the static image. CSS animation moves the **entire image** (Momo + keyboard together) — the keyboard never stays fixed while Momo moves independently.

### Palette

- Body purple: `hsl(262 60% 55%)` ≈ `#8B5CBF`
- Lighter fur / cheek blush / belly patch: `hsl(262 70% 92%)` ≈ `#E6DAF4`
- Eyes / outlines: `hsl(248 35% 22%)` ≈ `#25244C` — **never pure black**
- Mouth / inner ear / shading: darker purple `hsl(262 50% 40%)` ≈ `#604490`
- Optional accent (one per frame max): sunshine `#FFC13D` or mint `#5BC79A`
- **No red anywhere** — not on tongue, cheeks, or keyboard. Coral is reserved for UI error feedback only.
- **Max 4 hues per frame** (purple body + cream/white highlights + ink features + at most one accent).

### Expression rules

- Eyes: big, warm, filled-circle pupils with catch-light in top-left.
- No angry, sad, disappointed, or lecturing expression ever. Worst = mild playful "oops".
- No text, letters, speech bubbles, or numbers on the mascot (kid-facing = wordless). Exception: the "+" on the sign variant's placard.

### Style match

- All variants must read as the same character. If redrawn, update all six variants together so the brand stays coherent.

---

## Variant 1: `idle`

**Filename:** `idle.webp`
**Used in:** home screen (hero, between waves), game screen (below letters, default state), login (hero).
**Pose:** Momo sits behind the keyboard. Both hands rest gently on the keyboard's top edge — relaxed, not wrapped around it (hands must look like they could lift off, so swapping to other variants doesn't create an "arm untangling" visual hiccup). Slight lean forward, shoulders relaxed.
**Face:** Soft closed-mouth smile. Eyes open, looking at viewer. Ears relaxed.
**Emotional register:** "I'm here with you, no pressure."
**Motion in UI:** gentle vertical bob applied via CSS. Art is static; motion is code.

## Variant 2: `wave`

**Filename:** `wave.webp`
**Used in:** home screen (on load + periodic idle).
**Pose:** Same baseline as idle (keyboard at bottom, body behind it). **Right hand raised high, palm open, fingers slightly splayed, waving.** Left hand still resting on keyboard. Slight head tilt toward raised hand.
**Face:** Bigger open-mouth smile, tongue visible (purple-dark `#604490`, not red). Eyes squinted-happy or wide-friendly — artist's choice, must read as warm greeting.
**Emotional register:** "Hi! Glad you're back!"
**Motion in UI:** brief rotation wobble applied via CSS, then reverts to idle. The wave "motion" is implied by the raised-hand pose; CSS doesn't animate the hand separately.
**Watch out:** raised hand adds height — keep inside 900×900 safe area.

## Variant 3: `cheer`

**Filename:** `cheer.webp`
**Used in:** game screen, shown briefly on each correct letter press, then reverts to idle.
**Pose:** Momo mid-celebration behind the keyboard. **Both arms up, elbows bent, hands open in a small "yay" gesture** either side of the head. Momo's body can lean back slightly to sell excitement. Ears lifted. **Keyboard stays in its usual position** — Momo's hands have simply lifted off it.
**Face:** Wide open-mouth smile, tongue visible, eyes closed in happy squint or wide with big highlights. Cheek blush at `#E6DAF4`.
**Emotional register:** "You got it!"
**Motion in UI:** simple image swap from idle, no transition animation. The pose change alone communicates the celebration.
**Watch out:** this variant is only visible for a blink. The celebratory pose must read instantly — no subtlety.

## Variant 4: `peek`

**Filename:** `peek.webp`
**Used in:** game screen on wrong keystroke, shown briefly, then reverts to idle.
**Pose:** Same baseline as idle (keyboard at bottom). **Both hands raised and loosely covering the eyes**, fingers slightly splayed so **one eye peeks through a gap** (keeps Momo visible and non-threatening). Shoulders scrunched up a tiny bit. Hands have lifted off keyboard.
**Face:** Small rounded "o" mouth or tiny sideways smile. The visible peeking eye has a raised brow — curious, not scared. **No frown. No tears. No furrowed brows.**
**Emotional register:** "Oopsie!" — think peekaboo, not disappointment. The "forgiveness by default" brand pillar hinges on this frame.
**Motion in UI:** simple image swap. No bouncing or shaking.
**Watch out:** hardest variant to nail emotionally. If it drifts toward "sad" or "scolding", the brand pillar breaks. Err goofy/playful over apologetic.

## Variant 5: `dance`

**Filename:** `dance.webp`
**Used in:** success screen, loops continuously.
**Pose:** Momo dancing — knees bent, body twisted slightly, **one arm up, one arm out to the side**. Keyboard may be shrunk and tilted playfully at Momo's feet (this is the one frame where keyboard can break its usual static position — Momo is celebrating, not typing).
**Face:** Biggest smile of the set. Open mouth, tongue, closed-squint happy eyes. Optional: one tiny sparkle accent (sunshine `#FFC13D` OR mint `#5BC79A`, not both — sparkles in the UI add their own colors).
**Emotional register:** "We did it!!"
**Motion in UI:** looping rotate + scale dance applied via CSS.

## Variant 6: `sign`

**Filename:** `sign.webp`
**Used in:** configure screen, friend tiles without an uploaded image.
**Pose:** Momo in baseline stance behind keyboard. Instead of resting hands on keyboard, **both hands hold up a small rounded placard in front of chest**. Placard: white (`#FFFFFF`) rounded square (~320×320 px within frame, corners matching card radius), bordered in ink (`#25244C`) at 2 px, with a large centered ink "+" glyph.
**Face:** Inquisitive, eyebrows slightly raised, small closed smile. Optional head tilt.
**Emotional register:** "Want to add someone?"
**Motion in UI:** same gentle float as idle.
**Watch out:** the "+" is the one exception to "no text on mascot" — it's a universal icon.
