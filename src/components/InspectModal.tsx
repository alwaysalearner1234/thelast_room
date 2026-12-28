import { useState } from 'react';
import {
  checkDoorPassphrase,
  checkDrawerCode,
  isDrawerUnlocked,
  isTerminalPowered,
  SHELF_BOOKS,
} from '../game/puzzles';
import { INVENTORY_CATALOG } from '../game/state';
import type { GameState, HotspotId, ItemId } from '../game/types';

export type ModalTarget =
  | { type: 'hotspot'; id: Exclude<HotspotId, 'terminal'> }
  | { type: 'item'; id: ItemId }
  | null;

interface InspectModalProps {
  target: ModalTarget;
  state: GameState;
  onClose: () => void;
  onTakeFuse: () => void;
  onRecordClock: () => void;
  onTakePhoto: () => void;
  onInstallFuse: () => void;
  onDrawerDigitChange: (digits: [number, number, number, number]) => void;
  onUnlockDrawer: () => void;
  onSwipeBadge: () => void;
  onEscapeDoor: () => void;
  onPlayClick: () => void;
  onPlayDial: () => void;
  onPlayError: () => void;
}

export function InspectModal({
  target,
  state,
  onClose,
  onTakeFuse,
  onRecordClock,
  onTakePhoto,
  onInstallFuse,
  onDrawerDigitChange,
  onUnlockDrawer,
  onSwipeBadge,
  onEscapeDoor,
  onPlayClick,
  onPlayDial,
  onPlayError,
}: InspectModalProps) {
  const [selectedBookId, setSelectedBookId] = useState<number>(1);
  const [drawerError, setDrawerError] = useState(false);
  const [passphraseInput, setPassphraseInput] = useState('');
  const [doorFeedback, setDoorFeedback] = useState<string | null>(null);
  const [doorShake, setDoorShake] = useState(false);
  const [clockShaken, setClockShaken] = useState(false);

  if (!target) return null;

  const hasFuse = state.discoveredClues.includes('glass_fuse');
  const powered = isTerminalPowered(state);
  const drawerOpen = isDrawerUnlocked(state);
  const hasPhoto = state.discoveredClues.includes('torn_photo');
  const hasBadge = state.inventory.includes('subject_badge');

  let objCode = 'EV-00';
  let title = '';
  let subtitle = '';
  let content: React.ReactNode = null;

  if (target.type === 'item') {
    const item = INVENTORY_CATALOG[target.id];
    objCode = 'SPECIMEN';
    title = item.name;
    subtitle = 'CATALOGED EVIDENCE · WARD IV';
    content = (
      <div className="space-y-4">
        <div className="aged-paper p-5">
          <div className="flex items-center justify-between border-b border-[#3A3022]/35 pb-2 font-mono text-[10px] tracking-[0.14em] text-[#6B2D26]">
            <span>ARCHIVE COPY // RESTRICTED</span>
            <span>FILE 04-VANCE</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#1E1B14]">
            {item.description}
          </p>
          <p className="mt-3 border border-[#3A3022]/35 bg-[#B8AE94] px-3 py-2.5 text-xs leading-relaxed text-[#221E16]">
            {item.inspectNote}
          </p>
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="border border-[#C89B54]/65 bg-[#0D130F] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#E2B874] hover:bg-[#C89B54] hover:text-[#060906] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  } else {
    switch (target.id) {
      case 'bookshelf': {
        objCode = 'OBJ-01';
        title = 'Archival Shelving Unit';
        subtitle = 'UNIT ARC 01-B · SHELF TWO';
        const activeBook = SHELF_BOOKS.find((b) => b.id === selectedBookId) ?? SHELF_BOOKS[1];
        content = (
          <div className="space-y-4">
            <p className="font-mono text-xs leading-relaxed text-[#9FA89B]">
              Dust coats every spine except one leather ledger pushed slightly proud of the shelf. Select a volume to pull it free.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SHELF_BOOKS.map((book) => {
                const isSelected = book.id === selectedBookId;
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => {
                      onPlayClick();
                      setSelectedBookId(book.id);
                    }}
                    className={`flex flex-col items-start border p-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-[#E2B874] bg-[#1A160D]'
                        : 'border-[#2E382F] bg-[#070A07] hover:border-[#C89B54]/55'
                    }`}
                  >
                    <span
                      className="mb-2 block h-1 w-8"
                      style={{ backgroundColor: book.isHollow ? '#C89B54' : '#58665A' }}
                    />
                    <span className="font-mono text-[11.5px] font-semibold text-[#D4CFC0] leading-snug">
                      {book.title}
                    </span>
                    <span className="mt-1 font-mono text-[10px] text-[#7A827A]">
                      {book.author}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="aged-paper p-4">
              <div className="border-b border-[#3A3022]/30 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#221E16]">
                {activeBook.title} — {activeBook.author}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#252118]">
                {activeBook.flavor}
              </p>

              {activeBook.isHollow && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#3A3022]/30 pt-3">
                  {hasFuse ? (
                    <span className="font-mono text-xs font-semibold text-[#2B5232]">
                      [COLLECTED] 10A Glass Cartridge Fuse
                    </span>
                  ) : (
                    <>
                      <span className="font-mono text-xs font-semibold text-[#7A3026]">
                        HOLLOW CAVITY: 10A Glass Fuse
                      </span>
                      <button
                        type="button"
                        onClick={onTakeFuse}
                        className="border border-[#1A1712] bg-[#1F1C15] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#E2B874] hover:bg-[#332B1D] transition-colors"
                      >
                        Take Glass Fuse
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        );
        break;
      }

      case 'clock': {
        objCode = 'OBJ-02';
        title = 'Institutional Wall Clock';
        subtitle = 'UNIT 04 · MECHANISM SEIZED';
        content = (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-6 border border-[#2F3A30] bg-[#060906] p-5">
              <svg
                viewBox="0 0 180 180"
                className={`h-40 w-40 shrink-0 ${clockShaken ? 'animate-lock-shake' : ''}`}
                aria-label="Enlarged institutional wall clock stopped at 04:17"
              >
                <circle cx="90" cy="90" r="82" fill="#1E1F1A" stroke="#615843" strokeWidth="6" />
                <circle cx="90" cy="90" r="72" fill="#232119" stroke="#3D382B" strokeWidth="2" />
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 - 90) * (Math.PI / 180);
                  const x1 = 90 + Math.cos(angle) * 56;
                  const y1 = 90 + Math.sin(angle) * 56;
                  const x2 = 90 + Math.cos(angle) * 66;
                  const y2 = 90 + Math.sin(angle) * 66;
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={i % 3 === 0 ? '#D4CFC0' : '#736E5E'}
                      strokeWidth={i % 3 === 0 ? 3 : 1.5}
                    />
                  );
                })}
                <text x="90" y="34" textAnchor="middle" fill="#A8A18E" fontSize="11" fontFamily="IBM Plex Mono, monospace">12</text>
                <text x="147" y="94" textAnchor="middle" fill="#A8A18E" fontSize="11" fontFamily="IBM Plex Mono, monospace">03</text>
                <text x="90" y="153" textAnchor="middle" fill="#A8A18E" fontSize="11" fontFamily="IBM Plex Mono, monospace">06</text>
                <text x="33" y="94" textAnchor="middle" fill="#A8A18E" fontSize="11" fontFamily="IBM Plex Mono, monospace">09</text>
                <line x1="90" y1="90" x2="119" y2="114" stroke="#D4CFC0" strokeWidth="5" strokeLinecap="square" />
                <line x1="90" y1="90" x2="144" y2="101" stroke="#C89B54" strokeWidth="3" strokeLinecap="square" />
                <circle cx="90" cy="90" r="5" fill="#B23E35" />
                <path d="M38 44 L84 82 L106 58 M84 82 L58 118 M84 82 L122 132" stroke="rgba(212,207,192,0.24)" strokeWidth="1.2" fill="none" />
              </svg>

              <div className="space-y-3 text-center sm:text-left">
                <div className="font-mono text-3xl font-semibold tracking-[0.18em] phosphor-amber tabular-nums">
                  04:17
                </div>
                <p className="font-mono text-xs leading-relaxed text-[#A5AEA5]">
                  The hands refuse to budge. Scratched into the rusted inner bezel with a key edge:
                </p>
                <div className="aged-paper px-3 py-2 text-xs text-[#221E16]">
                  "Memory suspension began when the mains dropped."
                </div>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onPlayClick();
                      setClockShaken(true);
                      setTimeout(() => setClockShaken(false), 380);
                      onRecordClock();
                    }}
                    className="border border-[#E2B874] bg-[#C89B54] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#060906] hover:bg-[#E2B874] transition-colors"
                  >
                    {state.discoveredClues.includes('clock_0417')
                      ? 'Logged · Test Hands'
                      : 'Log Time in Case Notes'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
        break;
      }

      case 'pinboard': {
        objCode = 'OBJ-03';
        title = 'Investigation Pinboard';
        subtitle = 'EVIDENCE TAG EV-02 · ROOM 04';
        content = (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="border border-[#4E736A]/65 bg-[#0A1411] p-4 font-mono">
                <div className="text-[10px] tracking-[0.14em] phosphor-green">
                  SECTOR IV // DESK LOCK SPEC
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                  <div className="border border-[#4E736A]/55 bg-[#060C0A] p-2 text-center">
                    <div className="text-[9.5px] text-[#6B877F]">DIAL 1–2</div>
                    <div className="mt-1 font-semibold text-[#D4CFC0]">HOUR</div>
                  </div>
                  <div className="border border-[#4E736A]/55 bg-[#060C0A] p-2 text-center">
                    <div className="text-[9.5px] text-[#6B877F]">DIAL 3–4</div>
                    <div className="mt-1 font-semibold text-[#D4CFC0]">MINUTE</div>
                  </div>
                </div>
                <p className="mt-3 text-[11.5px] leading-relaxed text-[#95A89E]">
                  Red ink scrawled across the margin:
                  <span className="mt-1 block text-[#E2B874]">
                    "Set the drawer lock to the exact minute the room went dark."
                  </span>
                </p>
              </div>

              <div className="aged-paper p-3">
                <div className="relative h-32 border border-[#3A3022]/40 bg-[#0D110E] flex items-end justify-center gap-6 overflow-hidden">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-[#2A332C]" />
                    <div className="h-12 w-14 rounded-t-xl bg-[#2A332C] mt-1" />
                  </div>
                  <div className="relative flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-[#3A433B]" />
                    <div className="h-12 w-14 rounded-t-xl bg-[#3A433B] mt-1" />
                    <span className="pointer-events-none absolute top-0 font-mono text-3xl font-bold text-[#B23E35] leading-none">
                      ×
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-[11.5px] leading-snug text-[#252017]">
                  "If I forget why I locked us in, trust the badge inside."
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2E382F] pt-3">
              {hasPhoto ? (
                <span className="font-mono text-xs text-[#8CBC91]">
                  [LOGGED] Saved to Evidence Tray &amp; Case Notes
                </span>
              ) : (
                <span className="font-mono text-[11px] text-[#8E968D]">
                  Presentable to ARCHIVIST-09 once terminal power is restored.
                </span>
              )}
              {!hasPhoto ? (
                <button
                  type="button"
                  onClick={onTakePhoto}
                  className="shrink-0 border border-[#E2B874] bg-[#C89B54] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#060906] hover:bg-[#E2B874] transition-colors"
                >
                  Collect Evidence
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="shrink-0 border border-[#3E493F] bg-[#0F1510] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[#D4CFC0] hover:border-[#C89B54]"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        );
        break;
      }

      case 'fusebox': {
        objCode = 'OBJ-04';
        title = 'Mains Junction Box';
        subtitle = powered ? 'CIRCUIT LIVE · 250V / 10A' : 'BREAKER OPEN · FUSE BLOWN';
        content = (
          <div className="space-y-4">
            <div className="hazard-stripe h-2.5 w-full opacity-80" />
            <div className="flex flex-col sm:flex-row items-center gap-5 border border-[#2F3A30] bg-[#060906] p-5">
              <div className="flex h-28 w-24 shrink-0 flex-col items-center justify-center border border-[#3A453B] bg-[#0E1410]">
                {powered ? (
                  <>
                    <div className="flex h-16 w-8 flex-col items-center justify-between border border-[#C89B54] bg-[#C89B54]/15 p-1">
                      <span className="h-2 w-full bg-[#8D8978]" />
                      <span className="h-8 w-0.5 bg-[#EFE0BE]" />
                      <span className="h-2 w-full bg-[#8D8978]" />
                    </div>
                    <span className="mt-2 font-mono text-[10px] text-[#8CBC91]">LIVE</span>
                  </>
                ) : (
                  <>
                    <div className="flex h-16 w-8 items-center justify-center border border-dashed border-[#697269] font-mono text-[10px] text-[#697269]">
                      10A
                    </div>
                    <span className="mt-2 font-mono text-[10px] text-[#C44A40]">OPEN</span>
                  </>
                )}
              </div>

              <div className="space-y-3 text-center sm:text-left">
                <p className="font-mono text-xs leading-relaxed text-[#B2BAB1]">
                  {powered
                    ? 'The 10A cartridge fuse glows steadily inside its ceramic cradle. Mains power reaches CRT-09.'
                    : hasFuse
                    ? 'The glass tube shattered when the circuit tripped at 04:17. Seat the intact 10A Glass Fuse to restore ARCHIVIST-09.'
                    : 'A blown cartridge fuse lies cracked inside the lower housing. Search the room for a spare 10A fuse.'}
                </p>

                {!powered && hasFuse && (
                  <button
                    type="button"
                    onClick={onInstallFuse}
                    className="border border-[#E2B874] bg-[#C89B54] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#060906] hover:bg-[#E2B874] transition-colors"
                  >
                    Install 10A Glass Fuse
                  </button>
                )}
                {powered && (
                  <span className="font-mono text-xs text-[#8CBC91]">
                    [OK] Terminal CRT-09 Powered
                  </span>
                )}
              </div>
            </div>
          </div>
        );
        break;
      }

      case 'desk_drawer': {
        objCode = 'OBJ-05';
        title = drawerOpen ? 'Unlocked Desk Drawer' : 'Locked Desk Drawer';
        subtitle = drawerOpen ? 'CONTENTS RECOVERED' : '4-DIGIT TUMBLER COMBINATION';

        const adjustDigit = (index: number, delta: number) => {
          onPlayDial();
          setDrawerError(false);
          const next: [number, number, number, number] = [...state.drawerCodeInput] as [
            number,
            number,
            number,
            number,
          ];
          next[index] = (next[index] + delta + 10) % 10;
          onDrawerDigitChange(next);
        };

        const submitCode = () => {
          if (checkDrawerCode(state.drawerCodeInput)) {
            onUnlockDrawer();
          } else {
            onPlayError();
            setDrawerError(true);
            setTimeout(() => setDrawerError(false), 450);
          }
        };

        content = drawerOpen ? (
          <div className="space-y-4">
            <div className="border border-[#78A87E]/55 bg-[#09120B] p-4 space-y-3">
              <div className="font-mono text-xs font-semibold text-[#8CBC91]">
                [UNLOCKED] Two Artifacts Added to Evidence Tray
              </div>
              <div className="aged-paper p-3">
                <div className="font-mono text-xs font-semibold uppercase text-[#1E1A13]">
                  Subject 04 Keycard Badge
                </div>
                <p className="mt-1 text-xs text-[#28241B]">
                  M. VANCE — LEAD ARCHITECT, SUBJECT 04. Magnetic clearance card for the containment exit bulkhead.
                </p>
              </div>
              <div className="aged-paper p-3">
                <div className="font-mono text-xs font-semibold uppercase text-[#6B2D26]">
                  Voice Memo Tape (04:16)
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#28241B]">
                  "ARCHIVIST, seal the room and wipe my short-term cache. Do not let me out until I prove who I am."
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="border border-[#8CBC91] bg-[#78A87E] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#060906] hover:bg-[#9DCAA3] transition-colors"
              >
                Confront ARCHIVIST-09
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="font-mono text-xs leading-relaxed text-[#9FA89B]">
              Four stamped brass wheels lock the center drawer. Align them to the 4-digit time linked by the Pinboard blueprint and Wall Clock.
            </p>
            <div
              className={`flex flex-col items-center justify-center gap-5 border bg-[#060906] p-6 ${
                drawerError
                  ? 'animate-lock-shake border-[#B23E35]'
                  : 'border-[#7A6238]'
              }`}
            >
              <div className="flex items-center gap-3">
                {state.drawerCodeInput.map((digit, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustDigit(idx, 1)}
                      aria-label={`Increase digit ${idx + 1}`}
                      className="flex h-8 w-12 items-center justify-center border border-[#3E473E] bg-[#0F1410] font-mono text-xs text-[#C8C2AE] hover:border-[#E2B874] hover:text-[#E2B874] transition-colors"
                    >
                      ▲
                    </button>
                    <div className="flex h-16 w-12 items-center justify-center border border-[#9E7F46] bg-[#16120B] font-mono text-2xl font-semibold phosphor-amber tabular-nums shadow-inner">
                      {digit}
                    </div>
                    <button
                      type="button"
                      onClick={() => adjustDigit(idx, -1)}
                      aria-label={`Decrease digit ${idx + 1}`}
                      className="flex h-8 w-12 items-center justify-center border border-[#3E473E] bg-[#0F1410] font-mono text-xs text-[#C8C2AE] hover:border-[#E2B874] hover:text-[#E2B874] transition-colors"
                    >
                      ▼
                    </button>
                  </div>
                ))}
              </div>

              {drawerError && (
                <p className="font-mono text-xs text-[#D16B62]">
                  [REJECTED] Tumbler pins remain seized.
                </p>
              )}

              <button
                type="button"
                onClick={submitCode}
                className="border border-[#E2B874] bg-[#C89B54] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#060906] hover:bg-[#E2B874] transition-colors"
              >
                Try Combination
              </button>
            </div>
          </div>
        );
        break;
      }

      case 'exit_door': {
        objCode = 'OBJ-07';
        title = 'Containment Bulkhead Door';
        subtitle = 'DUAL-FACTOR QUARANTINE INTERLOCK';

        const handleTryUnlock = (e: React.FormEvent) => {
          e.preventDefault();
          if (!state.doorBadgeSwiped) {
            onPlayError();
            setDoorFeedback('[ERR] Swipe Subject 04 Keycard Badge first.');
            setDoorShake(true);
            setTimeout(() => setDoorShake(false), 380);
            return;
          }
          if (checkDoorPassphrase(passphraseInput)) {
            onEscapeDoor();
          } else {
            onPlayError();
            setDoorFeedback('[DENIED] Override passphrase invalid. Confront ARCHIVIST-09.');
            setDoorShake(true);
            setTimeout(() => setDoorShake(false), 380);
          }
        };

        content = (
          <div className="space-y-4">
            <div className="hazard-stripe h-2 w-full opacity-75" />
            <div
              className={`space-y-3 border bg-[#060906] p-4 ${
                doorShake ? 'animate-lock-shake border-[#B23E35]' : 'border-[#333D34]'
              }`}
            >
              {/* Step 1: Magnetic Card Reader */}
              <div className="flex flex-wrap items-center justify-between gap-3 border border-[#2F3A30] bg-[#0B100C] p-3.5">
                <div className="min-w-0 font-mono">
                  <div className="text-xs font-semibold text-[#D4CFC0]">
                    01. Magnetic Badge Clearance
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#8E968D]">
                    {state.doorBadgeSwiped
                      ? '[VERIFIED] M. Vance (Subject 04)'
                      : hasBadge
                      ? 'Badge located — ready to swipe.'
                      : 'Locked — recover clearance badge inside room.'}
                  </div>
                </div>
                {state.doorBadgeSwiped ? (
                  <span className="font-mono text-xs font-semibold text-[#8CBC91]">
                    [OK]
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!hasBadge}
                    onClick={() => {
                      setDoorFeedback(null);
                      onSwipeBadge();
                    }}
                    className="shrink-0 border border-[#E2B874] bg-[#C89B54] px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#060906] hover:bg-[#E2B874] disabled:opacity-30 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    Swipe Badge
                  </button>
                )}
              </div>

              {/* Step 2: Override Passphrase */}
              <form
                onSubmit={handleTryUnlock}
                className="space-y-2.5 border border-[#2F3A30] bg-[#0B100C] p-3.5"
              >
                <div className="font-mono text-xs font-semibold text-[#D4CFC0]">
                  02. Override Passphrase
                </div>
                <div className="flex items-stretch gap-2">
                  <input
                    type="text"
                    value={passphraseInput}
                    onChange={(e) => {
                      setPassphraseInput(e.target.value.toUpperCase());
                      setDoorFeedback(null);
                    }}
                    placeholder="ENTER PASSPHRASE"
                    aria-label="Exit door override passphrase"
                    className="min-w-0 flex-1 border border-[#C89B54]/55 bg-[#040604] px-3 py-2 font-mono text-xs tracking-[0.2em] uppercase text-[#EED5A3] placeholder:text-[#555B52] focus:border-[#E2B874] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 border border-[#8CBC91] bg-[#78A87E] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#060906] hover:bg-[#9DCAA3] transition-colors whitespace-nowrap"
                  >
                    Unlock Door
                  </button>
                </div>
                {doorFeedback && (
                  <p className="font-mono text-xs text-[#D16B62]">{doorFeedback}</p>
                )}
              </form>
            </div>
          </div>
        );
        break;
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#030504]/82 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="crt-window animate-modal-settle relative w-full max-w-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-20" />
        {/* Retro CRT Window Header */}
        <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#C89B54]/55 bg-[#0A0E0A] px-4 py-3">
          <div>
            <div className="font-mono text-[10px] tracking-[0.16em] text-[#8CBC91]">
              {objCode} // {subtitle}
            </div>
            <h3 className="mt-0.5 font-display text-2xl font-semibold tracking-wide phosphor-amber uppercase">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspection"
            className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#C89B54]/65 bg-[#0D110C] font-mono text-sm text-[#E2B874] hover:bg-[#C89B54] hover:text-[#060906] transition-colors"
          >
            ×
          </button>
        </div>
        <div className="relative z-10 p-5 bg-[#070A07]">{content}</div>
      </div>
    </div>
  );
}
