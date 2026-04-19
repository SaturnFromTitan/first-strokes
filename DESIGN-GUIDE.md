# First Strokes — Design Guide & Brand Northstar

> A playful, minimal design system for a children's learning game.
> This document is the single source of truth for look, feel, and interaction.

---

## 1. Brand Identity

### 1.1 Brand essence

**First Strokes is the friendly first step into the keyboard.**
Not a school app. Not a toy. A patient, cheerful companion that celebrates every keystroke.

- **Personality:** warm, encouraging, playful, never condescending.
- **Voice (for grown-ups):** clear, calm, short sentences. Respects parents' time.
- **Voice (for kids):** mostly wordless. Celebration, not instruction.

### 1.2 Brand pillars

1. **Delight over decoration** — every flourish earns its place by making a kid smile or a parent feel safe.
2. **Tiny wins, loudly celebrated** — a single correct letter is a victory worth confetti.
3. **Nothing to read, everything to do** — on kid-facing surfaces, visuals, motion, and sound carry the UX. Adult-facing surfaces (configuration, account, legal) use text freely.
4. **Calm under the fun** — no flashing, no nagging, no dark patterns.

### 1.3 Mascot — "Momo" the Monkey

The purple monkey is the brand's face.

- **Role:** co-player, not teacher. Momo sits *with* the child, not in front of them.
- **Appearances:**
  - **Login:** large hero, floating animation.
  - **Home:** center stage above the Play + Settings button row. Waves on load (after ~2 s delay) and every ~10 s idle, with looping wiggle animation (0.9 s), then returns to idle float.
  - **Game:** below the letters. Idle float; swaps to `cheer` on correct key (~600 ms), `peek` on wrong key (~500 ms), then back to idle.
  - **Success:** center stage, dancing continuously (`mascot-dance` keyframe) with confetti + sparkles.
  - **Configure:** `sign` variant shown on friend tiles that have no uploaded image.
  - **Friend grid:** not present (kid chooses a friend, Momo waits).
- **Never:** angry, disappointed, or lecturing. Momo's worst expression is a mild "oops".

### 1.4 Mascot variant art spec (for the artist)

This section is a self-contained brief. A designer should be able to produce all six variants from this alone.

#### Shared constraints (apply to every variant)

**Format & canvas**
- 1024×1024 px PNG with transparency (source) → WebP for the repo.
- Character contained within a centered 900×900 safe area so corner-anchored UI placements never clip.

**Character consistency**
- **Same Momo across all frames.** Head size, body proportions, ear position, eye spacing, fur-tuft silhouette, belly-patch shape identical. Flipping between any two frames should read as "the monkey moved", not "a different monkey".
- **Camera:** straight-on front view, eye-level. No dramatic perspective shifts.
- **Scale:** character occupies ~70–80% of canvas height. No variant noticeably bigger or smaller.
- **Baseline:** character's feet (or keyboard-bottom) sit at y ≈ 880 in all frames. Keeps placements stable when variants swap in the UI.

**Keyboard rule**
- Every variant includes the rainbow keyboard at the bottom of the frame as a ground-plane element. Momo sits/stands behind it. Keyboard stays same size, same position, same angle across all variants — it is the visual anchor.
- Exception: `dance` may shrink or tilt the keyboard playfully at Momo's feet, since success is the one screen where Momo celebrates freely.
- The keyboard is always part of the static image. CSS animation moves the **entire image** (Momo + keyboard together) — the keyboard never stays fixed while Momo moves independently.

**Palette**
- Body purple: `hsl(262 60% 55%)` ≈ `#8B5CBF`
- Lighter fur / cheek blush / belly patch: `hsl(262 70% 92%)` ≈ `#E6DAF4`
- Eyes / outlines: `hsl(248 35% 22%)` ≈ `#25244C` — **never pure black**
- Mouth / inner ear / shading: darker purple `hsl(262 50% 40%)` ≈ `#604490`
- Optional accent (one per frame max): sunshine `#FFC13D` or mint `#5BC79A`
- **No red anywhere** — not on tongue, cheeks, or keyboard. Coral is reserved for UI error feedback only.
- **Max 4 hues per frame** (purple body + cream/white highlights + ink features + at most one accent).

