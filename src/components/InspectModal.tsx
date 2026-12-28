import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  KeyRound,
  Lock,
  Radio,
  Unlock,
  X,
  Zap,
} from 'lucide-react';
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

  let title = '';
  let subtitle = '';
  let content: React.ReactNode = null;

  if (target.type === 'item') {
    const item = INVENTORY_CATALOG[target.id];
    title = item.name;
    subtitle = 'Collected Evidence';
    content = (
      <div className="space-y-4">
        <div className="rounded-lg bg-[#0B0E14] p-5 border border-[#E2E8F0]/10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1A2130] text-[#F59E0B]">
              {target.id === 'glass_fuse' && <Zap className="h-6 w-6" />}
              {target.id === 'subject_badge' && <CreditCard className="h-6 w-6 text-[#38BDF8]" />}
              {target.id === 'incident_log' && <Radio className="h-6 w-6 text-[#FDE68A]" />}
              {target.id === 'torn_photo' && <KeyRound className="h-6 w-6 text-[#BAE6FD]" />}
            </div>
            <div className="space-y-2">
              <p className="text-sm text-[#E2E8F0] leading-relaxed">
                {item.description}
              </p>
              <p className="text-xs font-mono leading-relaxed text-[#FDE68A] bg-[#1A1610] px-3 py-2.5 rounded border border-[#F59E0B]/25">
                {item.inspectNote}
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#1F2937] px-4 py-2 text-xs font-semibold text-[#E2E8F0] hover:bg-[#334155] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  } else {
    switch (target.id) {
      case 'bookshelf': {
        title = 'Walnut Bookshelf';
        subtitle = 'Shelf Two · Four Volumes';
        const activeBook = SHELF_BOOKS.find((b) => b.id === selectedBookId) ?? SHELF_BOOKS[1];
        content = (
          <div className="space-y-4">
            <p className="text-xs text-[#94A3B8]">
              Dust coats every spine except one leather volume sitting slightly forward. Select a book to pull it free.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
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
                    className={`flex flex-col items-start rounded-md p-3 text-left transition-all border ${
                      isSelected
                        ? 'bg-[#1D2534] border-[#F59E0B]/60'
                        : 'bg-[#0B0E14] border-[#E2E8F0]/10 hover:border-[#E2E8F0]/30'
                    }`}
                  >
                    <span
                      className="mb-2 block h-1.5 w-8 rounded-full"
                      style={{ backgroundColor: book.spineAccent }}
                    />
                    <span className="text-xs font-semibold text-[#E2E8F0] leading-snug">
                      {book.title}
                    </span>
                    <span className="mt-1 text-[11px] text-[#64748B]">
                      {book.author}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg bg-[#0B0E14] p-4 border border-[#E2E8F0]/10">
              <div className="text-xs font-semibold text-[#FDE68A]">
                {activeBook.title} — {activeBook.author}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                {activeBook.flavor}
              </p>

              {activeBook.isHollow && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E2E8F0]/10">
                  {hasFuse ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#38BDF8]">
                      <CheckCircle2 className="h-4 w-4" />
                      10A Glass Fuse collected
                    </span>
                  ) : (
                    <>
                      <span className="text-xs text-[#F59E0B]">
                        Hidden compartment: 10A Glass Fuse
                      </span>
                      <button
                        type="button"
                        onClick={onTakeFuse}
                        className="rounded-md bg-[#F59E0B] px-3.5 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-[#FBBF24] transition-colors"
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
        title = 'Dusty Brass Wall Clock';
        subtitle = 'Stopped Mechanism';
        content = (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-6 rounded-lg bg-[#0B0E14] p-5 border border-[#E2E8F0]/10">
              {/* Detailed enlarged clock SVG */}
              <svg
                viewBox="0 0 180 180"
                className={`h-40 w-40 shrink-0 ${clockShaken ? 'animate-lock-shake' : ''}`}
                aria-label="Enlarged wall clock reading 04:17"
              >
                <circle cx="90" cy="90" r="82" fill="#1E1812" stroke="#A67C37" strokeWidth="6" />
                <circle cx="90" cy="90" r="72" fill="#12161E" stroke="#3D3122" strokeWidth="2" />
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
                      stroke={i % 3 === 0 ? '#E2E8F0' : '#64748B'}
                      strokeWidth={i % 3 === 0 ? 3 : 1.5}
                    />
                  );
                })}
                {/* Clear hour digits */}
                <text x="90" y="34" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">12</text>
                <text x="147" y="94" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">03</text>
                <text x="90" y="153" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">06</text>
                <text x="33" y="94" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">09</text>
                {/* Hour hand at 4:17 */}
                <line x1="90" y1="90" x2="119" y2="114" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" />
                {/* Minute hand at 17 */}
                <line x1="90" y1="90" x2="144" y2="101" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
                <circle cx="90" cy="90" r="5" fill="#F59E0B" />
                {/* Hairline crack */}
                <path d="M40 44 L84 82 L106 60 M84 82 L60 116" stroke="rgba(226,232,240,0.24)" strokeWidth="1.2" fill="none" />
              </svg>

              <div className="space-y-3 text-center sm:text-left">
                <div className="font-mono text-2xl font-semibold tracking-widest text-[#F59E0B] tabular-nums">
                  04:17
                </div>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  The hands refuse to budge. Scratched along the inside of the brass bezel in hurried handwriting:
                </p>
                <p className="font-mono text-xs text-[#FDE68A] bg-[#1A1610] px-3 py-2 rounded border border-[#F59E0B]/25">
                  "Memory suspension began when the mains dropped."
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onPlayClick();
                      setClockShaken(true);
                      setTimeout(() => setClockShaken(false), 380);
                      onRecordClock();
                    }}
                    className="rounded-md bg-[#F59E0B] px-3.5 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-[#FBBF24] transition-colors"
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
        title = 'Torn Photo & Blueprint';
        subtitle = 'Wall Pinboard Evidence';
        content = (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Blueprint Mock Diagram */}
              <div className="rounded-lg bg-[#101C2B] p-4 border border-[#38BDF8]/25">
                <div className="font-mono text-[10.5px] tracking-widest text-[#38BDF8]">
                  SECTOR IV · DESK SPEC
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px] text-[#BAE6FD]">
                  <div className="rounded border border-[#38BDF8]/25 p-2 text-center">
                    <div className="text-[10px] text-[#64748B]">DIAL 1–2</div>
                    <div className="mt-1 font-semibold">HOUR</div>
                  </div>
                  <div className="rounded border border-[#38BDF8]/25 p-2 text-center">
                    <div className="text-[10px] text-[#64748B]">DIAL 3–4</div>
                    <div className="mt-1 font-semibold">MINUTE</div>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                  Red ink scrawled across the margin:
                  <span className="block mt-1 text-[#FDE68A] font-medium">
                    "Set the drawer lock to the exact minute the room went dark."
                  </span>
                </p>
              </div>

              {/* Torn Polaroid */}
              <div className="rounded-lg bg-[#CBD5E1] p-3 text-[#0F172A] shadow-inner">
                <div className="relative h-32 rounded-sm bg-[#0F172A] flex items-end justify-center gap-6 overflow-hidden">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-[#334155]" />
                    <div className="h-12 w-14 rounded-t-2xl bg-[#334155] mt-1" />
                  </div>
                  <div className="relative flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-[#475569]" />
                    <div className="h-12 w-14 rounded-t-2xl bg-[#475569] mt-1" />
                    <span className="pointer-events-none absolute top-0 text-3xl font-bold text-[#DC2626] leading-none">
                      ×
                    </span>
                  </div>
                </div>
                <p className="mt-2 font-mono text-[11px] font-medium tracking-tight text-[#1E293B]">
                  "If I forget why I locked us in, trust the badge inside."
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              {hasPhoto ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#38BDF8]">
                  <CheckCircle2 className="h-4 w-4" />
                  Saved to Inventory &amp; Case Notes
                </span>
              ) : (
                <span className="text-xs text-[#94A3B8]">
                  You can present this evidence directly to ARCHIVIST-09 once the terminal is online.
                </span>
              )}
              {!hasPhoto ? (
                <button
                  type="button"
                  onClick={onTakePhoto}
                  className="shrink-0 rounded-md bg-[#F59E0B] px-3.5 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-[#FBBF24] transition-colors"
                >
                  Collect Evidence
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="shrink-0 rounded-md bg-[#1F2937] px-3.5 py-2 text-xs font-semibold text-[#E2E8F0] hover:bg-[#334155] transition-colors"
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
        title = 'Terminal Junction Box';
        subtitle = powered ? 'Mains Restored · 250V / 10A' : 'Open Fuse Socket';
        content = (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-5 rounded-lg bg-[#0B0E14] p-5 border border-[#E2E8F0]/10">
              <div className="flex h-28 w-24 shrink-0 flex-col items-center justify-center rounded-md bg-[#141923] border border-[#334155]">
                {powered ? (
                  <>
                    <div className="flex h-16 w-8 flex-col items-center justify-between rounded-sm bg-[#F59E0B]/20 border border-[#F59E0B] p-1">
                      <span className="h-2 w-full rounded-[1px] bg-[#94A3B8]" />
                      <span className="h-8 w-0.5 bg-[#FEF3C7] shadow-[0_0_8px_#F59E0B]" />
                      <span className="h-2 w-full rounded-[1px] bg-[#94A3B8]" />
                    </div>
                    <span className="mt-2 font-mono text-[10px] text-[#38BDF8]">LIVE</span>
                  </>
                ) : (
                  <>
                    <div className="flex h-16 w-8 items-center justify-center rounded-sm border border-dashed border-[#64748B] text-[#64748B]">
                      <Zap className="h-4 w-4" />
                    </div>
                    <span className="mt-2 font-mono text-[10px] text-[#F59E0B]">EMPTY</span>
                  </>
                )}
              </div>

              <div className="space-y-2.5 text-center sm:text-left">
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  {powered
                    ? 'The 10A cartridge fuse glows warm inside the cradle. Power flows steadily to the CRT terminal and ARCHIVIST-09.'
                    : hasFuse
                    ? 'The brass socket is empty — blown out at 04:17. Slide your recovered 10A Glass Fuse into place to restore the terminal.'
                    : 'A blown cartridge fuse sits broken on the bottom lip. You need an intact 10A glass fuse before the CRT terminal will boot.'}
                </p>

                {!powered && hasFuse && (
                  <button
                    type="button"
                    onClick={onInstallFuse}
                    className="rounded-md bg-[#F59E0B] px-4 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-[#FBBF24] transition-colors"
                  >
                    Install 10A Glass Fuse
                  </button>
                )}
                {powered && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8]">
                    <CheckCircle2 className="h-4 w-4" />
                    CRT Terminal Online
                  </span>
                )}
              </div>
            </div>
          </div>
        );
        break;
      }

      case 'desk_drawer': {
        title = drawerOpen ? 'Unlocked Desk Drawer' : 'Locked Desk Drawer';
        subtitle = drawerOpen ? 'Contents Recovered' : '4-Digit Brass Combination Lock';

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
            <div className="rounded-lg bg-[#0B0E14] p-4 border border-[#38BDF8]/25">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#38BDF8]">
                <Unlock className="h-4 w-4" />
                Drawer Opened — Two Items Added to Inventory
              </div>
              <div className="mt-3 space-y-2.5">
                <div className="rounded bg-[#141923] p-3 border border-[#E2E8F0]/10">
                  <div className="text-xs font-semibold text-[#E2E8F0]">
                    Subject 04 Keycard Badge
                  </div>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    M. VANCE — LEAD ARCHITECT, SUBJECT 04. Magnetic clearance card for the steel exit door.
                  </p>
                </div>
                <div className="rounded bg-[#141923] p-3 border border-[#E2E8F0]/10">
                  <div className="text-xs font-semibold text-[#FDE68A]">
                    Voice Memo Tape (04:16)
                  </div>
                  <p className="mt-1 font-mono text-[11.5px] leading-relaxed text-[#CBD5E1]">
                    "ARCHIVIST, seal the room and wipe my short-term cache. Do not let me out until I prove who I am."
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-[#7DD3FC] transition-colors"
              >
                Confront ARCHIVIST-09
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-[#94A3B8]">
              Four heavy brass dials guard the center drawer. Turn each wheel to the 4-digit code linked by the Pinboard blueprint and Wall Clock.
            </p>
            <div
              className={`flex flex-col items-center justify-center gap-5 rounded-lg bg-[#0B0E14] p-6 border border-[#A67C37]/40 ${
                drawerError ? 'animate-lock-shake border-[#EF4444]/60' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                {state.drawerCodeInput.map((digit, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustDigit(idx, 1)}
                      aria-label={`Increase digit ${idx + 1}`}
                      className="flex h-8 w-12 items-center justify-center rounded bg-[#1A2130] text-[#CBD5E1] hover:bg-[#273244] hover:text-[#F59E0B] transition-colors"
                    >
                      <ChevronUp className="h-4 w-4" />
                    </button>
                    <div className="flex h-16 w-12 items-center justify-center rounded-md bg-gradient-to-b from-[#2A2014] via-[#1B140C] to-[#2A2014] font-mono text-2xl font-semibold text-[#FDE68A] tabular-nums border border-[#A67C37]/70 shadow-inner">
                      {digit}
                    </div>
                    <button
                      type="button"
                      onClick={() => adjustDigit(idx, -1)}
                      aria-label={`Decrease digit ${idx + 1}`}
                      className="flex h-8 w-12 items-center justify-center rounded bg-[#1A2130] text-[#CBD5E1] hover:bg-[#273244] hover:text-[#F59E0B] transition-colors"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {drawerError && (
                <p className="text-xs font-medium text-[#FCA5A5]">
                  The brass latch clicks stubbornly — wrong combination.
                </p>
              )}

              <button
                type="button"
                onClick={submitCode}
                className="inline-flex items-center gap-2 rounded-md bg-[#F59E0B] px-5 py-2.5 text-xs font-semibold text-[#0B0E14] hover:bg-[#FBBF24] transition-colors"
              >
                <Lock className="h-3.5 w-3.5" />
                Try Combination
              </button>
            </div>
          </div>
        );
        break;
      }

      case 'exit_door': {
        title = 'Reinforced Exit Door';
        subtitle = 'Dual-Factor Quarantine Lock';

        const handleTryUnlock = (e: React.FormEvent) => {
          e.preventDefault();
          if (!state.doorBadgeSwiped) {
            onPlayError();
            setDoorFeedback('Swipe the Subject 04 Keycard Badge first.');
            setDoorShake(true);
            setTimeout(() => setDoorShake(false), 380);
            return;
          }
          if (checkDoorPassphrase(passphraseInput)) {
            onEscapeDoor();
          } else {
            onPlayError();
            setDoorFeedback('Override passphrase rejected. Confront ARCHIVIST-09 with your evidence.');
            setDoorShake(true);
            setTimeout(() => setDoorShake(false), 380);
          }
        };

        content = (
          <div className="space-y-4">
            <div
              className={`space-y-4 rounded-lg bg-[#0B0E14] p-5 border border-[#E2E8F0]/12 ${
                doorShake ? 'animate-lock-shake border-[#EF4444]/60' : ''
              }`}
            >
              {/* Step 1: Badge Reader */}
              <div className="flex items-center justify-between gap-3 rounded-md bg-[#141923] p-3.5 border border-[#E2E8F0]/10">
                <div className="flex items-center gap-3 min-w-0">
                  <CreditCard
                    className={`h-5 w-5 shrink-0 ${
                      state.doorBadgeSwiped ? 'text-[#38BDF8]' : 'text-[#64748B]'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#E2E8F0]">
                      01. Magnetic Badge Clearance
                    </div>
                    <div className="text-[11px] text-[#94A3B8]">
                      {state.doorBadgeSwiped
                        ? 'Accepted · M. Vance (Subject 04)'
                        : hasBadge
                        ? 'Ready to swipe Subject 04 Badge'
                        : 'Locked · Locate clearance badge in the room'}
                    </div>
                  </div>
                </div>
                {state.doorBadgeSwiped ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#38BDF8]" />
                ) : (
                  <button
                    type="button"
                    disabled={!hasBadge}
                    onClick={() => {
                      setDoorFeedback(null);
                      onSwipeBadge();
                    }}
                    className="shrink-0 rounded bg-[#F59E0B] px-3 py-1.5 text-xs font-semibold text-[#0B0E14] hover:bg-[#FBBF24] disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    Swipe Badge
                  </button>
                )}
              </div>

              {/* Step 2: Override Passphrase */}
              <form
                onSubmit={handleTryUnlock}
                className="rounded-md bg-[#141923] p-3.5 border border-[#E2E8F0]/10 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E2E8F0]">
                  <KeyRound className="h-4 w-4 text-[#38BDF8]" />
                  <span>02. Override Passphrase</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={passphraseInput}
                    onChange={(e) => {
                      setPassphraseInput(e.target.value.toUpperCase());
                      setDoorFeedback(null);
                    }}
                    placeholder="ENTER PASSPHRASE"
                    aria-label="Exit door override passphrase"
                    className="min-w-0 flex-1 rounded bg-[#0B0E14] px-3 py-2 font-mono text-xs tracking-widest uppercase text-[#E0F2FE] placeholder:text-[#475569] border border-[#E2E8F0]/15 focus:border-[#38BDF8]/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-[#7DD3FC] transition-colors whitespace-nowrap"
                  >
                    Unlock Door
                  </button>
                </div>
                {doorFeedback && (
                  <p className="text-xs text-[#FCA5A5]">{doorFeedback}</p>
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
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/72 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="animate-modal-settle w-full max-w-xl rounded-xl bg-[#141923] border border-[#E2E8F0]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#E2E8F0]/10">
          <div>
            <h3 className="font-display text-xl text-[#E2E8F0]">{title}</h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspection"
            className="rounded-md p-1.5 text-[#94A3B8] hover:bg-[#1F2937] hover:text-[#E2E8F0] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-5">{content}</div>
      </div>
    </div>
  );
}
