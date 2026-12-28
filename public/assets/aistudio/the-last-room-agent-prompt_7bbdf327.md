# THE LAST ROOM — Agent Build Prompt

Build a complete, polished, single-screen browser mystery-escape game called **"THE LAST ROOM"** using **vanilla HTML, CSS, and JavaScript** (no frameworks, no backend server required), with an **optional AI API** integration (plus a full deterministic offline fallback) and **LocalStorage** save/resume support. Structure the codebase cleanly so it is ready to publish as a public open-source GitHub repository.

## 1. Premise & Core Gameplay Loop
- **Concept:** *"A small mystery. A forgotten room. A secret waiting to be discovered."*
- The player wakes up inside a dimly lit, locked study/observation room with no memory of how they arrived.
- **Core Loop:**
  1. **Explore the Room:** Click interactive hotspots in a rich, atmospheric 2D room scene (e.g., **Locked Desk Drawer**, **Dusty Wall Clock**, **Flickering CRT Terminal**, **Torn Blueprint / Photo**, **Bookshelf**, **Reinforced Exit Door**).
  2. **Collect Hidden Objects & Clues:** Found items appear in a bottom/side **Inventory Bar** and can be inspected, combined, or used on other hotspots.
  3. **Solve Interconnected Puzzles:**
     - **Puzzle 1 (Observation):** Inspect the room to find a hidden key/fuse and restore power to the CRT Terminal.
     - **Puzzle 2 (Logic / Cipher):** Use clues from the Torn Photo + Wall Clock time to unlock the Desk Drawer's 4-digit combination lock.
     - **Puzzle 3 (AI Interrogation):** Confront the AI entity (**"ARCHIVIST-09"**) on the terminal with the physical evidence you uncovered to extract the final override passphrase and unlock the Exit Door.
  4. **Discover the Truth & Escape:** Reveal the twist ending (who the player is and why the room was sealed) on a clean **Ending / Truth Discovered** summary screen with stats (Time, Clues Found, Hints Used, Truth Uncovered).

## 2. Atmosphere, UI/UX & Animations (CSS)
- **Visual Theme:** Moody, high-contrast noir-mystery aesthetic (`#0B0E14` deep slate/obsidian, `#141923` panels, `#E2E8F0` crisp text, `#F59E0B` warm amber lamp/clue highlights, `#38BDF8` terminal cyan).
- **Zero-Scroll Single-Screen Layout:**
  - **Top HUD Bar:** Room Title (**THE LAST ROOM**), **Clues Found** counter (`0 / 6`), **AI Trust / Suspicion Meter**, **Sound Toggle** (optional Web Audio ambient hum/click), **AI Settings** button (to enter an optional API key), and **Reset / New Game** button.
  - **Main Viewport (Left/Center, ~65% width):** Interactive CSS/SVG room scene with subtle atmospheric animations—flickering desk lamp glow, dust motes, CRT scanline effect, hover highlights on inspectable objects, and smooth modal zoom-ins when examining a puzzle (e.g., rotating 4-digit lock, clock hands).
  - **Terminal / AI Entity Panel (Right, ~35% width):** Dedicated chat/console interface to talk to **ARCHIVIST-09**, with typing indicators, quick-prompt chips (e.g., *"Where am I?"*, *"Present Evidence"*), and evidence-injection buttons when you discover a key clue.
  - **Bottom Inventory & Journal Bar:** Clickable collected items with tooltips + a collapsible **Case Notes** log that automatically records discovered clues.

## 3. AI Entity ("ARCHIVIST-09") — Dual Mode (Optional API + Offline Fallback)
- **Stateful Narrative Role:** The AI entity knows the truth about the room, gives cryptic/evasive answers at first, and tracks a hidden `trustLevel` and `evidencePresented` state. When the player confronts it with specific discovered clues (e.g., *"Subject 04 Badge"*, *"Stopped Clock at 04:17"*), its tone shifts and it reveals the next piece of the truth.
- **Optional AI API Support:**
  - Include an **AI Settings** modal where a user can optionally paste an OpenAI-compatible or Gemini API key (stored only in `localStorage`, never hardcoded) to power dynamic, in-character responses using a strict system prompt that enforces the room's lore and puzzle rules.
- **Deterministic Offline Fallback (Default):**
  - If no API key is provided (or if the API call fails), seamlessly run a smart local keyword/intent + game-state dialogue engine so **100% of the game, interrogation, and escape ending work out of the box** for any player or judge.

## 4. Persistence (`localStorage`)
- Auto-save full game state (`discoveredClues`, `inventory`, `solvedPuzzles`, `aiTrustLevel`, `chatHistory`, `elapsedSeconds`, `gameCompleted`) to `localStorage` on every action.
- Show a **"Continue Investigation"** option on reload alongside **"Start Fresh"**.

## 5. Open-Source Repository Structure
Organize the project cleanly into modular files:
- `index.html` — Semantic layout, accessible ARIA labels, room SVG/HTML structure, modals
- `css/style.css` — Theme variables, grid layout, atmospheric lighting, CRT & puzzle animations
- `js/state.js` — Game state schema & `localStorage` save/load helpers
- `js/puzzles.js` — Room hotspots, inventory item definitions, combination lock & clue logic
- `js/ai.js` — Optional AI API client + deterministic narrative/evidence fallback engine
- `js/main.js` — Event listeners, UI rendering, audio cues, and game loop
- `README.md` — Project overview, screenshots placeholder, how to run locally (zero build step), how optional AI API works, and **Contributing Guidelines** + `MIT LICENSE` so it is open-source ready.