**Expression rules**
- Eyes: big, warm, filled-circle pupils with catch-light in top-left.
- No angry, sad, disappointed, or lecturing expression ever. Worst = mild playful "oops".
- No text, letters, speech bubbles, or numbers on the mascot (kid-facing = wordless). Exception: the "+" on the sign variant's placard.

**Style match**
- All variants must read as the same character. If redrawn, update all six variants together so the brand stays coherent.

---

#### Variant 1: `idle`

**Filename:** `public/assets/images/mascot/idle.webp`
**Used in:** home screen (hero, between waves), game screen (below letters, default state), login (hero).
**Pose:** Momo sits behind the keyboard. Both hands rest gently on the keyboard's top edge — relaxed, not wrapped around it (hands must look like they could lift off, so swapping to other variants doesn't create an "arm untangling" visual hiccup). Slight lean forward, shoulders relaxed.
**Face:** Soft closed-mouth smile. Eyes open, looking at viewer. Ears relaxed.
**Emotional register:** "I'm here with you, no pressure."
**CSS animation applied:** `animate-float` — gentle 10 px vertical bob, 3 s loop. Art is static; motion is code.

#### Variant 2: `wave`

**Filename:** `public/assets/images/mascot/wave.webp`
**Used in:** home screen (on load + every ~10 s idle).
**Pose:** Same baseline as idle (keyboard at bottom, body behind it). **Right hand raised high, palm open, fingers slightly splayed, waving.** Left hand still resting on keyboard. Slight head tilt toward raised hand.
**Face:** Bigger open-mouth smile, tongue visible (purple-dark `#604490`, not red). Eyes squinted-happy or wide-friendly — artist's choice, must read as warm greeting.
**Emotional register:** "Hi! Glad you're back!"
**CSS animation applied:** `animate-wiggle-loop` (0.5 s rotate wobble, looping) for ~0.9 s, then reverts to idle. The wave "motion" is implied by the raised-hand pose; CSS doesn't animate the hand separately.
**Watch out:** raised hand adds height — keep inside 900×900 safe area.

#### Variant 3: `cheer`

**Filename:** `public/assets/images/mascot/cheer.webp`
**Used in:** game screen, shown briefly (~600 ms) on each correct letter press, then reverts to idle.
**Pose:** Momo mid-celebration behind the keyboard. **Both arms up, elbows bent, hands open in a small "yay" gesture** either side of the head. Momo's body can lean back slightly to sell excitement. Ears lifted. **Keyboard stays in its usual position** — Momo's hands have simply lifted off it.
**Face:** Wide open-mouth smile, tongue visible, eyes closed in happy squint or wide with big highlights. Cheek blush at `#E6DAF4`.
**Emotional register:** "You got it!"
**CSS animation applied:** None — simple image swap from idle, no transition animation. The pose change alone communicates the celebration.
**Watch out:** this variant is only visible for ~600 ms. The celebratory pose must read instantly — no subtlety.

#### Variant 4: `peek`

**Filename:** `public/assets/images/mascot/peek.webp`
**Used in:** game screen on wrong keystroke, shown briefly (~500 ms), then reverts to idle.
**Pose:** Same baseline as idle (keyboard at bottom). **Both hands raised and loosely covering the eyes**, fingers slightly splayed so **one eye peeks through a gap** (keeps Momo visible and non-threatening). Shoulders scrunched up a tiny bit. Hands have lifted off keyboard.
**Face:** Small rounded "o" mouth or tiny sideways smile. The visible peeking eye has a raised brow — curious, not scared. **No frown. No tears. No furrowed brows.**
**Emotional register:** "Oopsie!" — think peekaboo, not disappointment. §2 pillar 5 ("forgiveness by default") hinges on this frame.
**CSS animation applied:** None — simple image swap. No bouncing or shaking.
**Watch out:** hardest variant to nail emotionally. If it drifts toward "sad" or "scolding", the brand pillar breaks. Err goofy/playful over apologetic.

