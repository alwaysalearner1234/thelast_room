import { DOOR_PASSPHRASE, DRAWER_SOLUTION } from './state';
import type { GameState, HotspotDefinition, HotspotId } from './types';

export const HOTSPOTS: Record<HotspotId, HotspotDefinition> = {
  bookshelf: {
    id: 'bookshelf',
    label: 'Bookshelf',
    hintTitle: 'Examine Bookshelf',
    ariaLabel: 'Inspect the tall wooden bookshelf on the left wall',
  },
  clock: {
    id: 'clock',
    label: 'Wall Clock',
    hintTitle: 'Inspect Wall Clock',
    ariaLabel: 'Inspect the dusty brass wall clock',
  },
  pinboard: {
    id: 'pinboard',
    label: 'Pinboard',
    hintTitle: 'Examine Photo & Blueprint',
    ariaLabel: 'Inspect the torn photograph and room blueprint on the pinboard',
  },
  fusebox: {
    id: 'fusebox',
    label: 'Junction Box',
    hintTitle: 'Open Power Junction Box',
    ariaLabel: 'Open the wall junction box beside the monitor',
  },
  desk_drawer: {
    id: 'desk_drawer',
    label: 'Desk Drawer',
    hintTitle: 'Inspect Locked Drawer',
    ariaLabel: 'Examine the 4-digit brass combination lock on the desk drawer',
  },
  terminal: {
    id: 'terminal',
    label: 'CRT Terminal',
    hintTitle: 'Focus Terminal Console',
    ariaLabel: 'Inspect the CRT terminal connected to ARCHIVIST-09',
  },
  exit_door: {
    id: 'exit_door',
    label: 'Exit Door',
    hintTitle: 'Inspect Reinforced Door',
    ariaLabel: 'Inspect the reinforced steel exit door and keypad',
  },
};

export interface ShelfBook {
  id: number;
  title: string;
  author: string;
  color: string;
  spineAccent: string;
  isHollow: boolean;
  flavor: string;
}

export const SHELF_BOOKS: ShelfBook[] = [
  {
    id: 0,
    title: 'Thermal Drafts',
    author: 'E. Halvorsen',
    color: '#1E293B',
    spineAccent: '#64748B',
    isHollow: false,
    flavor: 'Water-stained maintenance charts for Wing B ventilation. Nothing tucked inside.',
  },
  {
    id: 1,
    title: 'Echoes of Ward IV',
    author: 'M. Vance',
    color: '#3B231A',
    spineAccent: '#F59E0B',
    isHollow: true,
    flavor: 'The leather cover sits a millimeter proud of the shelf. Inside, the pages have been neatly cut away around a brass cradle holding a 10A glass fuse.',
  },
  {
    id: 2,
    title: 'Signal & Drift',
    author: 'A. Kuroda',
    color: '#1B2A32',
    spineAccent: '#38BDF8',
    isHollow: false,
    flavor: 'Margins filled with neat notes about memory isolation loops and Faraday shielding.',
  },
  {
    id: 3,
    title: 'Archive Index',
    author: 'Room 04',
    color: '#25262E',
    spineAccent: '#94A3B8',
    isHollow: false,
    flavor: 'The final entry stops mid-sentence: "Transferring override phrase to ARCHIVIST-09 prior to—"',
  },
];

export function isTerminalPowered(state: GameState): boolean {
  return state.solvedPuzzles.includes('power_restored');
}

export function isDrawerUnlocked(state: GameState): boolean {
  return state.solvedPuzzles.includes('drawer_unlocked');
}

export function isAiUnlocked(state: GameState): boolean {
  return (
    state.solvedPuzzles.includes('ai_interrogation') ||
    state.discoveredClues.includes('passphrase_stillwater')
  );
}

export function checkDrawerCode(digits: [number, number, number, number]): boolean {
  return digits.join('') === DRAWER_SOLUTION;
}

export function checkDoorPassphrase(raw: string): boolean {
  return raw.trim().toUpperCase() === DOOR_PASSPHRASE;
}

export function getContextualHint(state: GameState): {
  title: string;
  body: string;
  targetHotspot?: HotspotId;
} {
  if (!state.discoveredClues.includes('glass_fuse')) {
    return {
      title: 'Check the Bookshelf',
      body: 'The CRT terminal has no mains power. Inspect the bookshelf on the left — one volume marked with amber trim feels suspiciously light.',
      targetHotspot: 'bookshelf',
    };
  }

  if (!isTerminalPowered(state)) {
    return {
      title: 'Restore Terminal Power',
      body: 'Open the wall Junction Box to the right of the monitor and install the 10A Glass Fuse you recovered.',
      targetHotspot: 'fusebox',
    };
  }

  if (!state.discoveredClues.includes('clock_0417')) {
    return {
      title: 'Note the Stopped Time',
      body: 'Look closely at the dusty brass Wall Clock above the desk. The hands stopped at the exact minute the room lost power.',
      targetHotspot: 'clock',
    };
  }

  if (!state.discoveredClues.includes('torn_photo')) {
    return {
      title: 'Read the Pinboard Blueprint',
      body: 'Examine the Torn Photo & Blueprint pinned between the clock and the terminal. It explains what the 4-digit desk lock expects.',
      targetHotspot: 'pinboard',
    };
  }

  if (!isDrawerUnlocked(state)) {
    return {
      title: 'Unlock the Desk Drawer',
      body: 'Set the 4-digit brass combination lock to the stopped clock time: 0 · 4 · 1 · 7. Inside wait two critical pieces of evidence.',
      targetHotspot: 'desk_drawer',
    };
  }

  if (!isAiUnlocked(state)) {
    const remaining = (['clock_0417', 'torn_photo', 'subject_badge', 'incident_log'] as const).filter(
      (id) => !state.evidencePresented.includes(id),
    );
    if (remaining.length > 0) {
      return {
        title: 'Confront ARCHIVIST-09',
        body: `Use the "Present Evidence" buttons in the right-hand terminal console. Presenting at least 3 key artifacts (including the Subject 04 Badge and Memo Tape) breaks the seal directive.`,
        targetHotspot: 'terminal',
      };
    }
    return {
      title: 'Demand the Override Phrase',
      body: 'You have presented the proof. Ask ARCHIVIST-09 directly for the exit override passphrase.',
      targetHotspot: 'terminal',
    };
  }

  return {
    title: 'Unlock the Reinforced Exit Door',
    body: 'Click the steel Exit Door on the far right, swipe your Subject 04 Keycard Badge, and type the override passphrase: STILLWATER.',
    targetHotspot: 'exit_door',
  };
}
