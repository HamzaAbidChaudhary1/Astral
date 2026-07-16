markdown
# Astral · Precision Design for AI-Generated UIs

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green)](package.json)

**Astral** is a high-integrity instruction set for AI coding assistants (Claude Code, Cursor, Codex). It eliminates generic "AI slop" by enforcing a rigorous 64-point quality system, forcing generated UIs to achieve professional, structural, and technical precision.

> **⚠️ Important:** The `references/` folder is **mandatory**. The AI must load these files to pass the strict quality gates. Use the installation methods below to ensure everything is bundled correctly.

---

## 🚀 Quick Install

Add the skill to your AI coding assistant in seconds using the standard Skills CLI:

```bash
npx skills add HamzaAbidChaudhary1/Astral
Re-run the same command anytime to pull the latest updates.

📦 Manual Installation
If you prefer a manual setup, copy the entire repository contents (or specific files) to the appropriate location:

Environment	Path	Instructions
Claude Code	~/.claude/skills/astral/	Copy the entire repo (including references/) into this directory.
Cursor	.cursor/rules/astral.mdc	Copy the body of SKILL.md (skip YAML frontmatter). (Note: For full strictness, the AI may need direct access to the references/ folder).
Codex	~/.codex/skills/astral/ (personal)
.codex/skills/astral/ (project)	Copy the entire repo into either location.
✨ Core Features
🛡️ 64-Gate Slop Test — Strict quality gates covering typography, color, layout, motion, accessibility, content, and code structure.

🎨 Advanced Design Tokens — Uses OKLCH color spaces, a 4-pt spacing grid, 12-column asymmetric layouts, and semantic naming.

🧩 Pre-coded Components — Ready-to-use starter components for React, Vue, and Svelte (Hero, Mission Control, Stat Grid, Timeline, Data Table, and more).

⚡ 5 Core Action Verbs — Control exactly how the AI interacts with your code:

default — Standard design generation flow.

audit — Run the full 64-gate slop test on existing files or UIs.

redesign — Replace the structural fingerprint while preserving brand/content.

study — Extract and diagnose the design system of any screenshot or URL.

moodboard — Extract a complete design system (colors, fonts, tokens, components) from a reference URL.

📂 Repository Structure
text
Astral/
├── SKILL.md              # Master instruction file (the core prompt)
├── references/           # CRITICAL: Design rules & Slop Test gates
│   ├── anti-patterns.md  # The 64-point quality checklist
│   ├── color.md          # OKLCH color system & APCA contrast
│   ├── typography.md     # Space Grotesk, Inter, JetBrains Mono rules
│   ├── layout-and-space.md # 12-column grid & 4-pt spacing scale
│   ├── motion.md         # Transform/opacity only, reduced motion support
│   ├── microinteractions.md # 8-state interaction patterns
│   ├── macrostructures.md # 22 distinct page shapes
│   └── ...               # (design-system, copy, component-cookbook, etc.)
├── components/           # Starter UI components by framework
│   ├── react/            # Hero, MissionControl, StatGrid
│   ├── vue/              # Card, Timeline
│   └── svelte/           # DataTable, Navbar
├── site/                 # Local preview/demo page
│   ├── index.html        # UI demo with theme toggles
│   └── tokens.css        # CSS custom properties (DeepSpace, Solar, etc.)
├── package.json          # Dev dependencies (serve)
├── LICENSE               # MIT License
└── README.md             # This file
🖥️ Preview Locally
To see the design tokens and macrostructures in action, run the included demo site:

bash
npm install
npm run dev
This spins up a local preview of the design system, allowing you to toggle between different themes (Deep Space, Solar Flare, Lunar, Nebula) and inspect the strict compliance gates.

🧠 How It Works
When you invoke the skill (e.g., by asking the AI to "design a dashboard" or explicitly calling /astral audit on a page), the AI executes a deterministic workflow:

Pre-flight scan — Validates the environment and loads context.

Context Gate — Checks the references/ folder for design rules.

Macrostructure Pick — Selects one of 22 page shapes (ensuring no two consecutive outputs look the same).

Theme Routing — Applies the default DeepSpace theme or alternates.

Build & Enforce — Generates the UI while continuously running the 64-gate slop test.

Emission — Outputs HTML/CSS/JS that strictly follows the protocol.

🔒 The skill is designed to be strict. If the AI attempts to use banned fonts, pure black/white hex codes, centered-everything layouts, or transition-all, the Slop Test will flag it immediately.

🤝 Contributing
Astral is open-source and community-driven. To contribute:

Fork the repository.

Make your changes (ensure they pass the 64-gate Slop Test logic).

Submit a pull request with a clear description of your modifications.
