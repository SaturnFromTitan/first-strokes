# First Strokes — Design Northstar

> Look, feel, and interaction principles for a children's learning game.
> This document is taste and intent. Implementation lives in code.

---

## 1. Brand Identity

### 1.1 Essence

**First Strokes is the friendly first step into the keyboard.**
Not a school app. Not a toy. A patient, cheerful companion that celebrates every keystroke.

- **Personality:** warm, encouraging, playful, never condescending.
- **Voice (for grown-ups):** clear, calm, short sentences. Respects parents' time.
- **Voice (for kids):** mostly wordless. Celebration, not instruction.

### 1.2 Pillars

1. **Delight over decoration** — every flourish earns its place by making a kid smile or a parent feel safe.
2. **Tiny wins, loudly celebrated** — a single correct letter is a victory worth confetti.
3. **Nothing to read, everything to do** — on kid-facing surfaces, visuals, motion, and sound carry the UX. Adult-facing surfaces use text freely.
4. **Calm under the fun** — no flashing, no nagging, no dark patterns.
5. **Forgiveness by default** — wrong answers never punish. They gently redirect.
6. **Consistency is calming** — same motion, same rhythm, same shapes across every screen.

### 1.3 Mascot — "Momo" the Monkey

The purple monkey is the brand's face.

- **Role:** co-player, not teacher. Momo sits *with* the child, not in front of them.
- **Emotional range:** warm and playful. Worst expression is a mild "oops" — never angry, sad, disappointed, or lecturing.
- **Presence:** hero on home and login, companion on game, celebrant on success, placeholder on empty friend slots.
- **Wordless.** No text, letters, speech bubbles, or numbers on the mascot.

Variant art brief for the illustrator lives alongside the mascot assets: [ARTIST-BRIEF.md](assets/images/mascot/ARTIST-BRIEF.md). When redrawing, update all variants together so the character stays coherent.

---

## 2. Design Principles

1. **One primary action per screen.** If a kid can't tell what to do in 2 seconds, the screen has failed.
2. **Pre-reading first on kid surfaces.** Assume the child cannot read; icons, images, and motion carry meaning. Adult surfaces (configure, account, settings, legal) use text.
3. **Every tap rewarded.** No dead interactions. Minimum: scale + sound. Better: scale + sound + micro-animation.
4. **Parents in a drawer, kids on the stage.** Account management, settings, legal, and destructive actions live behind a parent gate — never on the play surface.
5. **Feedback within 100ms.** Every action shows a response immediately. Audio and visual are paired.

---

## 3. Color

Two primaries (purple, cream), two accents (sunshine, mint), one signal (coral). No other hues on screen.

- **Purple = "this is for you".** Primary actions, active elements, brand.
- **Sunshine = "well done!"** Sparkle and highlight.
- **Mint = "correct!"** Completion.
- **Coral = "try again".** Transient error only, never a static surface.
- **Cream is the stage, cloud is the card.** Never flip them.
- **No red anywhere.** Coral is the only warm signal, and only for feedback.
- **No pure black.** Ink is a deep desaturated purple.

Contrast: all text on cream/cloud meets WCAG AA. Purple is never body text.

---

## 4. Typography

- **One typeface, mid weights only.** Avoid thin (too weak for kids) and heavy (too stern).
- **Letter glyphs in game are the loudest type on any screen.** Large, tight, confident.
- **Parent copy stays short.** If you're reaching for a second paragraph, reach for an icon instead.

---

## 5. Shape & Elevation

- **Rounded everything.** Buttons, cards, tiles, photos — progressively more rounded as surfaces grow. Pills and chips fully round.
- **Two shadow levels.** Soft for resting surfaces, lift for primary actions and heroes.
- **No gradients** except an optional subtle page-background warmth.
- **No sharp corners, no hard shadows.**

---

## 6. Components

Guiding rules; exact sizes and states live in code.

- **Primary action must feel physical.** Breathing at rest, scale up on hover, scale down on press, paired sound. Circles or pills, never rectangles with square corners.
- **Secondary actions are quieter.** Outlined, no breathing, same motion grammar.
- **Icon-only navigation on kid surfaces.** Text labels on adult surfaces. `aria-label` always.
- **Letter glyphs have three states: pending, active, completed.** Color and motion together — never color alone.
- **Parent gate for anything destructive or account-level.** A simple math question gates delete, sign-out, and settings teardown actions.

---

## 7. Motion

- **Fast reactions, slow idles.** Feedback lands in a blink; ambient motion breathes.
- **Ease-out for entries, ease-in-out for loops, playful bounce for celebrations.**
- **Respect `prefers-reduced-motion`.** Drop idle loops; keep feedback pulses, shortened.
- **Never:** full-screen shakes, harsh flashes, red error flashes, or any motion that blocks interaction.

---

## 8. Sound

Sound is the second voice — visuals say *what*, sound says *how it feels*. On kid-facing screens, sound carries as much celebration as motion does.

- **Warm and wooden, not digital.** Marimba, xylophone, kalimba, soft bells. Never synth beeps, retro blips, or stock UI pops.
- **Major key, never minor.** Even "oops" is playful.
- **No voice, speech, or human laughter.** App stays language-agnostic.
- **Short, quiet, consistent.** One voice, no randomization.
- **Every audio cue has a matching visual cue.** A deaf child loses a layer of joy, nothing more.
- **Progress is audible.** Typing a word climbs a melodic staircase — the kid is composing a tiny song. A wrong key does not reset the staircase (forgiveness by default).
- **No looping background music, ever.**
- **Single master toggle.** No per-category sliders. Independent from reduced-motion.

---

## 9. Surfaces

Two families, governed by different rules:

- **Kid surfaces** (home, friend grid, game, success): wordless, mascot-forward, one primary action, generous scale, motion and sound carry meaning.
- **Adult surfaces** (login, configure, settings, legal): text is welcome, standard form patterns apply, destructive actions gated, no mascot theatrics.

Momo's visual weight dominates kid surfaces. Everything else is stage dressing.

---

## 10. Accessibility

- Contrast AA minimum, AAA for game letters.
- Generous touch targets; primary actions larger still.
- Every interactive element reachable via keyboard with a visible focus ring.
- Decorative mascot elements `aria-hidden`; game state announced to screen readers.
- Color is never the only channel — pair it with shape, motion, or icon.
- Honor `prefers-reduced-motion`.
- No auto-playing loud audio.

---

## 11. Responsive

- **Mobile-first.** Layouts collapse gracefully; primary actions stay prominent.
- **Mascot never shrinks below recognizable size.** If it would, rework the layout.

---

## 12. What to avoid

- Dense grids or lists on kid-facing screens
- Text-heavy instructions anywhere a child can reach
- Red as a primary error color
- Sharp corners, hard shadows, pure black
- More than 4 hues on screen at once
- Hidden gestures (long-press, swipe-to-reveal)
- Destructive actions without a parent gate
- Long loads without a mascot presence
- Any copy aimed at kids that requires reading

---

## 13. Definition of done

Before a screen ships, every answer must be **yes**:

- [ ] A 5-year-old can identify the primary action in under 2 seconds without reading.
- [ ] There is exactly one primary action.
- [ ] Every interactive element has hover, press, focus, and disabled states.
- [ ] Every action produces visible feedback within 100ms.
- [ ] No destructive action is reachable without a parent gate.
- [ ] Mascot is present or intentionally absent (with reason).
- [ ] Works at the smallest supported viewport.
- [ ] Passes contrast AA.
- [ ] Honors `prefers-reduced-motion`.
- [ ] No text aimed at children on kid-facing screens. (Adult-facing screens are exempt.)
