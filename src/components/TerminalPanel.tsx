import { useEffect, useRef, useState } from 'react';
import {
  FileText,
  KeyRound,
  Send,
  ShieldAlert,
  Sparkles,
  ZapOff,
} from 'lucide-react';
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
  inputRef: React.RefObject<HTMLInputElement | null>;
}

const QUICK_PROMPTS = [
  'Where am I?',
  'Who am I?',
  'What happened at 04:17?',
  'Give me the override code.',
];

export function TerminalPanel({
  state,
  isThinking,
  liveAiAvailable,
  justPoweredOn,
  onSendMessage,
  onOpenFuseBox,
  onOpenExitDoor,
  inputRef,
}: TerminalPanelProps) {
  const [draft, setDraft] = useState('');
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const powered = isTerminalPowered(state);
  const unlocked = isAiUnlocked(state);

  const discoveredEvidence = EVIDENCE_IDS.filter((id) =>
    state.discoveredClues.includes(id),
  );

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.chatHistory.length, isThinking]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned || isThinking || !powered) return;
    setDraft('');
    onSendMessage(cleaned, null);
  }

  return (
    <aside
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#10151F] border-l border-[#E2E8F0]/10"
      aria-label="ARCHIVIST-09 Terminal Console"
    >
      {/* Subtle CRT scanline sheen */}
      <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-35" />

      {/* Console Header */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 border-b border-[#E2E8F0]/10 bg-[#141923]/90">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="font-mono text-sm font-semibold tracking-wider text-[#38BDF8] truncate">
              ARCHIVIST-09
            </h2>
            <span className="text-[#475569]" aria-hidden="true">·</span>
            <span className="text-xs text-[#94A3B8] whitespace-nowrap">
              {powered ? getToneLabel(state.aiTone) : 'Offline'}
            </span>
          </div>
          <p className="text-[11px] text-[#64748B] truncate mt-0.5">
            {powered
              ? state.settings.dialogueMode === 'live' && liveAiAvailable
                ? 'Live Dialogue Engine · Room 04 Link'
                : 'Local Narrative Engine · Room 04 Link'
              : 'Awaiting 10A mains power restore'}
          </p>
        </div>

        <div className="shrink-0 text-right font-mono tabular-nums">
          <div className="text-[11px] text-[#94A3B8]">
            Trust {state.aiTrustLevel}%
          </div>
          <div className="mt-1 h-1.5 w-20 rounded-full bg-[#0B0E14] overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                unlocked ? 'bg-[#38BDF8]' : 'bg-[#F59E0B]'
              }`}
              style={{ width: `${Math.min(100, Math.max(4, state.aiTrustLevel))}%` }}
            />
          </div>
        </div>
      </div>

      {/* Offline Standby View */}
      {!powered ? (
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1A2130] text-[#F59E0B] border border-[#F59E0B]/25">
            <ZapOff className="h-5 w-5" />
          </div>
          <h3 className="font-display text-xl text-[#E2E8F0]">No Signal</h3>
          <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-[#94A3B8]">
            The observation terminal lost mains power. Search the room for a spare 10A glass fuse and install it in the Junction Box.
          </p>
          <button
            type="button"
            onClick={onOpenFuseBox}
            className="mt-5 rounded-md bg-[#F59E0B] px-4 py-2 text-xs font-semibold text-[#0B0E14] hover:bg-[#FBBF24] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10151F] whitespace-nowrap"
          >
            Inspect Junction Box
          </button>
        </div>
      ) : (
        <div
          className={`relative z-10 flex flex-1 flex-col min-h-0 ${
            justPoweredOn ? 'animate-crt-boot' : ''
          }`}
        >
          {/* Transcript Feed */}
          <div className="noir-scroll flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
            {state.chatHistory.map((msg) => {
              if (msg.role === 'system') {
                return (
                  <div
                    key={msg.id}
                    className="py-1 text-center font-mono text-[10.5px] tracking-wider text-[#64748B]"
                  >
                    {msg.text}
                  </div>
                );
              }

              const isAi = msg.role === 'ai';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}
                >
                  <div className="mb-1 flex items-center gap-1.5 text-[10.5px] font-mono text-[#64748B]">
                    <span>{isAi ? 'ARCHIVIST-09' : 'YOU'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{msg.timestamp}</span>
                    {msg.evidenceId && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#F59E0B]">Evidence</span>
                      </>
                    )}
                  </div>
                  <div
                    className={`max-w-[92%] rounded-lg px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      isAi
                        ? 'bg-[#141D2B] text-[#E2E8F0] border border-[#38BDF8]/20'
                        : 'bg-[#1D2534] text-[#F1F5F9] border border-[#E2E8F0]/10'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {isThinking && (
              <div className="flex flex-col items-start">
                <div className="mb-1 text-[10.5px] font-mono text-[#64748B]">
                  ARCHIVIST-09 · Processing
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-[#141D2B] px-3.5 py-3 border border-[#38BDF8]/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-bounce [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-bounce [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-bounce" />
                </div>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Passphrase Unlocked Banner */}
          {unlocked && (
            <div className="mx-3 mb-2 flex items-center justify-between gap-2 rounded-md bg-[#0C2636] px-3 py-2 border border-[#38BDF8]/35">
              <div className="flex items-center gap-2 min-w-0">
                <KeyRound className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <div className="min-w-0">
                  <div className="text-[11px] text-[#BAE6FD] truncate">
                    Passphrase acquired
                  </div>
                  <div className="font-mono text-xs font-semibold tracking-widest text-[#E0F2FE]">
                    STILLWATER
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenExitDoor}
                className="shrink-0 rounded bg-[#38BDF8] px-2.5 py-1.5 text-[11px] font-semibold text-[#0B0E14] hover:bg-[#7DD3FC] transition-colors whitespace-nowrap"
              >
                Open Door
              </button>
            </div>
          )}

          {/* Present Evidence Controls */}
          {discoveredEvidence.length > 0 && (
            <div className="px-3 pb-2 pt-2 border-t border-[#E2E8F0]/10 bg-[#0D121B]/75">
              <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#94A3B8]">
                <span className="flex items-center gap-1.5">
                  <ShieldAlert className="h-3.5 w-3.5 text-[#F59E0B]" />
                  Present Evidence
                </span>
                <span className="font-mono tabular-nums text-[10.5px] text-[#64748B]">
                  {state.evidencePresented.length}/3 verified
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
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
                      className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                        presented
                          ? 'bg-[#162331] text-[#7DD3FC] border border-[#38BDF8]/30'
                          : 'bg-[#221A10] text-[#FDE68A] border border-[#F59E0B]/40 hover:bg-[#2F2314]'
                      } disabled:opacity-50`}
                    >
                      <FileText className="h-3 w-3 shrink-0" />
                      <span>{EVIDENCE_LABELS[evId]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Prompt Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto noir-scroll px-3 py-2 border-t border-[#E2E8F0]/10 bg-[#0D121B]/55">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isThinking}
                onClick={() => onSendMessage(prompt, null)}
                className="shrink-0 rounded px-2.5 py-1 text-[11px] text-[#CBD5E1] bg-[#161D2A] border border-[#E2E8F0]/10 hover:border-[#38BDF8]/40 hover:text-[#E0F2FE] transition-colors whitespace-nowrap disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-3 py-2.5 border-t border-[#E2E8F0]/10 bg-[#141923]"
          >
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={isThinking}
              placeholder="Question ARCHIVIST-09..."
              aria-label="Message ARCHIVIST-09"
              className="min-w-0 flex-1 rounded-md bg-[#0B0E14] px-3 py-2 text-xs text-[#E2E8F0] placeholder:text-[#64748B] border border-[#E2E8F0]/12 focus:border-[#38BDF8]/60 focus:outline-none font-mono"
            />
            <button
              type="submit"
              disabled={!draft.trim() || isThinking}
              aria-label="Send message"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#38BDF8] text-[#0B0E14] hover:bg-[#7DD3FC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              {isThinking ? (
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
            </button>
          </form>
        </div>
      )}
    </aside>
  );
}
