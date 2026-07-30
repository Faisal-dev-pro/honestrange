# HonestRange — Design System (MASTER)

Source of truth for the dark premium surface. Generated with `ui-ux-pro-max --design-system
--motion 8 --variance 6`, then reconciled against **SPEC §9** and **CLAUDE.md**.

> **Reconciliation notes — read before deviating.**
>
> | Skill recommended | We ship | Why |
> |---|---|---|
> | Accent `#DC2626` (action red) | Energy green `#14E0A0` | SPEC §9 reserves red for **genuine risk only**. Red as a CTA colour would break that. |
> | Syncopate / Space Mono | Serif display + system sans | SPEC §9 mandates serif display headlines, sans body. Also avoids two webfonts on a hero that already runs a canvas. |
> | Light background `#F8FAFC` | `#060A14` | Brief is dark-primary; the skill's own style block ("Modern Dark") is dark-primary too — only its palette row was light. |
> | Flat surfaces (SPEC §9) | Glass + glow | Explicit author direction. SPEC §9 is a design section, **not** one of CLAUDE.md's three non-negotiables. Recorded here as a deliberate deviation. |

---

## Pattern

**Interactive 3D Configurator** (skill: `product`) — hero *is* the product. The car is the
navigation: hovering a component is how you learn what the engine models.

Sections: Hero (configurator) → Featured models (synced) → Advisor → Questions →
Credibility → Footer.

---

## Colour tokens

Dark-primary. Never pure `#000` (OLED smear — skill effects note).

| Token | Value | Use |
|---|---|---|
| `--hr-void` | `#060A14` | Page base |
| `--hr-surface` | `#0B1220` | Cards, panels |
| `--hr-surface-2` | `#111C2E` | Raised / hover |
| `--hr-border` | `#1E2C44` | Hairlines |
| `--hr-text` | `#E6EDF6` | Primary text (14.8:1 on void) |
| `--hr-text-dim` | `#93A4BC` | Secondary text (6.4:1 on void) |
| `--hr-energy` | `#14E0A0` | Primary accent, CTA, electrical flow |
| `--hr-energy-deep` | `#0F6E56` | SPEC §9 brand teal — retained for light surfaces & gradient floor |
| `--hr-amber` | `#FBBF24` | Caveats, cabin-heat flow (SPEC §9 amber) |
| `--hr-orange` | `#FB923C` | Aero drag flow |
| `--hr-risk` | `#F87171` | **Genuine risk only** (SPEC §9) |

Zone accents map to physics, not decoration: green = electrical work that moves you,
amber = electrical work that warms you, orange = work lost to the air.

### Contrast (WCAG AA)
- `--hr-text` on `--hr-void` → 14.8:1 ✓
- `--hr-text-dim` on `--hr-void` → 6.4:1 ✓
- `--hr-energy` on `--hr-void` → 11.2:1 ✓
- Energy green on `--hr-surface` for small text → 10.1:1 ✓

---

## Typography (SPEC §9)

- **Display:** `Georgia, Cambria, serif` — headlines, figures.
- **Body:** system sans stack.
- **Numerals:** `font-variant-numeric: tabular-nums` on all figures
  (skill rule `number-tabular` — stops cost/range digits jittering on hover).
- Scale: 12 / 14 / 16 / 18 / 24 / 32 / 48 / 60.

---

## Effects

- Glass: `rgba(11,18,32,0.55)` + `backdrop-filter: blur(14px)` + 1px `--hr-border`.
- Glow: layered `box-shadow` in the zone's accent at 12% / 4% alpha. No `filter: blur()` on
  large nodes — it forces repaint.
- Aurora: two radial gradients, mouse-parallaxed via `transform: translate3d()` only.
- Elevation scale: 0 / 8 / 24 / 48px blur. No ad-hoc shadows.

---

## Motion (tier: Complex — `--motion 8`)

Implemented with **framer-motion** (not GSAP). The skill's Complex-tier presets set the
*intent*; framer's `useInView` + spring translate them into a form that fails open (see below).

Spring token: `{ type: 'spring', stiffness: 100, damping: 20 }`. Explode uses a springier
`{ stiffness: 120, damping: 14 }` so parts overshoot slightly. Continuous loops:
`repeat: Infinity`.

| Use | Implementation |
|---|---|
| Scroll reveal | `Reveal` / `FadeUp` — `useInView(once)` drives `initial→animate` with the spring token, children staggered 100ms |
| Section / page mount | `PageTransition` — 0.8s opacity rise |
| Parallax depth | one springed pointer `MotionValue` pair, scaled per layer: aurora 0.5×, particles 0.8×, car 1× (+ small `rotateY`) |
| Car life | float `y:[-6,6]` 4s · per-zone breathing `opacity:[0.2,0.5]` 3s · energy flows `strokeDashoffset:[0,-40]` linear |
| Explode view | each part `animate={{x,y}}` on the springier token |
| Card hover | `whileHover={{ scale:1.03, y:-8 }}` + brighter glass border/shadow |
| Advisor input | pulsing `boxShadow` loop, 3s |

**Rules.** `transform`/`opacity`/`strokeDashoffset` only — never layout. Stagger ≤8 children.
Pointer parallax uses `MotionValue`s (no React re-render per move). **No SplitText** (paid Club
plugin) — headlines are plain text.

**Fail-open (non-negotiable, CLAUDE.md credibility).** Content must never be stranded invisible:
- Reveals base on `once:true` so a resize can't re-hide them, and carry `.hr-fadeup`, which a
  `<noscript>` rule in `app/layout.tsx` forces visible for no-JS.
- The dark page background lives **outside** the `PageTransition` fade, so a stalled mount tween
  (e.g. tab loaded in the background, where rAF is paused) shows the brand surface, never white.

### prefers-reduced-motion
Non-negotiable (skill §1 `reduced-motion`). When set: canvas particles do not start, aurora
stops tracking, tilt is disabled, explode toggle cuts instead of tweens, reveals render at
final state. **All content and every hover panel stays reachable** — motion is never the only
route to information.

---

## Content rules (CLAUDE.md — these outrank aesthetics)

1. **Every figure on this page comes from the physics engine.** The featured cards call the
   same `derive()` the model pages call. No hand-typed numbers, ever.
2. **Every hero panel constant is imported from `lib/physics/constants.ts`** — not
   transcribed. If a constant changes, the hero changes with it. Panels carry the same
   PROVISIONAL labels the source comments carry.
3. **Regen braking is shown as not modelled**, because `journey.ts` says it isn't. A panel
   that invented a regen equation would breach non-negotiables 1 and 3.
4. **Claims are limited to what is true on deploy day** (SPEC §11): "computed", "physics-based",
   "published in full". Never "validated", never "peer-reviewed", no validation-error figure —
   the Simulink reference data does not exist yet.
5. **Generic car silhouette.** No manufacturer trade dress — the footer claims no
   manufacturer affiliations, and the art must not contradict it.