#### Variant 5: `dance`

**Filename:** `public/assets/images/mascot/dance.webp`
**Used in:** success screen, loops continuously while confetti falls.
**Pose:** Momo dancing — knees bent, body twisted slightly, **one arm up, one arm out to the side**. Keyboard may be shrunk and tilted playfully at Momo's feet (this is the one frame where keyboard can break its usual static position — Momo is celebrating, not typing).
**Face:** Biggest smile of the set. Open mouth, tongue, closed-squint happy eyes. Optional: one tiny sparkle accent (sunshine `#FFC13D` OR mint `#5BC79A`, not both — confetti in the UI adds its own colors).
**Emotional register:** "We did it!!"
**CSS animation applied:** `mascot-dance` keyframe — rotate ±6° + scale 1 ↔ 1.05, 1.2 s loop.

#### Variant 6: `sign`

**Filename:** `public/assets/images/mascot/sign.webp`
**Used in:** configure screen, friend tiles without an uploaded image.
**Pose:** Momo in baseline stance behind keyboard. Instead of resting hands on keyboard, **both hands hold up a small rounded placard in front of chest**. Placard: white (`#FFFFFF`) rounded square (~320×320 px within frame, corners matching §5 card radius ~2 rem), bordered in ink (`#25244C`) at 2 px, with a large centered ink "+" glyph.
**Face:** Inquisitive, eyebrows slightly raised, small closed smile. Optional head tilt.
**Emotional register:** "Want to add someone?"
**CSS animation applied:** `animate-float` (same as idle).
**Watch out:** the "+" is the one exception to "no text on mascot" — it's a universal icon.

---

## 2. Design Principles

1. **One primary action per screen.** If a kid can't tell what to do in 2 seconds, the screen has failed.
2. **Pre-reading first — on kid surfaces.** On screens a child will use (home, game, success), assume the user cannot read; icons, images, and motion carry meaning. On adult surfaces (configure, account, settings, legal), clear text is the right tool.
3. **Every tap rewarded.** No dead interactions. Minimum: scale + sound. Better: scale + sound + micro-animation.
4. **Parents in a drawer, kids on the stage.** Account management, settings, legal, and destructive actions live behind a parent gate or settings menu — never on the play surface.
5. **Forgiveness by default.** Wrong answers never punish. They gently redirect.
6. **Consistency is calming.** Same motion, same rhythm, same shapes across every screen.

---

## 3. Color System

### 3.1 Palette

| Token | HSL | Use |
|---|---|---|
| `--primary` | `262 60% 55%` | Brand purple. Primary actions, active letters, focus rings. |
| `--primary-soft` | `262 70% 92%` | Backgrounds, pressed states, surfaces that belong to the primary family. |
| `--sunshine` | `42 100% 62%` | Success highlights, confetti accents. |
| `--mint` | `158 55% 55%` | Correct/completed state. |
| `--coral` | `6 85% 68%` | Gentle error feedback only. Never as a primary surface. |
| `--cream` | `44 100% 97%` | Page background. |
| `--ink` | `248 35% 22%` | Body text, letter glyphs. |
| `--cloud` | `0 0% 100%` | Cards, modals. |
| `--fog` | `240 15% 90%` | Borders, dividers, neutral letters, disabled states. |

Rule: **2 primaries (purple, cream) + 2 accents (sunshine, mint) + 1 signal (coral).** No other hues.

### 3.2 Usage rules

- **Purple = "this is for you".** Primary buttons, active elements, branding.
- **Sunshine = "well done!"** Confetti highlights, sparkle accents.
- **Mint = "correct!"** Completed letters, success ticks.
- **Coral = "try again".** Only in transient error feedback (shake + coral glow), never static.
- **Cream is the stage; cloud is the card.** Never flip them.
- **Contrast:** all text on cream/cloud must hit WCAG AA (≥4.5:1). Ink on cream passes. Purple on cream passes for large text only — never use purple for body text.

