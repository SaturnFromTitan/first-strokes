# First Strokes — Design Guide & Brand Northstar

> A playful, minimal design system for a children's learning game.
> This document is the single source of truth for look, feel, and interaction.
> Status: **Northstar draft** — aspirational target, not current state.

---

## 1. Review of the Current UI

What already works and should be preserved:

- **Primary purple** (`hsl(262 60% 55%)`) — ownable, warm, distinctive. Keep.
- **Mascot** — the purple monkey hugging a keyboard is on-brand, memorable, and ties directly to the product's purpose (typing). Keep and elevate.
- **Fredoka** typeface — rounded, friendly, readable. Keep.
- **Motion vocabulary** — float, wiggle, pop-in, confetti, sparkle. Keep these primitives.

What needs to change:

| Area | Problem | Impact |
|---|---|---|
| Home layout | `Play`, `Configure Friends`, and `Delete Account` sit side-by-side with equal visual weight. Destructive action has the same affordance as the primary action. | High risk, confuses hierarchy. |
| Color system | `--game-purple/orange/green/gray` duplicates `--primary/secondary/accent`. Two parallel systems. | Drift, inconsistency. |
| Text density | Letter game says *"Press the letter 'X' on your keyboard"* — kids can't read that yet. Login uses a tagline in English. Configure screen has a full paragraph of instructions. | Violates "no reading required". |
| Mascot presence | Only appears on login. Absent from home, game, and success. | Wasted brand asset. |
| Navigation | No consistent header/back affordance. Each screen re-invents it. | Inconsistent feel. |
| Background | Flat cream everywhere. No depth, no playfulness layer. | Feels like a form, not a game. |
| Labels | "Configure Friends" is adult phrasing. | Not child-facing. |
| Button styling | Rounded cards with lucide icons — competent but generic. No personality. | Looks like a dashboard. |
| Focus states | Minimal. Keyboard/accessibility story is thin. | Accessibility gap. |

---

## 2. Brand Identity

### 2.1 Brand essence

**First Strokes is the friendly first step into the keyboard.**
Not a school app. Not a toy. A patient, cheerful companion that celebrates every keystroke.

- **Personality:** warm, encouraging, playful, never condescending.
- **Voice (for grown-ups):** clear, calm, short sentences. Respects parents' time.
- **Voice (for kids):** mostly wordless. Celebration, not instruction.

### 2.2 Brand pillars

1. **Delight over decoration** — every flourish earns its place by making a kid smile or a parent feel safe.
2. **Tiny wins, loudly celebrated** — a single correct letter is a victory worth confetti.
3. **Nothing to read, everything to do** — on kid-facing surfaces, visuals, motion, and sound carry the UX. Adult-facing surfaces (configuration, account, legal) are allowed and expected to use text freely.
4. **Calm under the fun** — no flashing, no nagging, no dark patterns.

### 2.3 Mascot — "Momo" the Monkey

The purple monkey is the brand's face. Give it a name (suggested: **Momo**) and a role.

- **Role:** co-player, not teacher. Momo sits *with* the child, not in front of them.
- **Appearances:**
  - **Login:** large hero, floating animation.
  - **Home:** center stage above Play button. Waves on load and every ~10 s idle, with looping wiggle animation (0.9 s).
  - **Game:** below the letters. Idle float; swaps to `cheer` on correct key (~600 ms), `peek` on wrong key (~500 ms), then back to idle.
  - **Success:** center stage, dancing continuously (`mascot-dance` keyframe) with confetti + sparkles.
  - **Configure:** `sign` variant shown on avatar tiles that still have default placeholder images.
  - **Avatar grid:** not present (kid chooses a friend, Momo waits).
- **Never:** angry, disappointed, or lecturing. Momo's worst expression is a mild "oops".

### 2.4 Mascot variant art spec (for the artist)

This section is a self-contained brief. A designer should be able to produce all six variants from this alone.

