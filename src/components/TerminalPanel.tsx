import { useEffect, useRef, useState } from 'react';
import {
  EVIDENCE_IDS,
  EVIDENCE_LABELS,
  getToneLabel,
} from '../game/state';
import { isAiUnlocked, isTerminalPowered } from '../game/puzzles';
import type { EvidenceId, GameState } from '../game/types';

interface TerminalPanelProps {
  state: GameState;
  isThinking: boolean;
  liveAiAvailable: boolean;
  justPoweredOn: boolean;
  onSendMessage: (text: string, presentingEvidence?: EvidenceId | null) => void;
  onOpenFuseBox: () => void;
  onOpenExitDoor: () => void;
  onToggleJournal: () => void;
  onOpenSettings: () => void;
  onRequestHint: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

const QUICK_PROMPTS = [
  'Where am I?',
  'Who am I?',
  'What happened at 04:17?',
  'Override code?',
];

const SHORT_EVIDENCE_TAGS: Record<EvidenceId, string> = {
  clock_0417: 'EV:04:17',
  torn_photo: 'EV:PHOTO',
  subject_badge: 'EV:BADGE',
  incident_log: 'EV:TAPE',
};

function asciiBar(percent: number, width = 12): string {
  const clamped = Math.max(0, Math.min(100, percent));
  const filled = Math.round((clamped / 100) * width);
  return '█'.repeat(filled) + '░'.repeat(Math.max(0, width - filled));
}

export function TerminalPanel({
  state,
  isThinking,
  liveAiAvailable,
  justPoweredOn,
  onSendMessage,
  onOpenFuseBox,
  onOpenExitDoor,
  onToggleJournal,
  onOpenSettings,
  onRequestHint,
  inputRef,
}: TerminalPanelProps) {
  const [draft, setDraft] = useState('');
  const [activeTab, setActiveTab] = useState<'channel' | 'status'>('channel');
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const powered = isTerminalPowered(state);
  const unlocked = isAiUnlocked(state);

  const discoveredEvidence = EVIDENCE_IDS.filter((id) =>
    state.discoveredClues.includes(id),
  );

  useEffect(() => {
    if (activeTab === 'channel') {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state.chatHistory.length, isThinking, activeTab]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned || isThinking || !powered) return;
    setDraft('');
    setActiveTab('channel');
    onSendMessage(cleaned, null);
  }

  return (
    <aside
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#0B120C] p-2.5 sm:p-3 border-t lg:border-t-0 lg:border-l border-[#2B362C]"
      aria-label="ARCHIVIST-09 CRT Terminal Console"
    >
      {/* Subtle institutional outer housing markings */}
      <div className="mb-1.5 flex items-center justify-between px-0.5 text-[9.5px] font-mono tracking-[0.14em] text-[#6E7B6F]">
        <span>PRINT-II // CRT-09</span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 ${
              powered ? 'bg-[#78A87E]' : 'bg-[#B23E35] animate-rec'
            }`}
          />
          <span>{powered ? 'PWR ON' : 'NO SYNC'}</span>
        </span>
      </div>

      {/* Inner curved/double-bordered phosphor CRT window — hkIRC24 inspired */}
      <div className="crt-window relative flex flex-1 min-h-0 flex-col overflow-hidden">
        {/* Scanlines + grain inside glass */}
        <div className="crt-scanlines pointer-events-none absolute inset-0 z-20 opacity-32" />
        <div className="analog-grain pointer-events-none absolute inset-0 z-20" />

        {/* Retro Title Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#C89B54]/60 bg-[#0A0C08] px-2.5 py-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-block h-2.5 w-3 border border-[#E2B874] bg-[#C89B54]/20 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11.5px] font-semibold tracking-wider phosphor-amber truncate">
              ARCHIVIST-09
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0 font-mono text-[10px] leading-none text-[#E2B874]">
            <span className="flex h-4 w-4 items-center justify-center border border-[#C89B54]/70" aria-hidden="true">_</span>
            <span className="flex h-4 w-4 items-center justify-center border border-[#C89B54]/70" aria-hidden="true">□</span>
            <span className="flex h-4 w-4 items-center justify-center border border-[#C89B54]/70" aria-hidden="true">×</span>
          </div>
        </div>

        {/* Classic Menu Bar */}
        <div className="relative z-10 flex items-center gap-3 border-b border-[#C89B54]/50 bg-[#070906] px-2.5 py-1 text-[10.5px] font-mono text-[#D9B675]">
          <button
            type="button"
            onClick={onOpenSettings}
            className="hover:bg-[#C89B54] hover:text-[#060906] px-1 transition-colors whitespace-nowrap"
          >
            Config
          </button>
          <button
            type="button"
            onClick={onToggleJournal}
            className="hover:bg-[#C89B54] hover:text-[#060906] px-1 transition-colors whitespace-nowrap"
          >
            Logs
          </button>
          <button
            type="button"
            onClick={() => setActiveTab((t) => (t === 'status' ? 'channel' : 'status'))}
            className="hover:bg-[#C89B54] hover:text-[#060906] px-1 transition-colors whitespace-nowrap"
          >
            Signal
          </button>
          <button
            type="button"
            onClick={onRequestHint}
            className="hover:bg-[#C89B54] hover:text-[#060906] px-1 transition-colors whitespace-nowrap"
          >
            Help
          </button>
        </div>

        {/* Channel Tab Strip */}
        <div className="relative z-10 flex items-end gap-1.5 border-b border-[#C89B54]/55 bg-[#060805] px-2 pt-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('status')}
            className={`border-x border-t px-2.5 py-1 text-[10.5px] font-mono transition-colors whitespace-nowrap ${
              activeTab === 'status'
                ? 'border-[#E2B874] bg-[#16130C] text-[#F0CFA0] font-semibold'
                : 'border-[#C89B54]/45 bg-[#080A07] text-[#9E8758] hover:text-[#E2B874]'
            }`}
          >
            Status
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('channel')}
            className={`border-x border-t px-2.5 py-1 text-[10.5px] font-mono transition-colors whitespace-nowrap ${
              activeTab === 'channel'
                ? 'border-[#E2B874] bg-[#16130C] text-[#F0CFA0] font-semibold'
                : 'border-[#C89B54]/45 bg-[#080A07] text-[#9E8758] hover:text-[#E2B874]'
            }`}
          >
            #room04
          </button>
          <div className="ml-auto pb-1 pr-1 font-mono text-[10px] tabular-nums text-[#8CBC91]">
            {powered ? `TRUST ${state.aiTrustLevel}%` : 'OFFLINE'}
          </div>
        </div>

        {/* Unpowered Standby CRT View */}
        {!powered ? (
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center bg-[#050705] px-5 text-center">
            <div className="w-full max-w-[280px] border border-[#C89B54]/45 bg-[#0A0C08] p-5">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#B23E35]">
                ERR_NO_CARRIER
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-wide phosphor-amber uppercase">
                Signal Lost
              </h3>
              <p className="mt-2.5 font-mono text-[11.5px] leading-relaxed text-[#A89E89]">
                Terminal CRT-09 has no mains power. Locate a 10A glass fuse inside the room and install it in the wall Junction Box.
              </p>
              <button
                type="button"
                onClick={onOpenFuseBox}
                className="mt-4 w-full border border-[#E2B874] bg-[#C89B54] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#060906] hover:bg-[#E2B874] transition-colors"
              >
                Inspect Junction Box
              </button>
            </div>
          </div>
        ) : activeTab === 'status' ? (
          /* Authentic ASCII System Diagnostics / Signal Log View */
          <div className="relative z-10 flex-1 overflow-y-auto noir-scroll bg-[#050705] p-3.5 font-mono text-[11.5px] leading-relaxed text-[#D8B97F] space-y-3">
            <div className="border border-[#C89B54]/45 p-2.5 bg-[#0A0C08]">
              <div className="text-[#8CBC91] font-semibold">NODE: ARCHIVIST-09 // WING IV</div>
              <div className="mt-1 text-[#A89C81]">
                MODE : {state.settings.dialogueMode === 'live' && liveAiAvailable ? 'LIVE_LINK' : 'LOCAL_ARCHIVE'}
              </div>
              <div className="text-[#A89C81]">
                TONE : {getToneLabel(state.aiTone).toUpperCase()}
              </div>
              <div className="text-[#E2B874] tabular-nums">
                TRUST: [{asciiBar(state.aiTrustLevel)}] {state.aiTrustLevel}%
              </div>
              <div className="text-[#A89C81]">
                SEAL : {unlocked ? 'OVERRIDE_DISCLOSED' : 'ACTIVE_CONTAINMENT'}
              </div>
            </div>

            <div className="border border-[#C89B54]/45 p-2.5 bg-[#0A0C08] space-y-1">
              <div className="text-[#E2B874] font-semibold mb-1.5">EVIDENCE VERIFICATION LOG</div>
              {EVIDENCE_IDS.map((evId) => {
                const found = state.discoveredClues.includes(evId);
                const shown = state.evidencePresented.includes(evId);
                return (
                  <div key={evId} className="flex items-center justify-between gap-2 text-[11px]">
                    <span className={found ? 'text-[#D4CFC0]' : 'text-[#5A5F55]'}>
                      {found ? EVIDENCE_LABELS[evId] : '???????? [UNLOCATED]'}
                    </span>
                    <span
                      className={
                        shown
                          ? 'text-[#8CBC91]'
                          : found
                          ? 'text-[#E2B874]'
                          : 'text-[#5A5F55]'
                      }
                    >
                      {shown ? '[VERIFIED]' : found ? '[READY]' : '[---]'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="border border-[#B23E35]/55 p-2.5 bg-[#120A09] text-[11px] text-[#D18B83]">
              DIRECTIVE: Do not disengage Room 04 lock until occupant submits at least 3 verified artifacts.
            </div>
          </div>
        ) : (
          /* Live Retro IRC Interrogation View */
          <div
            className={`relative z-10 flex flex-1 flex-col min-h-0 bg-[#050705] ${
              justPoweredOn ? 'animate-crt-boot' : ''
            }`}
          >
            {/* Channel sub-bar */}
            <div className="flex items-center justify-between border-b border-[#C89B54]/40 bg-[#090B07] px-2.5 py-1 font-mono text-[10.5px] text-[#D9B675]">
              <span>#room04 // {getToneLabel(state.aiTone).toUpperCase()}</span>
              <span className="text-[#7C857B] tabular-nums">
                {state.evidencePresented.length}/3 EV
              </span>
            </div>

            {/* Raw IRC-style Transcript Feed */}
            <div className="noir-scroll flex-1 overflow-y-auto px-2.5 py-2.5 space-y-2.5 font-mono text-[12px] leading-relaxed">
              {state.chatHistory.map((msg) => {
                if (msg.role === 'system') {
                  return (
                    <div
                      key={msg.id}
                      className="border-y border-[#C89B54]/25 py-1 text-center text-[10px] tracking-[0.1em] text-[#8CBC91]"
                    >
                      *** {msg.text} ***
                    </div>
                  );
                }

                const isAi = msg.role === 'ai';
                return (
                  <div
                    key={msg.id}
                    className={`border-b border-[#C89B54]/14 pb-2 ${
                      isAi ? 'text-[#E5C890]' : 'text-[#A9C7AD]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[10.5px]">
                      <span className={isAi ? 'font-semibold phosphor-amber' : 'font-semibold phosphor-green'}>
                        {isAi ? 'ARCHIVIST-09:' : 'SUBJECT-04:'}
                      </span>
                      <span className="text-[#6B6656] tabular-nums">[{msg.timestamp}]</span>
                      {msg.evidenceId && (
                        <span className="text-[#C44A40] font-semibold">
                          [{SHORT_EVIDENCE_TAGS[msg.evidenceId]}]
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 pl-1 whitespace-pre-wrap break-words text-[12px] leading-[1.48]">
                      {msg.text}
                    </p>
                  </div>
                );
              })}