### 3.3 Background texture

Soft blob shapes — 2-3 large, very low-opacity (5-8%) purple/sunshine circles drifting slowly. Adds playfulness without chaos.

---

## 4. Typography

- **Display & UI:** Fredoka. Weights 500 and 600 only — avoid 400 (too thin for kids) and 700 (too heavy for body).
- **Letter glyphs in game:** Fredoka 600, tracking tight, large (56-72px mobile, 72-120px desktop).
- **Scale:**

  | Role | Size | Weight |
  |---|---|---|
  | Hero title | 56-80px | 600 |
  | Screen title | 32-40px | 600 |
  | Body (parents) | 16-18px | 500 |
  | Micro label | 14px | 500 |
  | Game letter | 56-120px | 600 |

- **Line length:** max 52ch for any parent-facing paragraph.
- **Text is the exception.** If you're reaching for a second paragraph, reach for an icon instead.

---

## 5. Shape & Elevation

- **Radii:**
  - Buttons & inputs: `1rem` (16px)
  - Cards & tiles: `1.5rem` (24px)
  - Hero surfaces (friend photos): `2rem` (32px)
  - Pills & chips: fully rounded
- **Borders:** 2px, `--fog` by default, `--primary` on focus/active.
- **Shadows:** two levels only.
  - `shadow-soft` — `0 4px 16px -4px hsl(262 40% 40% / 0.12)` — default cards.
  - `shadow-lift` — `0 12px 32px -8px hsl(262 45% 35% / 0.20)` — primary buttons, hero cards.
- **No gradients** except one optional subtle vertical fade on the page background (cream → slightly warmer cream).

---

## 6. Components

### 6.1 Primary Button

Must feel physical.

- **Shape:** circle (play, success home) or pill, min 64px on mobile, 88px on desktop.
- **Fill:** `--primary`, text/icon `cloud`.
- **Shadow:** `shadow-lift`.
- **Idle:** subtle breathing animation (`scale: 1 ↔ 1.02`, 3s ease-in-out, looping).
- **Hover (desktop):** `scale(1.04)` + shadow grows.
- **Press:** `scale(0.96)` + shadow shrinks — feels like pressing a real button.
- **Sound:** soft "pop" on press.
- **Focus:** 4px `--primary-soft` ring, offset 2px.
- **Disabled:** opacity 0.5, no animation, no shadow lift.

### 6.2 Secondary Button

- Outline style, 2px `--fog` border, cloud fill, ink text.
- Same motion rules, no breathing.

### 6.3 Icon Button (navigation)

- 56×56 minimum (touch target).
- Rounded square (back/home) or circular (settings), cloud fill, ink icon, `shadow-soft`.
- **Icon only — no text labels.** Use `aria-label` for accessibility.
- Used for: back/home (arrow-left), settings (gear), play (play icon), success navigation (home icon).

### 6.4 Friend Row (configure screen)

- List layout. Each row: drag handle, image thumbnail (64×64), name input, active toggle, delete button.
- Image thumbnail shows Momo `sign` variant when no image is uploaded. Click to upload.
- Hover on image reveals upload/delete/download actions.
- Drag-and-drop reordering via handle icon.
- Staged deletions: row dims with undo option; persisted only on save.
- Page-wide Save button — only enabled when form is dirty.
- Validation on save: non-empty names, max 6 active friends.

### 6.5 Letter Glyph (game)

Three states, no text labels:

| State | Color | Motion |
|---|---|---|
| Pending | `--fog` | None |
| Active | `--primary` | Scaled up, gentle breathing + a soft pulsing ring |
| Completed | `--mint` | Pop-in, then rest |

On wrong key: screen rumble + Momo swaps to `peek`. No sound-effect scolding.

