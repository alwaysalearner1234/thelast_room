import { RotateCcw } from 'lucide-react';
import { formatTimeStamp, TOTAL_CLUES } from '../game/state';
import type { GameState } from '../game/types';

interface EndingModalProps {
  state: GameState;
  onPlayAgain: () => void;
}

export function EndingModal({ state, onPlayAgain }: EndingModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06090E]/88 p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Truth Discovered Ending Summary"
    >
      <div className="animate-modal-settle w-full max-w-xl rounded-2xl bg-[#141923] p-8 sm:p-10 border border-[#38BDF8]/30 shadow-2xl">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#38BDF8] uppercase">
          Door Released · Override Accepted
        </p>

        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F1F5F9]">
          Truth Discovered
        </h2>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
          <p>
            The heavy steel bolt slams back. Beyond the threshold lies a quiet corridor bathed in pre-dawn slate light.
          </p>
          <p>
            You were never a captive in Room 04. You are <strong className="font-semibold text-[#FDE68A]">M. Vance — Lead Architect, Subject 04</strong>. At 04:17, fearing a memory breach inside your own research, you ordered ARCHIVIST-09 to pull the fuse, wipe your short-term cache, and seal the door behind you.
          </p>
          <p className="text-[#94A3B8]">
            You left the torn photo, the stopped clock, and your own recorded voice so that only the version of you willing to face the truth would ever speak the word <span className="font-mono text-[#BAE6FD]">STILLWATER</span>.
          </p>
        </div>

        {/* Summary Stats */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3 border-y border-[#E2E8F0]/10 py-4 font-mono tabular-nums">
          <div>
            <div className="text-[10.5px] text-[#64748B]">Time</div>
            <div className="mt-1 text-base font-semibold text-[#F1F5F9]">
              {formatTimeStamp(state.elapsedSeconds)}
            </div>
          </div>
          <div>
            <div className="text-[10.5px] text-[#64748B]">Clues Found</div>
            <div className="mt-1 text-base font-semibold text-[#FDE68A]">
              {state.discoveredClues.length} / {TOTAL_CLUES}
            </div>
          </div>
          <div>
            <div className="text-[10.5px] text-[#64748B]">Hints Used</div>
            <div className="mt-1 text-base font-semibold text-[#E2E8F0]">
              {state.hintsUsed}
            </div>
          </div>
          <div>
            <div className="text-[10.5px] text-[#64748B]">AI Trust</div>
            <div className="mt-1 text-base font-semibold text-[#38BDF8]">
              {state.aiTrustLevel}%
            </div>
          </div>
        </div>

        <div className="mt-7 flex items-center justify-end">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center gap-2 rounded-md bg-[#F59E0B] px-5 py-2.5 text-sm font-semibold text-[#0B0E14] hover:bg-[#FBBF24] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    </div>
  );
}