#### Shared constraints (apply to every variant)

**Format & canvas**
- 1024×1024 px PNG with transparency (source) → WebP for the repo.
- Character contained within a centered 900×900 safe area so corner-anchored UI placements never clip.

**Character consistency**
- **Same Momo across all frames.** Head size, body proportions, ear position, eye spacing, fur-tuft silhouette, belly-patch shape identical. Flipping between any two frames should read as "the monkey moved", not "a different monkey".
- **Camera:** straight-on front view, eye-level. No dramatic perspective shifts.
- **Scale:** character occupies ~70–80% of canvas height. No variant noticeably bigger or smaller.
- **Baseline:** character's feet (or keyboard-bottom) sit at y ≈ 880 in all frames. Keeps corner placements stable when variants swap in the UI.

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
- All variants must read as the same character. If redrawn from scratch, update all six variants together so the brand stays coherent.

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
**Emotional register:** "Oopsie!" — think peekaboo, not disappointment. §3 pillar 5 ("forgiveness by default") hinges on this frame.
**CSS animation applied:** Fade in, hold ~400 ms, fade out. No bouncing or shaking.
**Watch out:** hardest variant to nail emotionally. If it drifts toward "sad" or "scolding", the brand pillar breaks. Err goofy/playful over apologetic.

#### Variant 5: `dance`

**Filename:** `public/assets/images/mascot/dance.webp`
**Used in:** success screen, loops continuously while confetti falls.
**Pose:** Momo dancing — knees bent, body twisted slightly, **one arm up, one arm out to the side**. Keyboard may be shrunk and tilted playfully at Momo's feet (this is the one frame where keyboard can break its usual static position — Momo is celebrating, not typing).
**Face:** Biggest smile of the set. Open mouth, tongue, closed-squint happy eyes. Optional: one tiny sparkle accent (sunshine `#FFC13D` OR mint `#5BC79A`, not both — confetti in the UI adds its own colors).
**Emotional register:** "We did it!!"
**CSS animation applied:** `mascot-dance` keyframe — rotate ±6° + scale 1 ↔ 1.05, 1.2 s loop. Ensure center of mass is over baseline so rotation doesn't make character look like it's tipping over.

#### Variant 6: `sign`

**Filename:** `public/assets/images/mascot/sign.webp`
**Used in:** configure screen, empty avatar tiles (§7.4).
**Pose:** Momo in baseline stance behind keyboard. Instead of resting hands on keyboard, **both hands hold up a small rounded placard in front of chest**. Placard: white (`#FFFFFF`) rounded square (~320×320 px within frame, corners matching §6 card radius ~2 rem), bordered in ink (`#25244C`) at 2 px, with a large centered ink "+" glyph.
**Face:** Inquisitive, eyebrows slightly raised, small closed smile. Optional head tilt.
**Emotional register:** "Want to add someone?"
**CSS animation applied:** `animate-float` (same as idle).
**Watch out:** the "+" is the one exception to "no text on mascot" — it's a universal icon. Keep it bold, centered, ink-only. Don't theme the placard purple; it should read as a held UI element distinct from Momo's body.

---

## 3. Design Principles (Northstar)

1. **One primary action per screen.** If a kid can't tell what to do in 2 seconds, the screen has failed.
2. **Pre-reading first — on kid surfaces.** On screens a child will use (home, game, success), assume the user cannot read; icons, images, and motion carry meaning. On adult surfaces (configure, account, settings, legal), clear text is the right tool — use it without apology.
3. **Every tap rewarded.** No dead interactions. Minimum: scale + sound. Better: scale + sound + micro-animation.
4. **Parents in a drawer, kids on the stage.** Account management, settings, legal, and destructive actions live behind a parent gate or settings menu — never on the play surface.
5. **Forgiveness by default.** Wrong answers never punish. They gently redirect.
6. **Consistency is calming.** Same motion, same rhythm, same shapes across every screen.

---

