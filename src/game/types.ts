export type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'ESCAPED';

export type HotspotId =
  | 'bookshelf'
  | 'clock'
  | 'pinboard'
  | 'fusebox'
  | 'desk_drawer'
  | 'terminal'
  | 'exit_door';

export type ClueId =
  | 'glass_fuse'
  | 'clock_0417'
  | 'torn_photo'
  | 'subject_badge'
  | 'incident_log'
  | 'passphrase_stillwater';

export type EvidenceId =
  | 'clock_0417'
  | 'torn_photo'
  | 'subject_badge'
  | 'incident_log';

export type ItemId =
  | 'glass_fuse'
  | 'torn_photo'
  | 'subject_badge'
  | 'incident_log';

export type AiTone = 'guarded' | 'cautious' | 'fractured' | 'compliant';

export type DialogueMode = 'live' | 'local';

export interface ClueRecord {
  id: ClueId;
  title: string;
  shortLabel: string;
  summary: string;
  foundAtSeconds: number;
  category: 'physical' | 'observation' | 'record' | 'override';
  isEvidence: boolean;
}

export interface InventoryItem {
  id: ItemId;
  name: string;
  shortName: string;
  description: string;
  inspectNote: string;
  clueId: ClueId;
  canPresentToAi: boolean;
  usableOn?: HotspotId;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai' | 'system';
  text: string;
  timestamp: string;
  evidenceId?: EvidenceId;
  source?: 'live' | 'local';
}

export interface GameSettings {
  soundEnabled: boolean;
  dialogueMode: DialogueMode;
  ambientVolume: number;
}

export interface GameState {
  version: number;
  phase: GamePhase;
  discoveredClues: ClueId[];
  clueTimestamps: Partial<Record<ClueId, number>>;
  inventory: ItemId[];
  selectedItemId: ItemId | null;
  solvedPuzzles: string[];
  aiTrustLevel: number;
  aiTone: AiTone;
  evidencePresented: EvidenceId[];
  chatHistory: ChatMessage[];
  elapsedSeconds: number;
  hintsUsed: number;
  lastHintText: string | null;
  bookshelfPullOrder: number[];
  drawerCodeInput: [number, number, number, number];
  doorBadgeSwiped: boolean;
  doorUnlocked: boolean;
  gameCompleted: boolean;
  settings: GameSettings;
}

export interface HotspotDefinition {
  id: HotspotId;
  label: string;
  hintTitle: string;
  ariaLabel: string;
}