On correct key: letter pops to mint + soft chime + tiny sparkle burst + Momo swaps to `cheer`.

### 6.6 Progress indicator (for future use)

- A row of stars or dots, filled in `--sunshine`.
- Never a percentage bar. Never a number.

### 6.7 Parent Gate

Any destructive or account-level action (delete account, sign out, settings) sits behind a parent gate:

- A modal that asks a simple math question ("What is 7 + 5?") with a text input.
- Kids can't accidentally log themselves out or delete the account.
- Standard practice for kids' apps — expected by parents.

---

## 7. Motion

### 7.1 Primitives (in `globals.css`)

`float`, `wiggle`, `wiggle-loop`, `rumble`, `pop-in`, `confetti-fall`, `sparkle`, `flash-fade`, `mascot-dance`, `breathe`, `drift`.

Future:
- `pulse-ring` — an expanding ring behind the active letter. Guides the eye.

### 7.2 Rules

- **Duration:** 150-300ms for reactions. 2-3s for idle loops.
- **Easing:** `ease-out` for entries, `ease-in-out` for loops, `cubic-bezier(0.34, 1.56, 0.64, 1)` for playful bounces.
- **Reduced motion:** respect `prefers-reduced-motion` — drop idle loops, keep feedback pulses but shorten them.
- **Never:** full-screen shakes, harsh flashes, red error flashes, anything longer than 1s that blocks interaction.

---

## 8. Sound

Sound is the second voice of the game — visuals say *what*, sound says *how it feels*. Every meaningful action should have an audio twin. On kid-facing screens, sound carries as much of the celebration as motion does.

### 8.1 Personality

- **Warm and wooden, not digital.** Marimba, xylophone, kalimba, soft bells — never synth beeps, never retro 8-bit blips, never UI "pops" from a stock library.
- **Major key, never minor.** Even the "oops" sound is playful, not sad.
- **No voice, no speech, no sampled human laughter.** The app stays language-agnostic (§2 pillar 3).
- **Short.** Reaction sounds ≤ 300 ms. Idle/ambient cues ≤ 600 ms. Success jingle ≤ 1.5 s.
- **Quiet by default.** Master output around −12 dBFS so a stacked burst of sounds never startles.

### 8.2 Sound map

| Event | Sound | Duration | Notes |
|---|---|---|---|
| Correct letter | Marimba note, **pitch rising with each correct letter in the current word** (C4 → rises a whole step per letter, caps at C6 then wraps) | ~220 ms | The rise is the reward — kid hears progress climbing toward the word's end. |
| Word complete | Ascending major arpeggio (root → third → fifth → octave crown), rooted at the next staircase step | ~840 ms | Plays instead of the final letter ding — signals "done!" The octave crown is the climax. |
| Wrong letter | Soft triangle "boop", low pitch (A3 with a ~3-semitone downward inflection) | ~180 ms | Inflection reads as a gentle "oh-well", not a buzzer. Never a dramatic descending sweep. |
| Button press (primary) | Rounded wooden "tock", low pitch (D3) | ~120 ms | Paired with the `scale(0.96)` press animation. |
| Button press (secondary / icon) | Quieter tap, one octave higher (D4) | ~100 ms | Distinguishable from primary so blind-tapping still gives feedback. |
| Success screen jingle | 4-note ascending major motif (C5 → E5 → G5 → C6), last note held | ~1.45 s | One-shot on screen entry. Does not loop. |
| Settings / modal open | Subtle upward sweep | ~200 ms | Paired with modal fade-in. |
| Settings / modal close | Same sweep reversed | ~200 ms | |

**No sound for:**
- Typing on pending letters before the active one (would become rapid-fire chaos).
- Idle mascot float / breathing button.
- Mascot wave on home — wave is visual-only.
- Confetti / sparkle on success — jingle carries the celebration; extra layers muddied it.
- Screen transitions — silent route changes feel calmer than whooshes.
- Hover (desktop) — hover is silent, press is the moment.

### 8.3 Pitch-rising mechanic (the core reward loop)

