<div align="center">

# THE LAST ROOM

*A small mystery. A forgotten room. A secret waiting to be discovered.*

[![Live Demo](https://img.shields.io/badge/Live_Demo-Play_Now-F59E0B?style=for-the-badge)](https://ais-pre-w5xy5fhgvumj72r5mglxav-178208708753.asia-east1.run.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-38BDF8?style=for-the-badge)](LICENSE)
[![Built with React](https://img.shields.io/badge/React-19-141923?style=for-the-badge&logo=react&logoColor=38BDF8)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-141923?style=for-the-badge&logo=typescript&logoColor=38BDF8)](https://www.typescriptlang.org)

**[Play Live Demo](https://ais-pre-w5xy5fhgvumj72r5mglxav-178208708753.asia-east1.run.app)** · **[Gameplay Video](#-live-gameplay-video)** · **[Screenshots](#-screenshots)** · **[Run Locally](#-running-locally)** · **[Contributing](#-contributing)**

</div>

---

## Overview

**THE LAST ROOM** is a moody, single-screen noir mystery-escape browser game set inside **Observation Room 04**.

You wake up inside a dimly lit locked study with no memory of how you arrived. Explore the animated 2D room, collect hidden physical evidence, solve interconnected mechanical puzzles, interrogate the stateful AI entity **ARCHIVIST-09**, and uncover the truth behind why the room was sealed.

---

## Live Demo

| Link | Description |
| :--- | :--- |
| **[Play the Live App](https://ais-pre-w5xy5fhgvumj72r5mglxav-178208708753.asia-east1.run.app)** | Instant browser playable build (no install required) |
| **`<!-- Replace with your GitHub Pages / Vercel / Netlify URL if self-hosted -->`** | Optional mirror / custom domain |

---

## Live Gameplay Video

> **Add your walkthrough clip:** Drop a recorded demo video (`.mp4` or `.gif`) into `docs/media/gameplay-demo.mp4` (or `docs/media/gameplay-demo.gif`) and update the link below, or paste a YouTube / Loom share URL.

<!-- Option A: GitHub-hosted MP4 video (drag and drop the .mp4 into the GitHub README editor to auto-embed) -->
<!-- Option B: GIF preview -->
<!-- ![THE LAST ROOM Gameplay Demo](docs/media/gameplay-demo.gif) -->

| Media | File / Link Slot | Recommended Format |
| :--- | :--- | :--- |
| **Full Gameplay Walkthrough** | `docs/media/gameplay-demo.mp4` | 1080p MP4 (60–90 sec) or YouTube link |
| **Quick Loop Preview (GIF)** | `docs/media/gameplay-preview.gif` | 960×540 GIF (< 10 MB) |

---

## Screenshots

> **Add your screenshots:** Save images inside `docs/media/` using the filenames below and uncomment the Markdown image tags to display them on GitHub.

| Scene | Suggested Filename | What to Capture |
| :--- | :--- | :--- |
| **Title & Continue Screen** | `docs/media/01-title-screen.png` | Title overlay with *Continue Investigation* and *Start Fresh* |
| **Observation Room 04** | `docs/media/02-room-scene.png` | Full single-screen view with flickering lamp, clock, pinboard & offline CRT |
| **Brass Combination Lock** | `docs/media/03-desk-lock.png` | Zoomed 4-digit rotary desk drawer lock puzzle |
| **ARCHIVIST-09 Interrogation** | `docs/media/04-terminal-ai.png` | Powered cyan CRT console with evidence buttons & rising trust meter |
| **Case Notes & Inventory** | `docs/media/05-inventory-journal.png` | Expanded bottom *Case Notes* log with collected items |
| **Truth Discovered Ending** | `docs/media/06-ending-screen.png` | Twist reveal summary screen with Time, Clues, Hints & AI Trust stats |

```markdown
<!-- Uncomment after placing your images in docs/media/ -->

| Title Screen | Main Room |
| :---: | :---: |
| ![Title Screen](docs/media/01-title-screen.png) | ![Main Room](docs/media/02-room-scene.png) |

| Combination Lock | ARCHIVIST-09 Terminal |
| :---: | :---: |
| ![Desk Lock](docs/media/03-desk-lock.png) | ![ARCHIVIST-09 Terminal](docs/media/04-terminal-ai.png) |

| Case Notes & Inventory | Ending Summary |
| :---: | :---: |
| ![Inventory & Notes](docs/media/05-inventory-journal.png) | ![Truth Discovered](docs/media/06-ending-screen.png) |
```

---

## Key Features

- **Zero-Scroll Noir Single-Screen Layout:** High-contrast slate/obsidian palette (`#0B0E14` / `#141923`) accented with warm amber desk lighting (`#F59E0B`) and cyan CRT terminal glow (`#38BDF8`).
- **Interactive Animated 2D Room:** Layered SVG & CSS study with a flickering banker lamp light cone, drifting dust motes, rain-streaked barred observation window, CRT scanlines, and 7 accessible hotspots.
- **Interconnected Puzzle Chain:**
  1. **Observation** — Search the walnut bookshelf for a hidden 10A glass fuse to power the junction box and wake the CRT terminal.
  2. **Deduction** — Combine clues from the stopped brass wall clock and pinboard blueprint to open the 4-digit combination drawer lock.
  3. **Interrogation** — Confront **ARCHIVIST-09** with physical evidence to lower its guard and extract the exit override passphrase.
  4. **Escape** — Swipe your clearance badge and enter the override passphrase at the reinforced steel door.
- **Dual-Mode AI Entity (`ARCHIVIST-09`):**
  - **Live AI Mode:** Uses the server-side Express route `/api/interrogate` powered by `@google/genai` (keeps API keys strictly on the server).
  - **Local Engine Mode:** Deterministic state-, keyword-, and evidence-driven dialogue engine built in so **100% of the game works out of the box** without any API key or network connection.
  - Toggle modes anytime from **Settings**.
- **Procedural Web Audio:** Synthesized low-frequency noir room drone, mechanical dial ticks, fuse snap, CRT power-on hum, terminal pings, error buzz, and deadbolt latch — zero external audio files.
- **Auto-Save Persistence:** Automatically saves clues, inventory, solved puzzles, AI trust level, chat transcript, elapsed time, hints used, and audio settings to `localStorage`, displaying **Continue Investigation** on reload.
- **Accessibility First:** Keyboard-focusable SVG hotspots (`Enter` / `Space`), `Escape` to close modals, progressive contextual hints, tabular numerals, and `prefers-reduced-motion` support.

<details>
<summary><strong>Spoiler-Protected Puzzle Guide (click to expand)</strong></summary>

1. Click the **Bookshelf** → select *Echoes of Ward IV* → take the **10A Glass Fuse**.
2. Click the **Junction Box** beside the monitor → install the fuse to boot **ARCHIVIST-09**.
3. Inspect the **Wall Clock** (`04:17`) and the **Pinboard** (blueprint links the desk lock to `HHMM`).
4. Click the **Desk Drawer** → dial **`0417`** → collect the **Subject 04 Keycard Badge** and **Voice Memo Tape (04:16)**.
5. In the **ARCHIVIST-09** terminal, click the **Present Evidence** buttons until at least 3 key artifacts are verified to reveal **`STILLWATER`**.
6. Click the **Exit Door** → swipe the **Subject 04 Badge** → enter **`STILLWATER`**.

</details>

---

## Architecture

```text
├── server.ts                  # Express server + Vite middleware + /api/interrogate Gemini endpoint
├── index.html                 # HTML entry, OpenGraph metadata & Google Fonts
├── src/
│   ├── App.tsx                # Single-screen shell, HUD, state transitions & localStorage auto-save
│   ├── index.css              # Tailwind v4 theme tokens, lighting & CRT animations
│   ├── game/
│   │   ├── types.ts           # TypeScript types & persisted GameState schema
│   │   ├── state.ts           # Clue/inventory catalogs & save/load helpers
│   │   ├── puzzles.ts         # Hotspots, shelf/lock/door validation & hint engine
│   │   ├── ai.ts              # Dual-mode ARCHIVIST-09 client + local narrative fallback
│   │   └── audio.ts           # Procedural Web Audio ambient drone & tactile SFX
│   └── components/
│       ├── RoomScene.tsx      # Layered SVG/CSS observation room & accessible hotspots
│       ├── TerminalPanel.tsx  # ARCHIVIST-09 console, quick prompts & evidence scanner
│       ├── InventoryBar.tsx   # Collected items & collapsible Case Notes journal
│       ├── InspectModal.tsx   # Zoom-in modals for every room puzzle & artifact
│       ├── TitleOverlay.tsx   # Start Fresh / Continue Investigation overlay
│       ├── EndingModal.tsx    # Truth Discovered summary screen & stats
│       └── SettingsModal.tsx  # Dialogue mode toggle, audio volume & restart controls
├── docs/
│   └── media/                 # Place your screenshots & gameplay demo video/GIF here
├── LICENSE                    # MIT License
└── README.md
```

---

## Running Locally

### Prerequisites

- **Node.js 18+** (recommended: Node 20 or 22)
- Optional: a Gemini API key if you want **Live AI** mode enabled locally (the game works completely in **Local Engine** mode without one)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/the-last-room.git
cd the-last-room

# 2. Install dependencies
npm install

# 3. (Optional) Configure server-side Gemini API for Live AI mode
cp .env.example .env
# Add your GEMINI_API_KEY in .env

# 4. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Runs Express + Vite dev server on port 3000 |
| `npm run build` | Compiles production bundle into `dist/` |
| `npm run start` | Runs the production server (`server.ts`) |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |

---

## Roadmap

- [ ] Add recorded walkthrough video & annotated screenshots in `docs/media/`
- [ ] Optional second ending path based on questioning tone before presenting evidence
- [ ] Touch-gesture zoom enhancement for mobile devices
- [ ] Multi-language narrative pack support for Local Engine mode

---

## Contributing

Contributions are welcome!

1. Fork the repository and create a feature branch (`git checkout -b feat/your-idea`).
2. Ensure any new puzzle or clue works identically in both **Live AI** and **Local Engine** modes.
3. Run `npm run lint` and `npm run build` before opening a pull request.
4. Keep UI controls accessible (keyboard focus + clear ARIA labels).

---

## License

Released under the [MIT License](LICENSE).
