import { RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import type { DialogueMode, GameSettings } from '../game/types';

interface SettingsModalProps {
  open: boolean;
  settings: GameSettings;
  liveAiAvailable: boolean;
  onClose: () => void;
  onChange: (next: Partial<GameSettings>) => void;
  onResetGame: () => void;
}

export function SettingsModal({
  open,
  settings,
  liveAiAvailable,
  onClose,
  onChange,
  onResetGame,
}: SettingsModalProps) {
  if (!open) return null;

  const setMode = (mode: DialogueMode) => onChange({ dialogueMode: mode });

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Game Settings"
      onClick={onClose}
    >
      <div
        className="animate-modal-settle w-full max-w-md rounded-xl bg-[#141923] border border-[#E2E8F0]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0]/10">
          <h3 className="font-display text-lg text-[#E2E8F0]">Settings</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="rounded p-1.5 text-[#94A3B8] hover:bg-[#1F2937] hover:text-[#E2E8F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Dialogue Engine */}
          <div>
            <label className="text-xs font-semibold text-[#E2E8F0]">
              ARCHIVIST-09 Dialogue Engine
            </label>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#94A3B8]">
              Choose live server-side AI interrogation or the deterministic local story engine. Progress and puzzles work identically in both modes.
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-lg bg-[#0B0E14] p-1 border border-[#E2E8F0]/10">
              <button
                type="button"
                onClick={() => setMode('live')}
                className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                  settings.dialogueMode === 'live'
                    ? 'bg-[#1D2534] text-[#38BDF8]'
                    : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                }`}
              >
                Live AI{liveAiAvailable ? '' : ' (Fallback)'}
              </button>
              <button
                type="button"
                onClick={() => setMode('local')}
                className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                  settings.dialogueMode === 'local'
                    ? 'bg-[#1D2534] text-[#FDE68A]'
                    : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                }`}
              >
                Local Engine
              </button>
            </div>
          </div>

          {/* Audio Controls */}
          <div className="space-y-3 pt-2 border-t border-[#E2E8F0]/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#E2E8F0]">
                Ambient Sound &amp; Effects
              </span>
              <button
                type="button"
                onClick={() => onChange({ soundEnabled: !settings.soundEnabled })}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0B0E14] px-3 py-1.5 text-xs text-[#E2E8F0] border border-[#E2E8F0]/12 hover:border-[#F59E0B]/40"
              >
                {settings.soundEnabled ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[#F59E0B]" />
                    <span>On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-[#64748B]" />
                    <span>Muted</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] text-[#94A3B8] w-14">Volume</span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(settings.ambientVolume * 100)}
                onChange={(e) =>
                  onChange({ ambientVolume: Number(e.target.value) / 100 })
                }
                aria-label="Audio volume"
                className="flex-1 accent-[#F59E0B]"
              />
              <span className="font-mono text-[11px] tabular-nums text-[#94A3B8] w-9 text-right">
                {Math.round(settings.ambientVolume * 100)}%
              </span>
            </div>
          </div>

          {/* Reset */}
          <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]/10">
            <span className="text-xs text-[#94A3B8]">Restart from scratch</span>
            <button
              type="button"
              onClick={onResetGame}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#2A1618] px-3 py-1.5 text-xs font-medium text-[#FCA5A5] border border-[#EF4444]/30 hover:bg-[#3B1E20] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>New Game</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
