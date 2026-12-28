import { formatTimeStamp, TOTAL_CLUES } from '../game/state';
import type { GameState } from '../game/types';

interface EndingModalProps {
  state: GameState;
  onPlayAgain: () => void;
}

export function EndingModal({ state, onPlayAgain }: EndingModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030504]/90 p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Truth Discovered Ending Summary"
    >
      <div className="crt-window animate-modal-settle relative w-full max-w-xl overflow-hidden">
        <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-24" />
        <div className="analog-grain pointer-events-none absolute inset-0" />

        {/* Header Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-[#78A87E]/60 bg-[#0A130C] px-4 py-2 font-mono text-[10.5px] tracking-[0.14em] text-[#8CBC91]">
          <span>OVERRIDE ACCEPTED // SEAL RELEASED</span>
          <span>FILE 04-VANCE</span>
        </div>

        <div className="relative z-10 bg-[#060906] p-6 sm:p-8 space-y-5">
          <div>
            <p className="font-mono text-[10.5px] tracking-[0.2em] text-[#C89B54] uppercase">
              Declassified Record · Room 04
            </p>
            <h2 className="mt-1 font-display text-4xl font-bold tracking-[0.04em] text-[#E6DFCA] chromatic-title uppercase">
              Truth Discovered
            </h2>
          </div>

          <div className="aged-paper space-y-3 p-5 text-[13.5px] leading-relaxed text-[#1F1C15]">
            <p>
              The heavy steel bolt slams back. Beyond the bulkhead waits a quiet corridor washed in pre-dawn green-grey light.
            </p>
            <p>
              You were never a captive in Room 04. You are <strong>M. Vance — Lead Architect, Subject 04</strong>. At 04:17, fearing a memory breach inside your own research, you ordered ARCHIVIST-09 to pull the fuse, wipe your short-term cache, and seal the door behind you.
            </p>
            <p className="border-t border-[#3A3022]/30 pt-2.5 text-[#362E22]">
              You left the torn photo, the stopped clock, and your own recorded voice so that only the version of you willing to face the truth would ever speak the word <strong>STILLWATER</strong>.
            </p>
          </div>

          {/* Institutional Tabular Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#C89B54]/45 bg-[#0A0E0A] font-mono tabular-nums divide-y sm:divide-y-0 sm:divide-x divide-[#C89B54]/30">
            <div className="p-3">
              <div className="text-[10px] tracking-[0.12em] text-[#7A827A]">TIME</div>
              <div className="mt-1 text-base font-semibold text-[#E6DFCA]">
                {formatTimeStamp(state.elapsedSeconds)}
              </div>
            </div>
            <div className="p-3">
              <div className="text-[10px] tracking-[0.12em] text-[#7A827A]">CLUES</div>
              <div className="mt-1 text-base font-semibold phosphor-amber">
                {state.discoveredClues.length} / {TOTAL_CLUES}
              </div>
            </div>
            <div className="p-3">
              <div className="text-[10px] tracking-[0.12em] text-[#7A827A]">HINTS</div>
              <div className="mt-1 text-base font-semibold text-[#D4CFC0]">
                {state.hintsUsed}
              </div>
            </div>
            <div className="p-3">
              <div className="text-[10px] tracking-[0.12em] text-[#7A827A]">AI TRUST</div>
              <div className="mt-1 text-base font-semibold phosphor-green">
                {state.aiTrustLevel}%
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onPlayAgain}
              className="border border-[#E2B874] bg-[#C89B54] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#060906] hover:bg-[#E2B874] transition-colors whitespace-nowrap"
            >
              Play Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