The correct-letter ding is not one sound — it is a melodic staircase that climbs as the kid types a word:

- Word starts at C4.
- Each correct letter transposes the next ding up a whole step (C4 → D4 → E4 → F♯4 → G♯4 → A♯4 → C5 …).
- Caps at C6 for very long names; wraps back to C4 if exceeded (rare — most names ≤ 6 letters).
- A wrong keystroke does **not** reset the pitch — forgiveness by default (§2 pillar 5). The next correct letter picks up where it left off.
- Word complete plays the arpeggio rooted at the next step in the staircase, so it feels like a climax rather than a detour.

This pattern is the single most important sound decision in the app. It turns typing into a tiny song the kid is composing.

### 8.4 Toggle, persistence, defaults

- **Single master toggle** in the settings modal (§9.2) — on/off only. No per-category sliders (complexity not appropriate for this audience).
- Defaults **on** on first run. State persists in `localStorage` (key `fs.sound.enabled`).
- Toggle affects all sound immediately — no fade-out grace period.
- Turning sound back on plays the secondary-press tap as confirmation. Turning off is silent.

### 8.5 Autoplay policy

- Browsers block audio until the first user gesture. A global listener on `pointerdown`, `keydown`, and `touchstart` resumes the `AudioContext` on the first interaction anywhere in the app. Before that gesture, every `play*()` call is a silent no-op — no error, no prompt.

### 8.6 Accessibility

- Honor `prefers-reduced-motion` → **does not** disable sound (sound ≠ motion). Keep them independent.
- Sound must never be the *only* channel for feedback. Every audio cue has a matching visual cue (letter color change, mascot swap, button press scale). A deaf child loses nothing but a layer of joy.
- No looping background music, ever (§10). No sudden volume jumps.

### 8.7 Source & synthesis

**All sounds are synthesized at runtime via the Web Audio API.** No audio files shipped. Keeps the bundle small, keeps the pitch staircase (§8.3) computable, and removes an asset-authoring step.

Pre-rendered files are only worth shipping if the sound design grows beyond what oscillators + envelopes can render believably (e.g., sampled real marimba, convolution reverb). Not the case today. When that changes, the swap-in point is a single `play*()` function in the synth module — runtime code calls it, the internals can switch from synth to `AudioBufferSourceNode` without any caller change.

One voice, no variants, no randomization (consistency is calming, §2 pillar 6).

---

## 9. Screen-by-screen

### 9.1 Login

- Momo hero (idle variant, floating animation) at top.
- "F U N" letter tiles below Momo, animated pop-in with staggered delay.
- "First Strokes" title + tagline for parents below.
- Sign-in button secondary-styled — it's a parent action.
- Legal links at bottom.

### 9.2 Home

- **Momo is the hero** — large, center stage (192 px mobile, 256 px desktop). Waves on load (after ~2 s delay) and every ~10 s idle with looping wiggle (0.9 s), then returns to idle float.
- **Two round icon-only buttons in a row below Momo**, side by side with generous gap:
  - **Play** (primary) — purple fill, cloud icon, breathing animation. Pressing enters fullscreen and routes to the game.
  - **Settings** (secondary) — cloud fill, purple icon, outlined. Opens settings modal.
- Both buttons same size: 80 px mobile, 96 px desktop. Icon only, no text labels.
- On mount, the screen exits fullscreen if currently fullscreen (so returning from game lands in normal view).
- Destructive actions (delete account, sign out) live behind the settings modal with parent gate.
- No title text on this screen.

Visual weight ratio: **~70% Momo, ~20% button row, ~10% everything else.**

### 9.3 Configure (parent surface)

- Explicitly for parents. Text is expected.
- Back icon button (arrow only, no text) in absolute top-left corner. Title centered.
- List of friend rows with drag-and-drop reordering.
- Friends without images show Momo `sign` variant as placeholder.
- Page-wide Save button; no auto-save on blur.

### 9.4 Friend Grid (choose a friend)

