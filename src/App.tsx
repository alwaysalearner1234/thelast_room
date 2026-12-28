import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { queryArchivist } from './game/ai';
import { noirAudio } from './game/audio';
import { getContextualHint, isTerminalPowered } from './game/puzzles';
import {
  createFreshGameState,
  formatTimeStamp,
  getToneFromTrust,
  getToneLabel,
  hasMeaningfulProgress,
  loadSavedGameState,
  saveGameState,
  TOTAL_CLUES,
} from './game/state';
import type {
  ClueId,
  EvidenceId,
  GameSettings,
  GameState,
  HotspotId,
  ItemId,
} from './game/types';
import { EndingModal } from './components/EndingModal';
import { InspectModal, type ModalTarget } from './components/InspectModal';
import { InventoryBar } from './components/InventoryBar';
import { RoomScene } from './components/RoomScene';
import { SettingsModal } from './components/SettingsModal';
import { TerminalPanel } from './components/TerminalPanel';
import { TitleOverlay } from './components/TitleOverlay';

interface ToastMessage {
  id: number;
  title: string;
  body?: string;
  tone: 'amber' | 'cyan';
}

export default function App() {
  const [savedSnapshot] = useState<GameState | null>(() => loadSavedGameState());
  const [state, setState] = useState<GameState>(() =>
    savedSnapshot ? savedSnapshot : { ...createFreshGameState(), phase: 'TITLE_MENU' },
  );
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [justPoweredOn, setJustPoweredOn] = useState(false);
  const [liveAiAvailable, setLiveAiAvailable] = useState(false);
  const [highlightedHotspot, setHighlightedHotspot] = useState<HotspotId | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const chatInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (title: string, body?: string, tone: 'amber' | 'cyan' = 'amber') => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      setToast({ id: Date.now(), title, body, tone });
      toastTimerRef.current = window.setTimeout(() => setToast(null), 4600);
    },
    [],
  );

  // Detect live Gemini backend availability once on mount
  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { liveAiAvailable?: boolean } | null) => {
        if (active && data) {
          setLiveAiAvailable(Boolean(data.liveAiAvailable));
        }
      })
      .catch(() => {
        if (active) setLiveAiAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Sync audio preferences
  useEffect(() => {
    noirAudio.setPreferences(state.settings.soundEnabled, state.settings.ambientVolume);
    if (state.phase === 'PLAYING' && state.settings.soundEnabled) {
      noirAudio.startAmbient();
    } else if (!state.settings.soundEnabled) {
      noirAudio.stopAmbient();
    }
  }, [state.phase, state.settings.soundEnabled, state.settings.ambientVolume]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      noirAudio.stopAmbient();
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  // Auto-save full state to localStorage on changes
  useEffect(() => {
    if (state.phase === 'TITLE_MENU') return;
    saveGameState(state);
  }, [state]);

  // Active investigation timer
  useEffect(() => {
    if (state.phase !== 'PLAYING') return;
    const id = window.setInterval(() => {
      setState((prev) => ({ ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }));
    }, 1000);
    return () => window.clearInterval(id);
  }, [state.phase]);

  // Escape closes active modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalTarget(null);
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const addClue = useCallback((prev: GameState, clueId: ClueId, itemId?: ItemId): GameState => {
    const discovered = prev.discoveredClues.includes(clueId)
      ? prev.discoveredClues
      : [...prev.discoveredClues, clueId];
    const timestamps = prev.clueTimestamps[clueId]
      ? prev.clueTimestamps
      : { ...prev.clueTimestamps, [clueId]: prev.elapsedSeconds };
    const inventory =
      itemId && !prev.inventory.includes(itemId) ? [...prev.inventory, itemId] : prev.inventory;
    return {
      ...prev,
      discoveredClues: discovered,
      clueTimestamps: timestamps,
      inventory,
    };
  }, []);

  const handleStartFresh = () => {
    noirAudio.playClick();
    const fresh = createFreshGameState(state.settings);
    saveGameState(fresh);
    setState(fresh);
    setModalTarget(null);
    setSettingsOpen(false);
    setJournalOpen(false);
    setHighlightedHotspot(null);
    noirAudio.startAmbient();
  };

  const handleContinue = () => {
    noirAudio.playClick();
    setState((prev) => ({
      ...prev,
      phase: prev.gameCompleted ? 'ESCAPED' : 'PLAYING',
    }));
    noirAudio.startAmbient();
  };

  const handleInspectHotspot = (hotspot: HotspotId) => {
    noirAudio.playClick();

    // Quick-use selected item directly on matching room hotspot
    if (hotspot === 'fusebox' && state.selectedItemId === 'glass_fuse' && !isTerminalPowered(state)) {
      handleInstallFuse();
      return;
    }

    if (hotspot === 'exit_door' && state.selectedItemId === 'subject_badge' && !state.doorBadgeSwiped) {
      handleSwipeBadge();
      setModalTarget({ type: 'hotspot', id: 'exit_door' });
      return;
    }

    if (hotspot === 'terminal') {
      if (isTerminalPowered(state)) {
        chatInputRef.current?.focus();
      } else {
        setModalTarget({ type: 'hotspot', id: 'fusebox' });
      }
      return;
    }

    setModalTarget({ type: 'hotspot', id: hotspot });
  };

  const handleTakeFuse = () => {
    noirAudio.playClueFound();
    setState((prev) => addClue(prev, 'glass_fuse', 'glass_fuse'));
    showToast('Clue Logged · Glass Fuse (10A)', 'Install it in the Junction Box beside the CRT monitor.', 'amber');
  };

  const handleRecordClock = () => {
    noirAudio.playClueFound();
    const already = state.discoveredClues.includes('clock_0417');
    setState((prev) => addClue(prev, 'clock_0417'));
    if (!already) {
      showToast('Clue Logged · Stopped Clock (04:17)', 'Recorded in Case Notes — can be presented to ARCHIVIST-09.', 'amber');
    }
  };

  const handleTakePhoto = () => {
    noirAudio.playClueFound();
    setState((prev) => addClue(prev, 'torn_photo', 'torn_photo'));
    showToast('Evidence Collected · Torn Photo & Blueprint', 'Links the desk drawer combination to the stopped clock.', 'amber');
  };

  const handleInstallFuse = () => {
    noirAudio.playPowerOn();
    setJustPoweredOn(true);
    window.setTimeout(() => setJustPoweredOn(false), 700);

    setState((prev) => ({
      ...prev,
      selectedItemId: prev.selectedItemId === 'glass_fuse' ? null : prev.selectedItemId,
      solvedPuzzles: prev.solvedPuzzles.includes('power_restored')
        ? prev.solvedPuzzles
        : [...prev.solvedPuzzles, 'power_restored'],
    }));
    setModalTarget(null);
    showToast('Power Restored · ARCHIVIST-09 Online', 'Question the terminal or present evidence on the right.', 'cyan');
  };

  const handleDrawerDigitChange = (digits: [number, number, number, number]) => {
    setState((prev) => ({ ...prev, drawerCodeInput: digits }));
  };

  const handleUnlockDrawer = () => {
    noirAudio.playUnlock();
    setState((prev) => {
      let next = addClue(prev, 'subject_badge', 'subject_badge');
      next = addClue(next, 'incident_log', 'incident_log');
      return {
        ...next,
        solvedPuzzles: next.solvedPuzzles.includes('drawer_unlocked')
          ? next.solvedPuzzles
          : [...next.solvedPuzzles, 'drawer_unlocked'],
      };
    });
    showToast('Drawer Unlocked', 'Recovered Subject 04 Badge and Voice Memo Tape (04:16).', 'cyan');
  };

  const handleSwipeBadge = () => {
    if (!state.inventory.includes('subject_badge')) return;
    noirAudio.playClueFound();
    setState((prev) => ({
      ...prev,
      doorBadgeSwiped: true,
      selectedItemId: prev.selectedItemId === 'subject_badge' ? null : prev.selectedItemId,
    }));
    showToast('Badge Accepted', 'M. Vance (Subject 04) cleared. Now enter the override passphrase.', 'cyan');
  };

  const handleEscapeDoor = () => {
    noirAudio.playUnlock();
    setModalTarget(null);
    setState((prev) => ({
      ...prev,
      doorUnlocked: true,
      gameCompleted: true,
      phase: 'ESCAPED',
    }));
  };

  const handleSendMessage = async (text: string, presentingEvidence: EvidenceId | null = null) => {
    if (isThinking) return;
    noirAudio.playTerminalPing();

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user' as const,
      text,
      timestamp: formatTimeStamp(state.elapsedSeconds),
      evidenceId: presentingEvidence ?? undefined,
    };

    const nextPresented =
      presentingEvidence && !state.evidencePresented.includes(presentingEvidence)
        ? [...state.evidencePresented, presentingEvidence]
        : state.evidencePresented;

    const snapshotForQuery: GameState = {
      ...state,
      chatHistory: [...state.chatHistory, userMsg],
    };

    setState((prev) => ({
      ...prev,
      evidencePresented: nextPresented,
      chatHistory: [...prev.chatHistory, userMsg],
    }));

    setIsThinking(true);
    try {
      // Slight pacing delay in local mode so ARCHIVIST feels deliberate
      const [result] = await Promise.all([
        queryArchivist(snapshotForQuery, text, presentingEvidence),
        new Promise((r) => window.setTimeout(r, 420)),
      ]);

      noirAudio.playTerminalPing();
      setState((prev) => {
        const nextTrust = Math.max(0, Math.min(100, prev.aiTrustLevel + result.trustDelta));
        const nextTone = result.revealedPassphrase ? 'compliant' : getToneFromTrust(nextTrust);
        let updated: GameState = {
          ...prev,
          aiTrustLevel: nextTrust,
          aiTone: nextTone,
          chatHistory: [
            ...prev.chatHistory,
            {
              id: `ai-${Date.now()}`,
              role: 'ai',
              text: result.reply,
              timestamp: formatTimeStamp(prev.elapsedSeconds),
              source: result.source,
            },
          ],
        };

        if (result.revealedPassphrase && !prev.discoveredClues.includes('passphrase_stillwater')) {
          updated = addClue(updated, 'passphrase_stillwater');
          updated = {
            ...updated,
            solvedPuzzles: updated.solvedPuzzles.includes('ai_interrogation')
              ? updated.solvedPuzzles
              : [...updated.solvedPuzzles, 'ai_interrogation'],
          };
        }
        return updated;
      });

      if (result.revealedPassphrase && !state.discoveredClues.includes('passphrase_stillwater')) {
        noirAudio.playUnlock();
        showToast('Passphrase Revealed · STILLWATER', 'Use your Subject 04 badge and passphrase at the Exit Door.', 'cyan');
      }
    } finally {
      setIsThinking(false);
    }
  };

  const handleRequestHint = () => {
    noirAudio.playClick();
    const hint = getContextualHint(state);
    setState((prev) => ({
      ...prev,
      hintsUsed: prev.hintsUsed + 1,
      lastHintText: hint.body,
    }));
    if (hint.targetHotspot) {
      setHighlightedHotspot(hint.targetHotspot);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = window.setTimeout(() => setHighlightedHotspot(null), 5000);
    }
    showToast(`Hint · ${hint.title}`, hint.body, 'amber');
  };

  const handleSelectItem = (id: ItemId) => {
    noirAudio.playClick();
    setState((prev) => ({
      ...prev,
      selectedItemId: prev.selectedItemId === id ? null : id,
    }));
  };

  const handleUpdateSettings = (patch: Partial<GameSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const hasSave = hasMeaningfulProgress(savedSnapshot);

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#040605] text-[#D4CFC0]">
      {/* Institutional Surveillance Top HUD Bar */}
      <header className="relative z-20 flex shrink-0 items-center justify-between gap-3 px-3 sm:px-4 py-2 border-b border-[#2B362C] bg-[#090D0A]">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <span className="h-2 w-2 rounded-full bg-[#B23E35] animate-rec" aria-hidden="true" />
            <h1 className="font-display text-lg sm:text-xl font-bold tracking-[0.08em] text-[#E6DFCA] uppercase whitespace-nowrap">
              THE LAST ROOM
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-3 font-mono text-[11px] text-[#8E968D] whitespace-nowrap tabular-nums">
            <span className="text-[#3C463D]" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5">
              <span>CLUES</span>
              <strong className="phosphor-amber">
                {state.discoveredClues.length}/{TOTAL_CLUES}
              </strong>
            </span>
            <span className="text-[#3C463D]" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span>AI</span>
              <strong className="phosphor-green">
                {getToneLabel(state.aiTone).toUpperCase()} ({state.aiTrustLevel}%)
              </strong>
            </span>
            <span className="text-[#3C463D]" aria-hidden="true">·</span>
            <span className="text-[#C8C2AE]">
              {formatTimeStamp(state.elapsedSeconds)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 font-mono">
          <button
            type="button"
            onClick={handleRequestHint}
            className="border border-[#C89B54]/60 bg-[#0F120C] px-2.5 py-1 text-[10.5px] uppercase tracking-wider text-[#E2B874] hover:bg-[#C89B54] hover:text-[#060906] transition-colors whitespace-nowrap"
            title="Show next contextual hint"
          >
            Hint
          </button>

          <button
            type="button"
            onClick={() =>
              handleUpdateSettings({ soundEnabled: !state.settings.soundEnabled })
            }
            aria-label={state.settings.soundEnabled ? 'Mute sound' : 'Enable sound'}
            title={state.settings.soundEnabled ? 'Mute audio' : 'Unmute audio'}
            className="inline-flex items-center justify-center border border-[#3A453B] bg-[#0D130F] p-1 text-[#C8C2AE] hover:border-[#C89B54]/65 transition-colors"
          >
            {state.settings.soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#E2B874]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#667067]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Open settings"
            title="Settings"
            className="border border-[#3A453B] bg-[#0D130F] px-2.5 py-1 text-[10.5px] uppercase tracking-wider text-[#CFCAC0] hover:border-[#C89B54]/65 hover:text-[#E2B874] transition-colors whitespace-nowrap"
          >
            Settings
          </button>

          <button
            type="button"
            onClick={handleStartFresh}
            aria-label="Start new game"
            title="New Game"
            className="hidden sm:inline-flex border border-[#3A453B] bg-[#0D130F] px-2.5 py-1 text-[10.5px] uppercase tracking-wider text-[#A9B1A8] hover:border-[#B23E35] hover:text-[#E28F88] transition-colors whitespace-nowrap"
          >
            Reset
          </button>
        </div>
      </header>

      {/* Main Split Stage (~65% Room CCTV Feed / ~35% CRT Terminal) */}
      <main className="relative flex flex-1 min-h-0 flex-col lg:flex-row overflow-hidden">
        <section
          className="relative flex-1 lg:w-[65%] min-h-[290px] lg:min-h-0"
          aria-label="Observation Room Scene"
        >
          <RoomScene
            state={state}
            highlightedHotspot={highlightedHotspot}
            onInspect={handleInspectHotspot}
          />

          {/* Compact mobile clue counter */}
          <div className="md:hidden pointer-events-none absolute top-9 left-3 flex items-center gap-2 border border-[#C89B54]/45 bg-[#060906]/90 px-2 py-0.5 font-mono text-[10px] tabular-nums text-[#D4CFC0]">
            <span className="phosphor-amber">
              {state.discoveredClues.length}/{TOTAL_CLUES}
            </span>
            <span className="text-[#4F574F]">|</span>
            <span>{formatTimeStamp(state.elapsedSeconds)}</span>
          </div>

          {/* Analog CRT System Alert Toast */}
          {toast && (
            <div
              key={toast.id}
              role="status"
              className={`animate-modal-settle absolute top-9 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-md border px-3.5 py-2.5 font-mono shadow-2xl ${
                toast.tone === 'cyan'
                  ? 'border-[#8CBC91]/80 bg-[#08120B]/95 text-[#D8EBD9]'
                  : 'border-[#C89B54]/85 bg-[#120F09]/95 text-[#F0D9AD]'
              }`}
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider">
                [{toast.tone === 'cyan' ? 'LOG' : 'ALERT'}] {toast.title}
              </div>
              {toast.body && (
                <div className="mt-0.5 text-[11px] leading-snug text-[#B8B4A6]">
                  {toast.body}
                </div>
              )}
            </div>
          )}
        </section>

        <section className="h-[44vh] lg:h-full lg:w-[35%] lg:max-w-[460px] lg:min-w-[320px] shrink-0">
          <TerminalPanel
            state={state}
            isThinking={isThinking}
            liveAiAvailable={liveAiAvailable}
            justPoweredOn={justPoweredOn}
            onSendMessage={handleSendMessage}
            onOpenFuseBox={() => setModalTarget({ type: 'hotspot', id: 'fusebox' })}
            onOpenExitDoor={() => setModalTarget({ type: 'hotspot', id: 'exit_door' })}
            onToggleJournal={() => {
              noirAudio.playClick();
              setJournalOpen((v) => !v);
            }}
            onOpenSettings={() => setSettingsOpen(true)}
            onRequestHint={handleRequestHint}
            inputRef={chatInputRef}
          />
        </section>
      </main>

      {/* Bottom Inventory & Case Notes Bar */}
      <InventoryBar
        state={state}
        journalOpen={journalOpen}
        onToggleJournal={() => {
          noirAudio.playClick();
          setJournalOpen((v) => !v);
        }}
        onSelectItem={handleSelectItem}
        onInspectItem={(id) => {
          noirAudio.playClick();
          setModalTarget({ type: 'item', id });
        }}
      />

      {/* Inspection / Puzzle Zoom Modals */}
      <InspectModal
        target={modalTarget}
        state={state}
        onClose={() => setModalTarget(null)}
        onTakeFuse={handleTakeFuse}
        onRecordClock={handleRecordClock}
        onTakePhoto={handleTakePhoto}
        onInstallFuse={handleInstallFuse}
        onDrawerDigitChange={handleDrawerDigitChange}
        onUnlockDrawer={handleUnlockDrawer}
        onSwipeBadge={handleSwipeBadge}
        onEscapeDoor={handleEscapeDoor}
        onPlayClick={() => noirAudio.playClick()}
        onPlayDial={() => noirAudio.playDialTick()}
        onPlayError={() => noirAudio.playError()}
      />

      {/* Settings Modal */}
      <SettingsModal
        open={settingsOpen}
        settings={state.settings}
        liveAiAvailable={liveAiAvailable}
        onClose={() => setSettingsOpen(false)}
        onChange={handleUpdateSettings}
        onResetGame={handleStartFresh}
      />

      {/* Title Screen / Continue Investigation Overlay */}
      {state.phase === 'TITLE_MENU' && (
        <TitleOverlay
          hasSave={hasSave}
          savedState={savedSnapshot}
          onContinue={handleContinue}
          onStartFresh={handleStartFresh}
        />
      )}

      {/* Ending Summary Screen */}
      {state.phase === 'ESCAPED' && (
        <EndingModal state={state} onPlayAgain={handleStartFresh} />
      )}
    </div>
  );
}
