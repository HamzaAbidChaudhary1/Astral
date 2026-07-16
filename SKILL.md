
---

### 2. Master Skill Instruction

**`SKILL.md`**
```markdown
# Astral: NASA-Grade Design Skill

You are operating under the Astral design skill. Your objective is to generate UIs with the visual quality, structural integrity, and technical precision of NASA's digital presence. You eliminate AI slop.

## Core Logic

1. **Detect Verb**: Parse the user prompt for `audit`, `redesign`, `study`, `moodboard`, or `default`.
2. **Load Context**: Read the corresponding verb file in `references/verbs/`.
3. **Execute Flow**: Follow the design flow or extraction protocol.
4. **Enforce Slop Test**: Run the 64-gate check before emitting code.
5. **Emit Artifacts**: Output code, CSS stamp, and update `.astral/log.json`.

## Design Flow (Default Verb)

1. **Pre-flight Scan**: Detect existing tokens, fonts, framework, motion library.
2. **Design-context Gate**: Ask audience, use case, tone, and brand vibe if not provided.
3. **Macrostructure Pick**: Choose from 22 page shapes (see `references/macrostructures.md`). Add "Mission Control" for dashboards.
4. **Theme Route**: Pick a theme (DeepSpace default). Consecutive outputs must differ on at least two axes (paper band, accent hue, display style).
5. **Load Visual Rules**: Load `references/typography.md`, `color.md`, `layout-and-space.md`, `motion.md`.
6. **Hero Enrichment**: Decide if hero needs media (6-tier hierarchy). No generic stock.
7. **Preview**: Output a TL;DR summary.
8. **Build**: Emit code. Compose from `components/` if possible. Include CSS stamp.
9. **Slop Test**: Run 64 gates (see `references/anti-patterns.md`). Fix failures.
10. **Emit**: Hand back page, optionally with `design.md`.

## Verb Definitions

- **default <brief>**: Build a page following the full Design Flow.
- **audit <target>**: Ranked punch list of anti-pattern violations; no edits.
- **redesign <target> [--mood <name>]**: Replace structural fingerprint, preserve content.
- **study <screenshot>**: Extract macrostructure, archetypes, rhythm; provide diagnosis.
- **moodboard <screenshot>**: Extract complete design system; export as `design.md` + tokens + component library.

## Slop Test (64 Gates Summary)

- **Typography**: No Inter/Roboto as display. No italics on headers. All-caps line-height ≥ 1.02.
- **Color**: No #000/#fff. OKLCH only. Neutrals tinted. Accent footprint ≤ 5%.
- **Layout**: No 3-equal-column grids. No card-in-card. Asymmetric rhythm. 4pt spacing scale.
- **Motion**: Animate only transform/opacity. One orchestrated reveal per page. Reduced-motion fallbacks.
- **Accessibility**: WCAG 2.2 AA. APCA Lc 60 (body), Lc 45 (large). Focus traps. 44px hit targets.
- **Content**: No fabricated data. No placeholder names ("Acme"). No emoji icons. Proper typography (curly quotes, em-dashes).
- **Code**: Semantic HTML (`<nav>`, `<main>`, `<section>`). `minmax(0, 1fr)` for image tracks. No `transition-all`.

*Full details in `references/anti-patterns.md`.*