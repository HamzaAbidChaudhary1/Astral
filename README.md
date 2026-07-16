# Astral · Precision Design for AI-Generated UIs

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green)](package.json)

> **Eliminate AI slop with a 64-point quality gate system.**

---

## 🧭 At a Glance

| Question | Answer |
| :--- | :--- |
| **📦 What** | A strict, machine-readable instruction set for AI coding assistants that enforces a 64-gate quality test on every generated UI. |
| **👥 Who** | Engineers and teams using **Claude Code**, **Cursor**, or **Codex** who want reliable, professional-grade UI output without babysitting the AI. |
| **🔥 Why different** | Bans generic AI patterns (Inter/Roboto fonts, purple-cyan gradients, 3-column grids, centered heroes, `#000`/`#fff`, `transition-all`). Enforces OKLCH colors, APCA contrast, 22 unique macrostructures, and aerospace-grade microinteractions. |
| **▶️ Click next** | See **"Get Started"** below — install in 5 seconds or preview the design system locally. |

---

## 🚀 Get Started (Click Next)

**Option 1 — Install the skill** (recommended):
```bash
npx skills add HamzaAbidChaudhary1/Astral
Re-run anytime to pull updates.

Option 2 — Preview the design system locally:

bash
git clone https://github.com/HamzaAbidChaudhary1/Astral
cd Astral
npm install && npm run dev
⚠️ Critical: The references/ folder must be present for the AI to pass the 64-gate Slop Test. The npx skills add command bundles everything correctly. If you manually copy just SKILL.md without references/, the strict quality checks will fail.

📦 Manual Installation (if not using npx skills add)
Copy the entire repo (or specific files) to the appropriate location:

Environment	Path	What to copy
Claude Code	~/.claude/skills/astral/	Entire repo (SKILL.md + references/)
Cursor	.cursor/rules/astral.mdc	Body of SKILL.md (skip frontmatter). Note: ensure references/ is accessible.
Codex	~/.codex/skills/astral/	Entire repo (personal or project-scoped)
✨ Core Features
🛡️ 64-Gate Slop Test — Comprehensive gates covering typography, color, layout, motion, accessibility, content, and code structure.

🎨 Advanced Design Tokens — OKLCH color system, 4-pt spacing grid, 12-column asymmetric layouts, and semantic CSS variables.

🧩 Pre-coded Components — Starter components for React (Hero, MissionControl, StatGrid), Vue (Card, Timeline), and Svelte (DataTable, Navbar).

⚡ 5 Action Verbs — Control the AI with precision:

default — Standard design generation flow.

audit — Run the full 64-gate slop test on existing files/URLs.

redesign — Replace the structural fingerprint while preserving content and brand.

study — Extract and diagnose the design system from any screenshot or URL.

moodboard — Extract a complete design system (colors, fonts, tokens, components) from a reference.

📂 Repository Structure
text
Astral/
├── SKILL.md              # Master instruction file (core prompt)
├── references/           # CRITICAL: All Slop Test gates & design rules
│   ├── anti-patterns.md  # The 64-point quality checklist
│   ├── color.md          # OKLCH & APCA contrast rules
│   ├── typography.md     # Space Grotesk, Inter, JetBrains Mono
│   ├── layout-and-space.md # 12-column grid & 4-pt spacing
│   ├── motion.md         # Transform/opacity only, reduced motion
│   ├── microinteractions.md # 8-state interaction patterns
│   ├── macrostructures.md # 22 distinct page shapes
│   └── ...               # (design-system, copy, component-cookbook, etc.)
├── components/           # Starter UI components
│   ├── react/            # Hero, MissionControl, StatGrid
│   ├── vue/              # Card, Timeline
│   └── svelte/           # DataTable, Navbar
├── site/                 # Local preview/demo page
│   ├── index.html        # UI demo with theme toggles
│   └── tokens.css        # CSS custom properties (DeepSpace, Solar, etc.)
├── package.json          # Dev dependencies
├── LICENSE               # MIT License
└── README.md             # This file
🧠 How the Skill Works (Under the Hood)
When invoked, the AI executes a deterministic workflow:

Pre-flight scan — Validates environment and loads context.

Context Gate — Reads all references/ files to load design rules.

Macrostructure Pick — Selects one of 22 page shapes (ensuring no two outputs look the same).

Theme Routing — Applies the default DeepSpace theme (or alternates).

Build & Enforce — Generates UI while continuously running the 64-gate slop test.

Emission — Outputs HTML/CSS/JS that strictly follows the protocol.

🔒 Strict by design: Banned patterns are rejected in real-time. No Inter on headings. No purple-cyan gradients. No centered-everything heroes. No transition-all. If it fails a gate, the AI must revise.

🤝 Contributing
Astral is open-source and community-driven.

Fork the repository.

Make your changes (ensure they pass the 64-gate Slop Test logic).

Submit a pull request with a clear description of your modifications.

📄 License
Distributed under the MIT License. See LICENSE for more information.

🙏 Acknowledgments
Built for the AI engineering community, Astral draws inspiration from precision-critical industries and aerospace-grade design thinking, compiled into a strict, machine-readable rule-set for modern AI coding assistants.