## 4. Color System

### 4.1 Palette

Collapse the duplicate `--game-*` variables. One system.

| Token | HSL | Use |
|---|---|---|
| `--primary` | `262 60% 55%` | Brand purple. Primary actions, active letters, focus rings. Keep. |
| `--primary-soft` | `262 70% 92%` | Backgrounds, pressed states, surfaces that belong to the primary family. **New.** |
| `--sunshine` | `42 100% 62%` | Rewards, stars, success highlights. Warmer than current orange. **Rename from `--secondary`.** |
| `--mint` | `158 55% 55%` | Correct/completed state. **Rename from `--accent`.** |
| `--coral` | `6 85% 68%` | Used *only* for gentle error feedback. Never as a primary surface. **New.** |
| `--cream` | `44 100% 97%` | Page background. Slightly warmer than today. |
| `--ink` | `248 35% 22%` | Body text, letter glyphs. Higher contrast than current. |
| `--cloud` | `0 0% 100%` | Cards, modals. |
| `--fog` | `240 15% 90%` | Borders, dividers, neutral letters, disabled states. |

Rule: **2 primaries (purple, cream) + 2 accents (sunshine, mint) + 1 signal (coral).** That's it. No other hues without a pull request.

### 4.2 Usage rules

- **Purple = "this is for you".** Primary buttons, active elements, branding.
- **Sunshine = "well done!"** Rewards, stars, confetti highlights.
- **Mint = "correct!"** Completed letters, success ticks.
- **Coral = "try again".** Only in transient error feedback (shake + coral glow), never static.
- **Cream is the stage; cloud is the card.** Never flip them.
- **Contrast:** all text on cream/cloud must hit WCAG AA (≥4.5:1). Ink on cream passes. Purple on cream passes for large text only — never use purple for body text.

### 4.3 Background texture

Cream alone is flat. Add one of:

- **Soft blob shapes** — 2-3 large, very low-opacity (5-8%) purple/sunshine circles drifting slowly.
- **Subtle dot grid** — 2% ink dots on 24px grid.

Pick one, use it everywhere. It adds "playfulness without chaos".

---

## 5. Typography

- **Display & UI:** Fredoka (keep). Weights 500 and 600 only — avoid 400 (too thin for kids) and 700 (too heavy for body).
- **Letter glyphs in game:** Fredoka 600, tracking tight, very large (80-120px on desktop, 56-72px on mobile).
- **Scale:**

  | Role | Size | Weight |
  |---|---|---|
  | Hero title | 56-80px | 600 |
  | Screen title | 32-40px | 600 |
  | Body (parents) | 16-18px | 500 |
  | Micro label | 14px | 500 |
  | Game letter | 72-120px | 600 |

- **Line length:** max 52ch for any parent-facing paragraph.
- **Text is the exception.** If you're reaching for a second paragraph, reach for an icon instead.

---

## 6. Shape & Elevation

- **Radii:**
  - Buttons & inputs: `1rem` (16px)
  - Cards & tiles: `1.5rem` (24px)
  - Hero surfaces (avatars, rewards): `2rem` (32px)
  - Pills & chips: fully rounded
- **Borders:** 2px, `--fog` by default, `--primary` on focus/active.
- **Shadows:** two levels only.
  - `shadow-soft` — `0 4px 16px -4px hsl(262 40% 40% / 0.12)` — default cards.
  - `shadow-lift` — `0 12px 32px -8px hsl(262 45% 35% / 0.20)` — primary buttons, hero cards.
- **No gradients** except one optional subtle vertical fade on the page background (cream → slightly warmer cream).

---

## 7. Components

### 7.1 Primary Button (the "Big Play Button")

The centerpiece of the app. Must feel physical.

