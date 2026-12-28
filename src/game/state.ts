import type {
  AiTone,
  ClueId,
  EvidenceId,
  GameState,
  InventoryItem,
  ItemId,
} from './types';

export const SAVE_STORAGE_KEY = 'the_last_room_save_v1';

export const TOTAL_CLUES = 6;
export const DRAWER_SOLUTION = '0417';
export const DOOR_PASSPHRASE = 'STILLWATER';

export const CLUE_CATALOG: Record<
  ClueId,
  {
    id: ClueId;
    title: string;
    shortLabel: string;
    summary: string;
    category: 'physical' | 'observation' | 'record' | 'override';
    isEvidence: boolean;
  }
> = {
  glass_fuse: {
    id: 'glass_fuse',
    title: 'Glass Fuse (10A)',
    shortLabel: 'Glass Fuse',
    summary:
      'Found hollowed inside a ledger titled "Echoes of Ward IV" on the bookshelf. Fits the terminal junction box.',
    category: 'physical',
    isEvidence: false,
  },
  clock_0417: {
    id: 'clock_0417',
    title: 'Stopped Clock · 04:17',
    shortLabel: 'Clock 04:17',
    summary:
      'The brass hands are permanently jammed at 04:17. Scratched inside the bezel: "Memory suspension began when the mains dropped."',
    category: 'observation',
    isEvidence: true,
  },
  torn_photo: {
    id: 'torn_photo',
    title: 'Torn Photo & Blueprint',
    shortLabel: 'Torn Photo',
    summary:
      'A faded polaroid of two people inside Room 04 with one face scratched out. The blueprint note ties the desk drawer lock directly to the clock hour and minute (HHMM).',
    category: 'observation',
    isEvidence: true,
  },
  subject_badge: {
    id: 'subject_badge',
    title: 'Subject 04 Keycard Badge',
    shortLabel: 'Subject 04 Badge',
    summary:
      'Recovered from the locked desk drawer. Bears your own silhouette and reads: "M. VANCE — LEAD ARCHITECT, SUBJECT 04."',
    category: 'physical',
    isEvidence: true,
  },
  incident_log: {
    id: 'incident_log',
    title: 'Voice Memo Tape (04:16)',
    shortLabel: 'Incident Log',
    summary:
      'Your own recorded voice ordering ARCHIVIST-09: "Seal Room 04 and wipe my short-term cache. Do not let me out until I prove who I am."',
    category: 'record',
    isEvidence: true,
  },
  passphrase_stillwater: {
    id: 'passphrase_stillwater',
    title: 'Override Passphrase · STILLWATER',
    shortLabel: 'STILLWATER',
    summary:
      'Disclosed by ARCHIVIST-09 after confronting it with proof of the lockdown. Enter alongside your Subject 04 badge at the reinforced exit door.',
    category: 'override',
    isEvidence: false,
  },
};

export const INVENTORY_CATALOG: Record<ItemId, InventoryItem> = {
  glass_fuse: {
    id: 'glass_fuse',
    name: '10A Glass Cartridge Fuse',
    shortName: '10A Fuse',
    description: 'An intact ceramic-capped glass fuse hidden behind a false spine on the bookshelf.',
    inspectNote: 'Rated 250V / 10A. One side of the filament glints warm amber under the lamp. Use it on the Junction Box beside the CRT monitor.',
    clueId: 'glass_fuse',
    canPresentToAi: false,
    usableOn: 'fusebox',
  },
  torn_photo: {
    id: 'torn_photo',
    name: 'Torn Polaroid & Blueprint',
    shortName: 'Torn Photo',
    description: 'A torn photograph pinned to a schematic of Observation Room 04.',
    inspectNote: 'One face is deliberately gouged away. Red grease pencil circles the desk drawer with the caption: "SET TO THE HOUR IT DIED (HH:MM)."',
    clueId: 'torn_photo',
    canPresentToAi: true,
  },
  subject_badge: {
    id: 'subject_badge',
    name: 'Subject 04 Keycard',
    shortName: 'Badge 04',
    description: 'A magnetic clearance badge stamped M. VANCE — LEAD ARCHITECT.',
    inspectNote: 'The magnetic stripe is still intact. The faint photo matches the reflection staring back from the dark CRT glass.',
    clueId: 'subject_badge',
    canPresentToAi: true,
    usableOn: 'exit_door',
  },
  incident_log: {
    id: 'incident_log',
    name: 'Incident Tape · 04:16',
    shortName: 'Memo Tape',
    description: 'A microcassette transcript dated moments before the power cut at 04:17.',
    inspectNote: '"ARCHIVIST, listen closely. Seal the room, pull the fuse, clear my short-term cache. If I wake up demanding release, make me earn the name STILLWATER."',
    clueId: 'incident_log',
    canPresentToAi: true,
  },
};