- Vertically centered grid of friend photos. No title text.
- Only active friends shown. If none: dialog with "Set up your friends first!" and link to configure.
- Back icon button (arrow only) in absolute top-left corner.
- No entry animations on tiles.

### 9.5 Game

- **No instructional text.** Layout top-to-bottom: friend photo → letter glyphs → Momo.
- Friend photo is the visual anchor (192 px mobile, 240 px desktop).
- Active letter scaled up, pending letters dimmed, completed letters in mint with pop-in.
- Momo below letters: idle (float), swaps to `cheer` on correct key (~600 ms), `peek` on wrong key (~500 ms). Simple image swap, no flash animation.
- Screen rumble on wrong key.

### 9.6 Success

- Dancing Momo center stage (`mascot-dance` animation, looping).
- Confetti + sparkles fill the background.
- Single round icon-only Home button below Momo. No text on button or screen.
- Momo's dance is the celebration.

---

## 10. Accessibility

- **Contrast:** AA minimum, AAA for game letters.
- **Touch targets:** 48×48 minimum, 64×64 for primary actions.
- **Keyboard navigation:** every interactive element reachable via Tab. Focus rings always visible (never `outline: none` without a replacement).
- **Screen readers:** decorative mascot elements marked `aria-hidden`. Game letters announced with state ("A, completed").
- **Reduced motion:** honor the media query.
- **Color-independence:** completed letters use color *and* a subtle checkmark badge or pop animation — never color alone.
- **No auto-playing loud audio.** Success jingle OK, looping music never.

---

## 11. Responsive behavior

- **Mobile-first.** Design breakpoints at 360, 768, 1024.
- Game letters wrap to multiple rows only if the name exceeds 6 characters on mobile.
- Play button scales down on mobile but stays visually prominent.
- Mascot scales but never goes below 96px — below that, it's not recognizable.

---

## 12. What to avoid

- ❌ Dense grids or lists on kid-facing screens
- ❌ Text-heavy instructions anywhere a child can reach
- ❌ Red as a primary error color (use coral sparingly)
- ❌ Sharp corners, hard shadows, pure black
- ❌ More than 4 hues on screen at once
- ❌ Hidden gestures (long-press, swipe-to-reveal)
- ❌ Destructive actions without a parent gate
- ❌ Loading spinners longer than 1s without a mascot presence
- ❌ Any copy aimed at kids that requires reading

---

## 13. Implementation progress

Rough order, smallest blast radius first:

1. ~~Collapse color tokens, introduce new palette variables.~~ ✅
2. ~~Update primary/secondary button styles + add `breathe` animation.~~ ✅
3. ~~Home screen: hoist Play, move destructive actions behind a gear-icon settings modal with parent gate.~~ ✅
4. ~~Letter game: remove instruction text, add pulse-ring on active letter, soften wrong-key feedback.~~ _(instruction text removed; pulse-ring and wrong-key softening reverted per user preference — screen shake kept)_ ✅
5. ~~Add background blob layer.~~ ✅
6. ~~Mascot presence on home, game, and success (requires mascot variants — idle, wave, cheer, peek, dance, sign).~~ ✅
7. Sound toggle + sound pack.
8. Parent gate modal + settings drawer.
9. Reduced-motion pass.
10. Contrast + keyboard audit.

---

## 14. Definition of done (for any new screen)

Before a screen ships, it must answer **yes** to all of these:

- [ ] A 5-year-old can identify the primary action in under 2 seconds without reading.
- [ ] There is exactly one primary action.
- [ ] Every interactive element has a hover, press, focus, and disabled state.
- [ ] Every action produces visible feedback within 100ms.
- [ ] No destructive action is reachable without a parent gate.
- [ ] Mascot is present or intentionally absent (with reason).
- [ ] Works at 360px width.
- [ ] Passes contrast AA.
- [ ] Honors `prefers-reduced-motion`.
- [ ] No text aimed at children on kid-facing screens. (Adult-facing screens are exempt.)