              {isThinking && (
                <div className="font-mono text-[11px] phosphor-amber animate-pulse">
                  ARCHIVIST-09: querying magnetic tape index_
                </div>
              )}
              <div ref={scrollEndRef} />
            </div>

            {/* Override Passphrase Disclosed Alert Bar */}
            {unlocked && (
              <div className="flex items-center justify-between gap-2 border-y border-[#78A87E]/65 bg-[#0D1A10] px-2.5 py-2">
                <div className="min-w-0 font-mono">
                  <div className="text-[10px] tracking-wider text-[#8CBC91]">
                    OVERRIDE DISCLOSED
                  </div>
                  <div className="text-xs font-semibold tracking-[0.22em] text-[#E6F2E7]">
                    STILLWATER
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenExitDoor}
                  className="shrink-0 border border-[#8CBC91] bg-[#78A87E] px-2.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase text-[#060906] hover:bg-[#9CC9A1] transition-colors whitespace-nowrap"
                >
                  Open Door
                </button>
              </div>
            )}

            {/* Present Evidence Buttons */}
            {discoveredEvidence.length > 0 && (
              <div className="border-t border-[#C89B54]/45 bg-[#080A07] px-2.5 py-2">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-[#B89D6A]">
                  <span>SCAN EVIDENCE</span>
                  <span className="tabular-nums text-[#8CBC91]">
                    {state.evidencePresented.length}/3 LOGGED
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {discoveredEvidence.map((evId) => {
                    const presented = state.evidencePresented.includes(evId);
                    return (
                      <button
                        key={evId}
                        type="button"
                        disabled={isThinking}
                        onClick={() =>
                          onSendMessage(
                            `I am presenting this evidence: ${EVIDENCE_LABELS[evId]}. Explain why this room was sealed.`,
                            evId,
                          )
                        }
                        className={`border px-2 py-1 font-mono text-[10.5px] text-center transition-colors whitespace-nowrap disabled:opacity-45 ${
                          presented
                            ? 'border-[#78A87E]/55 bg-[#0F1A11] text-[#8CBC91]'
                            : 'border-[#C89B54]/75 bg-[#16120B] text-[#E8C88A] hover:bg-[#C89B54] hover:text-[#060906]'
                        }`}
                      >
                        [{SHORT_EVIDENCE_TAGS[evId]}] {presented ? 'OK' : 'SEND'}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quick Prompt Strip */}
            <div className="flex items-center gap-1 overflow-x-auto noir-scroll border-t border-[#C89B54]/30 bg-[#060805] px-2 py-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isThinking}
                  onClick={() => onSendMessage(prompt, null)}
                  className="shrink-0 border border-[#C89B54]/35 bg-[#0B0D09] px-2 py-0.5 font-mono text-[10px] text-[#B9A47C] hover:border-[#E2B874] hover:text-[#F0D5A5] transition-colors whitespace-nowrap disabled:opacity-45"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Raw Input Line + Chunky SEND button (hkIRC24 inspired!) */}
            <form
              onSubmit={handleSubmit}
              className="flex items-stretch gap-1.5 border-t border-[#C89B54]/55 bg-[#070906] p-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                disabled={isThinking}
                placeholder="Type query..."
                aria-label="Message ARCHIVIST-09"
                className="min-w-0 flex-1 border border-[#C89B54]/50 bg-[#040604] px-2.5 py-1.5 font-mono text-[12px] text-[#EED5A3] placeholder:text-[#5F5847] focus:border-[#E2B874] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!draft.trim() || isThinking}
                aria-label="Send message"
                className="shrink-0 border border-[#C89B54] bg-[#16130C] px-3.5 py-1.5 font-mono text-[11.5px] font-semibold tracking-wider text-[#E2B874] hover:bg-[#C89B54] hover:text-[#060906] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                SEND
              </button>
            </form>
          </div>
        )}
      </div>
    </aside>
  );
}