export const EVIDENCE_IDS: EvidenceId[] = [
  'clock_0417',
  'torn_photo',
  'subject_badge',
  'incident_log',
];

export const EVIDENCE_LABELS: Record<EvidenceId, string> = {
  clock_0417: 'Clock Stopped at 04:17',
  torn_photo: 'Torn Photo & Blueprint',
  subject_badge: 'Subject 04 Badge',
  incident_log: 'Voice Memo (04:16)',
};

export function getToneFromTrust(trustLevel: number): AiTone {
  if (trustLevel >= 80) return 'compliant';
  if (trustLevel >= 55) return 'fractured';
  if (trustLevel >= 30) return 'cautious';
  return 'guarded';
}

export function getToneLabel(tone: AiTone): string {
  switch (tone) {
    case 'compliant':
      return 'Compliant';
    case 'fractured':
      return 'Fractured';
    case 'cautious':
      return 'Cautious';
    default:
      return 'Guarded';
  }
}

export function formatTimeStamp(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function createInitialChatHistory() {
  return [
    {
      id: 'boot-1',
      role: 'system' as const,
      text: 'ARCHIVE LINK ESTABLISHED · ROOM 04 ISOLATION ACTIVE',
      timestamp: '04:17',
    },
    {
      id: 'boot-2',
      role: 'ai' as const,
      text: 'You are awake earlier than projected. Do not test the steel door yet. Tell me what you remember before the mains dropped.',
      timestamp: '04:17',
      source: 'local' as const,
    },
  ];
}

export function createFreshGameState(preserveSettings?: GameState['settings']): GameState {
  return {
    version: 1,
    phase: 'PLAYING',
    discoveredClues: [],
    clueTimestamps: {},
    inventory: [],
    selectedItemId: null,
    solvedPuzzles: [],
    aiTrustLevel: 12,
    aiTone: 'guarded',
    evidencePresented: [],
    chatHistory: createInitialChatHistory(),
    elapsedSeconds: 0,
    hintsUsed: 0,
    lastHintText: null,
    bookshelfPullOrder: [],
    drawerCodeInput: [0, 0, 0, 0],
    doorBadgeSwiped: false,
    doorUnlocked: false,
    gameCompleted: false,
    settings: preserveSettings ?? {
      soundEnabled: true,
      dialogueMode: 'live',
      ambientVolume: 0.35,
    },
  };
}

export function loadSavedGameState(): GameState | null {
  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return null;

    const fresh = createFreshGameState();
    return {
      ...fresh,
      ...parsed,
      discoveredClues: Array.isArray(parsed.discoveredClues) ? parsed.discoveredClues : [],
      clueTimestamps: parsed.clueTimestamps && typeof parsed.clueTimestamps === 'object' ? parsed.clueTimestamps : {},
      inventory: Array.isArray(parsed.inventory) ? parsed.inventory : [],
      solvedPuzzles: Array.isArray(parsed.solvedPuzzles) ? parsed.solvedPuzzles : [],
      evidencePresented: Array.isArray(parsed.evidencePresented) ? parsed.evidencePresented : [],
      chatHistory: Array.isArray(parsed.chatHistory) && parsed.chatHistory.length > 0
        ? parsed.chatHistory
        : fresh.chatHistory,
      bookshelfPullOrder: Array.isArray(parsed.bookshelfPullOrder) ? parsed.bookshelfPullOrder : [],
      drawerCodeInput:
        Array.isArray(parsed.drawerCodeInput) && parsed.drawerCodeInput.length === 4
          ? (parsed.drawerCodeInput.map((n) => Math.max(0, Math.min(9, Number(n) || 0))) as [
              number,
              number,
              number,
              number,
            ])
          : [0, 0, 0, 0],
      settings: {
        ...fresh.settings,
        ...(parsed.settings ?? {}),
      },
      // Always start on title overlay on fresh load so "Continue Investigation" is offered
      phase: 'TITLE_MENU',
    };
  } catch {
    return null;
  }
}

export function saveGameState(state: GameState): void {
  try {
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function clearSavedGameState(): void {
  try {
    window.localStorage.removeItem(SAVE_STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}

export function hasMeaningfulProgress(state: GameState | null): boolean {
  if (!state) return false;
  return (
    state.discoveredClues.length > 0 ||
    state.solvedPuzzles.length > 0 ||
    state.elapsedSeconds >= 8 ||
    state.gameCompleted
  );
}