- **Shape:** pill or rounded square, min 64px tall on mobile, 88px on desktop.
- **Fill:** `--primary`, text `cloud`.
- **Shadow:** `shadow-lift`.
- **Idle:** subtle breathing animation (`scale: 1 ↔ 1.02`, 3s ease-in-out, looping).
- **Hover (desktop):** `scale(1.04)` + shadow grows.
- **Press:** `scale(0.96)` + shadow shrinks — feels like pressing a real button.
- **Sound:** soft "pop" on press.
- **Focus:** 4px `--primary-soft` ring, offset 2px.
- **Disabled:** opacity 0.5, no animation, no shadow lift.

### 7.2 Secondary Button

- Outline style, 2px `--fog` border, cloud fill, ink text.
- Same motion rules, no breathing.

### 7.3 Icon Button (navigation)

- 56×56 minimum (touch target).
- Rounded square (back/home) or circular (settings, play, success home), cloud fill, ink icon, `shadow-soft`.
- **Icon only — no text labels.** Use `aria-label` for accessibility.
- Used for: back/home (arrow-left), settings (gear), play (play icon), success navigation (home icon).

### 7.4 Avatar Tile (configure screen)

- 1.5rem rounded card, cloud fill, soft shadow.
- Photo in a 2rem rounded square above the name.
- Drop zone is the photo itself; drag-over state uses `--primary-soft` fill + `--primary` ring.
- Upload in progress: full-cover purple-tinted overlay with a spinning Momo silhouette (not a generic spinner).
- Error: coral flash + gentle shake. Auto-clears in 2s.
- Name input: no border in idle, `--fog` underline on hover, full `--primary` border on focus.

### 7.5 Letter Glyph (game)

Three states, no text labels:

| State | Color | Motion |
|---|---|---|
| Pending | `--fog` | None |
| Active | `--primary` | Gentle breathing + a soft pulsing ring |
| Completed | `--mint` | Pop-in, then rest |

On wrong key: **do not** shake the whole screen (harsh). Instead: the active letter wiggles once + coral glow pulse + Momo covers eyes. No sound-effect scolding.

On correct key: letter pops to mint + soft chime + tiny sparkle burst + Momo cheers.

### 7.6 Success screen

- Dancing Momo (`dance` variant) center stage with `mascot-dance` animation.
- Confetti + sparkles fill the background.
- Single round icon-only Home button below Momo. No text — just the icon, centered in a circle.
- No reward image, no "Amazing Job!" text. Momo's dance *is* the reward.

### 7.7 Progress indicator (for future use)

- A row of stars or dots, filled in `--sunshine`.
- Never a percentage bar. Never a number.

### 7.8 Parent Gate

Any destructive or account-level action (delete account, sign out, settings) must sit behind a parent gate:

- A modal that asks a simple math question ("What is 7 + 5?") with a text input.
- Kids can't accidentally log themselves out or delete the account.
- Standard practice for kids' apps — expected by parents.

---

## 8. Motion

### 8.1 Primitives (already in `globals.css`)

Keep: `float`, `wiggle`, `wiggle-loop`, `rumble`, `pop-in`, `confetti-fall`, `sparkle`, `flash-fade`, `mascot-dance`.

Add:
- `breathe` — `scale 1 ↔ 1.02`, 3s ease-in-out infinite. For idle primary buttons and the active letter.
- `pulse-ring` — an expanding ring behind the active letter. Guides the eye.

Removed:
- `bounce-in` — was used for reward card entry and mascot cheer flash. Replaced by simple image swaps.

### 8.2 Rules

- **Duration:** 150-300ms for reactions. 2-3s for idle loops.
- **Easing:** `ease-out` for entries, `ease-in-out` for loops, `cubic-bezier(0.34, 1.56, 0.64, 1)` for playful bounces.
- **Reduced motion:** respect `prefers-reduced-motion` — drop idle loops, keep feedback pulses but shorten them.
- **Never:** full-screen shakes, harsh flashes, red error flashes, anything longer than 1s that blocks interaction.

---

## 9. Sound

