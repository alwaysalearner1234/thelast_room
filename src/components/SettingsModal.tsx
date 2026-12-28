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
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#030504]/82 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Game Settings"
      onClick={onClose}
    >
      <div
        className="crt-window animate-modal-settle relative w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative z-10 flex items-center justify-between border-b border-[#C89B54]/55 bg-[#0A0E0A] px-4 py-3">
          <div>
            <div className="font-mono text-[9.5px] tracking-[0.16em] text-[#8CBC91]">
              CRT-09 // CONFIGURATION
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-wide phosphor-amber uppercase">
              Settings
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="flex h-7 w-7 items-center justify-center border border-[#C89B54]/65 bg-[#0D110C] font-mono text-sm text-[#E2B874] hover:bg-[#C89B54] hover:text-[#060906] transition-colors"
          >
            ×
          </button>
        </div>

        <div className="relative z-10 space-y-5 bg-[#070A07] p-5 font-mono">
          {/* Dialogue Engine Selector */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#D4CFC0]">
              ARCHIVIST-09 Dialogue Engine
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#8C948B]">
              Switch between live server-side AI interrogation and the deterministic local archive engine. All puzzles work identically in both modes.
            </p>
            <div className="mt-2.5 grid grid-cols-2 border border-[#C89B54]/45 bg-[#040604]">
              <button
                type="button"
                onClick={() => setMode('live')}
                className={`px-3 py-2 text-[11px] uppercase tracking-wider transition-colors ${
                  settings.dialogueMode === 'live'
                    ? 'bg-[#C89B54] text-[#060906] font-semibold'
                    : 'text-[#A69C86] hover:text-[#E2B874]'
                }`}
              >
                Live AI{liveAiAvailable ? '' : ' (Fallback)'}
              </button>
              <button
                type="button"
                onClick={() => setMode('local')}
                className={`border-l border-[#C89B54]/45 px-3 py-2 text-[11px] uppercase tracking-wider transition-colors ${
                  settings.dialogueMode === 'local'
                    ? 'bg-[#78A87E] text-[#060906] font-semibold'
                    : 'text-[#A69C86] hover:text-[#8CBC91]'
                }`}
              >
                Local Engine
              </button>
            </div>
          </div>

          {/* Existing Audio Controls (unchanged functionality) */}
          <div className="space-y-3 border-t border-[#2E382F] pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4CFC0]">
                Audio Output
              </span>
              <button
                type="button"
                onClick={() => onChange({ soundEnabled: !settings.soundEnabled })}
                className={`border px-3 py-1 text-[11px] uppercase tracking-wider transition-colors ${
                  settings.soundEnabled
                    ? 'border-[#8CBC91] bg-[#0F1B11] text-[#8CBC91]'
                    : 'border-[#485249] bg-[#0C100C] text-[#7D857D]'
                }`}
              >
                {settings.soundEnabled ? 'ON' : 'MUTED'}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-12 text-[10.5px] uppercase text-[#8C948B]">Level</span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(settings.ambientVolume * 100)}
                onChange={(e) =>
                  onChange({ ambientVolume: Number(e.target.value) / 100 })
                }
                aria-label="Audio volume"
                className="flex-1 accent-[#C89B54]"
              />
              <span className="w-10 text-right text-[11px] tabular-nums text-[#E2B874]">
                {Math.round(settings.ambientVolume * 100)}%
              </span>
            </div>
          </div>

          {/* Reset Control */}
          <div className="flex items-center justify-between border-t border-[#2E382F] pt-4">
            <span className="text-[11px] uppercase tracking-wider text-[#8C948B]">
              Clear current run
            </span>
            <button
              type="button"
              onClick={onResetGame}
              className="border border-[#B23E35] bg-[#1C0D0C] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#D9827B] hover:bg-[#B23E35] hover:text-[#F5EAE8] transition-colors"
            >
              New Game
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
