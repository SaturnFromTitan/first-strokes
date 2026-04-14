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
- **Motion vocabulary** — float, wiggle, pop-in, bounce, confetti, sparkle. Keep these primitives.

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
  - **Login:** large hero, floating animation. (current — keep.)
  - **Home:** peeks from the corner, waves on load.
  - **Game:** small idle animation in the corner; bounces when a letter is correct; covers eyes gently on a wrong key (no frown, no sad face).
  - **Success:** dances with confetti.
  - **Empty states:** holds a sign with a relevant icon.
- **Never:** angry, disappointed, or lecturing. Momo's worst expression is a mild "oops".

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
- Circular, cloud fill, ink icon, `shadow-soft`.
- Used for: back, close, settings, sound toggle.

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

On correct key: letter pops to mint + soft chime + tiny sparkle burst + Momo bounces.

### 7.6 Reward Card (success screen)

- Hero rounded tile, `shadow-lift`, purple border.
- Image fills it. Bounce-in on entry.
- Confetti: keep current implementation but cap to 24 pieces and slow the fall slightly (feels calmer).
- One big "Play Again" button. No home button competing for attention — make "Play Again" primary and put "Home" as a small icon button in the corner.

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

Keep: `float`, `wiggle`, `rumble`, `pop-in`, `bounce-in`, `confetti-fall`, `sparkle`, `flash-fade`.

Add:
- `breathe` — `scale 1 ↔ 1.02`, 3s ease-in-out infinite. For idle primary buttons and the active letter.
- `pulse-ring` — an expanding ring behind the active letter. Guides the eye.
- `eye-cover` — Momo's hands go over eyes on wrong input (requires mascot variants).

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
| Success screen | Short celebratory jingle + existing puppy bark |
| Screen transition | Optional whoosh |

Sound defaults to **on** on first run, but state persists in localStorage after.

---

## 10. Screen-by-screen Northstar

### 10.1 Login

- Keep mascot hero (it works).
- Replace "F U N" letters with **three large icon buttons that pulse** showing what the app does: keyboard icon → letter "A" → star. Tells the story without words.
- Tagline stays for parents — it's the one screen where a parent is looking.
- Sign-in button stays secondary-styled — it's a parent action.

### 10.2 Home (the kid's launchpad)

- **One hero action: a giant "Play" button** in the center, breathing. Purple, `shadow-lift`, mascot peeking from behind it.
- Secondary: a small "Configure" icon button in the top-right (parent affordance, gear icon).
- **Remove the Delete Account and Sign Out buttons from the home screen entirely.** Move them behind a parent gate in a Settings modal reached from the gear icon.
- Legal links collapse into the settings modal too.
- Background: subtle drifting blobs.

Visual weight ratio on home should be roughly **80% Play button, 15% mascot, 5% everything else.**

### 10.3 Configure (parent surface)

- This screen is explicitly for parents. It's allowed to have text.
- Header: back icon button (left), title (center), save indicator (right, subtle checkmark when saved).
- Grid of avatar tiles (current layout is close — just apply the new tile styling).
- Empty-state avatars show Momo holding a "+" sign instead of a silhouette.
- Keep the drag-and-drop, keep the inline error flash, keep the auto-save on blur.

### 10.4 Game

- **Remove the instructional text entirely.** A kid who needs to be told "press the letter X" can't read that sentence anyway.
- Instead, the active letter pulses with a ring, and Momo points at it (small corner illustration).
- Avatar photo stays as anchor — it's what makes the word meaningful.
- Quiet sound cue on each wrong keypress, rich cue on each correct keypress.
- Top-right: sound toggle + home icon button. That's all the chrome.

### 10.5 Success

- Current layout is closest to the northstar — it already follows the one-action rule.
- Small refinements:
  - Slow confetti down slightly (current is frantic).
  - "Amazing Job!" text stays but consider rotating through 4-5 phrases so it doesn't stale.
  - Make "Play Again" the single primary action, home demoted to a corner icon button.
  - Momo joins the celebration in the bottom corner, dancing.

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
6. Mascot presence on home, game, and success (requires mascot variants — idle, wave, bounce, eye-cover, dance).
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
