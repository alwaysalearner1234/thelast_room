import { ArrowRight, RotateCcw } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070A0F]/82 p-6 backdrop-blur-[5px]"
      role="dialog"
      aria-modal="true"
      aria-label="THE LAST ROOM Title Screen"
    >
      <div className="animate-modal-settle w-full max-w-lg rounded-2xl bg-[#111620]/95 p-8 sm:p-10 border border-[#E2E8F0]/12 shadow-2xl text-center">
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#F59E0B] uppercase">
          Observation Room 04
        </p>

        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F1F5F9] [text-wrap:balance]">
          THE LAST ROOM
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
          A small mystery. A forgotten room. A secret waiting to be discovered.
        </p>

        {hasSave && savedState && (
          <div className="mt-6 flex items-center justify-center gap-3 text-xs font-mono text-[#CBD5E1] tabular-nums">
            <span>
              {savedState.discoveredClues.length} / {TOTAL_CLUES} clues
            </span>
            <span className="text-[#475569]" aria-hidden="true">·</span>
            <span>{formatTimeStamp(savedState.elapsedSeconds)}</span>
            <span className="text-[#475569]" aria-hidden="true">·</span>
            <span>{savedState.gameCompleted ? 'Solved' : 'In progress'}</span>
          </div>
        )}

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          {hasSave ? (
            <>
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#F59E0B] px-6 py-2.5 text-sm font-semibold text-[#0B0E14] hover:bg-[#FBBF24] transition-colors whitespace-nowrap"
              >
                <span>Continue Investigation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onStartFresh}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#1A2130] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] border border-[#E2E8F0]/12 hover:bg-[#242E42] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Start Fresh</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onStartFresh}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F59E0B] px-7 py-2.5 text-sm font-semibold text-[#0B0E14] hover:bg-[#FBBF24] transition-colors whitespace-nowrap"
            >
              <span>Enter the Room</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