All sounds should be soft, short (<400ms), and toggleable via a persistent icon button in the top-right of every screen.

| Event | Sound |
|---|---|
| Correct letter | Soft wooden "ding" or marimba note, pitch rising with progress |
| Wrong letter | Gentle "boop" — never buzzer-like |
| Button press | Subtle "tap" |
| Success screen | Short celebratory jingle _(sound TBD — puppy bark removed)_ |
| Screen transition | Optional whoosh |

Sound defaults to **on** on first run, but state persists in localStorage after.

---

## 10. Screen-by-screen Northstar

### 10.1 Login

- Momo hero (idle variant, floating animation) at top.
- "F U N" letter tiles below Momo, animated pop-in with staggered delay.
- "First Strokes" title + tagline for parents below.
- Sign-in button stays secondary-styled — it's a parent action.
- Legal links at bottom.

### 10.2 Home (the kid's launchpad)

- **Momo is the hero** — large, center stage (192 px mobile, 256 px desktop). Waves on load (after 1 s delay) and every ~10 s idle with looping wiggle (0.9 s), then returns to idle float.
- **Compact round Play button** below Momo — icon only, no text. Circle shape, breathing animation.
- Settings gear icon button in top-right corner (parent affordance).
- Destructive actions (delete account, sign out) behind settings modal with parent gate.
- No title text on this screen.

Visual weight ratio: **~70% Momo, ~20% Play button, ~10% everything else.**

### 10.3 Configure (parent surface)

- This screen is explicitly for parents. It's allowed to have text.
- Back icon button (arrow only, no text) in absolute top-left corner. Title centered.
- Grid of avatar tiles with drag-and-drop photo upload.
- Unconfigured avatars (still using default images) show Momo `sign` variant instead of the placeholder photo.
- Keep inline error flash, keep auto-save on blur.

### 10.4 Avatar Grid (choose a friend)

- Vertically centered grid of avatar photos. No title text.
- Back icon button (arrow only) in absolute top-left corner.
- No entry animations on tiles.

### 10.5 Game

- **No instructional text.** Layout top-to-bottom: avatar photo → letter glyphs → Momo.
- Avatar photo is the visual anchor (192 px mobile, 240 px desktop).
- Active letter scaled up, pending letters dimmed, completed letters in mint with pop-in.
- Momo below letters: idle (float), swaps to `cheer` on correct key (~600 ms), `peek` on wrong key (~500 ms). No bounce-in flash — simple image swap.
- Screen rumble on wrong key.

### 10.6 Success

- Dancing Momo center stage (`mascot-dance` animation, looping).
- Confetti + sparkles fill the background.
- Single round icon-only Home button below Momo. No text on button or screen.
- No reward image. No "Amazing Job!" text. Momo's dance is the celebration.

---

## 11. Accessibility

- **Contrast:** AA minimum, AAA for game letters.
- **Touch targets:** 48×48 minimum, 64×64 for primary actions.
- **Keyboard navigation:** every interactive element reachable via Tab. Focus rings always visible (never `outline: none` without a replacement).
- **Screen readers:** decorative mascot elements marked `aria-hidden`. Game letters announced with state ("A, completed").
- **Reduced motion:** honor the media query.
- **Color-independence:** completed letters use color *and* a subtle checkmark badge or pop animation — never color alone.
- **No auto-playing loud audio.** Success jingle OK, looping music never.

---

## 12. Responsive behavior

- **Mobile-first.** Design breakpoints at 360, 768, 1024.
- Game letters wrap to multiple rows only if the name exceeds 6 characters on mobile.
- Home button scales down to ~72% on mobile but keeps its visual dominance.
- Mascot scales but never goes below 96px — below that, it's not recognizable.

---

## 13. What to avoid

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

## 14. Implementation sequence (when the time comes)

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

## 15. Definition of done (for any new screen)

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
- [ ] No text aimed at children on kid-facing screens. (Adult-facing screens are exempt — text is expected there.)
