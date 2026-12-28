import { formatTimeStamp, TOTAL_CLUES } from '../game/state';
import type { GameState } from '../game/types';

interface TitleOverlayProps {
  hasSave: boolean;
  savedState: GameState | null;
  onContinue: () => void;
  onStartFresh: () => void;
}

export function TitleOverlay({
  hasSave,
  savedState,
  onContinue,
  onStartFresh,
}: TitleOverlayProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030504]/88 p-5"
      role="dialog"
      aria-modal="true"
      aria-label="THE LAST ROOM Title Screen"
    >
      <div className="crt-window animate-modal-settle relative w-full max-w-lg overflow-hidden">
        <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-28" />
        <div className="analog-grain pointer-events-none absolute inset-0" />

        {/* Retro CCTV Tape Title Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#C89B54]/55 bg-[#0A0E0A] px-4 py-1.5 font-mono text-[10.5px] tracking-[0.14em]">
          <span className="inline-flex items-center gap-2 text-[#D4CFC0]">
            <span className="h-2 w-2 rounded-full bg-[#B23E35] animate-rec" />
            <span>CAM-04 // TAPE #04-17</span>
          </span>
          <span className="text-[#8CBC91]">ARCHIVE LOCKED</span>
        </div>

        <div className="relative z-10 bg-[#060906] px-7 py-9 sm:px-10 sm:py-10 text-center">
          <p className="font-mono text-[10.5px] tracking-[0.26em] text-[#8CBC91] uppercase">
            Observation Wing IV · Room 04
          </p>

          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-bold tracking-[0.06em] text-[#E6DFCA] chromatic-title uppercase">
            THE LAST ROOM
          </h1>

          <div className="mx-auto mt-4 h-px w-24 bg-[#C89B54]/55" />

          <p className="mx-auto mt-4 max-w-sm font-mono text-xs leading-relaxed text-[#9FA89B]">
            A small mystery. A forgotten room. A secret waiting to be discovered.
          </p>

          {hasSave && savedState && (
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 border border-[#C89B54]/40 bg-[#0D110C] px-4 py-2 font-mono text-[11px] text-[#E2B874] tabular-nums">
              <span>
                CLUES {savedState.discoveredClues.length}/{TOTAL_CLUES}
              </span>
              <span className="text-[#596159]" aria-hidden="true">|</span>
              <span>{formatTimeStamp(savedState.elapsedSeconds)}</span>
              <span className="text-[#596159]" aria-hidden="true">|</span>
              <span className="text-[#8CBC91]">
                {savedState.gameCompleted ? 'SOLVED' : 'RECORDING'}
              </span>
            </div>
          )}

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            {hasSave ? (
              <>
                <button
                  type="button"
                  onClick={onContinue}
                  className="w-full sm:w-auto border border-[#E2B874] bg-[#C89B54] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#060906] hover:bg-[#E2B874] transition-colors whitespace-nowrap"
                >
                  Continue Investigation
                </button>
                <button
                  type="button"
                  onClick={onStartFresh}
                  className="w-full sm:w-auto border border-[#3E493F] bg-[#0D130F] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#D4CFC0] hover:border-[#C89B54] hover:text-[#E2B874] transition-colors whitespace-nowrap"
                >
                  Start Fresh
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onStartFresh}
                className="border border-[#E2B874] bg-[#C89B54] px-7 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#060906] hover:bg-[#E2B874] transition-colors whitespace-nowrap"
              >
                Enter the Room
              </button>
            )}
          </div>
        </div>

        {/* Lower Institutional Footer Strip */}
        <div className="relative z-10 flex items-center justify-between border-t border-[#C89B54]/35 bg-[#090C08] px-4 py-1.5 font-mono text-[9.5px] tracking-[0.12em] text-[#667067]">
          <span>CLASSIFICATION: RESTRICTED</span>
          <span>NODE: ARCHIVIST-09</span>
        </div>
      </div>
    </div>
  );
}
