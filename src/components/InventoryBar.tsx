import {
  CLUE_CATALOG,
  formatTimeStamp,
  INVENTORY_CATALOG,
} from '../game/state';
import type { GameState, ItemId } from '../game/types';

interface InventoryBarProps {
  state: GameState;
  journalOpen: boolean;
  onToggleJournal: () => void;
  onSelectItem: (id: ItemId) => void;
  onInspectItem: (id: ItemId) => void;
}

const ITEM_CODES: Record<ItemId, string> = {
  glass_fuse: 'SP-01',
  torn_photo: 'EV-02',
  subject_badge: 'EV-03',
  incident_log: 'EV-04',
};

export function InventoryBar({
  state,
  journalOpen,
  onToggleJournal,
  onSelectItem,
  onInspectItem,
}: InventoryBarProps) {
  const discoveredList = state.discoveredClues
    .map((id) => CLUE_CATALOG[id])
    .filter(Boolean);

  return (
    <div className="relative z-20 shrink-0 border-t border-[#2B362C] bg-[#090D0A]">
      {/* Collapsible Aged Dossier / Case Notes Log */}
      {journalOpen && (
        <div className="border-b border-[#C89B54]/40 bg-[#060906] px-4 pt-3 pb-3.5 max-h-72 overflow-y-auto noir-scroll">
          <div className="mb-2.5 flex items-center justify-between border-b border-[#C89B54]/28 pb-1.5 font-mono text-[11px]">
            <h3 className="tracking-[0.12em] phosphor-amber uppercase">
              Case Notes · File 04-Vance
            </h3>
            <span className="tabular-nums text-[#8CBC91]">
              {discoveredList.length} / 6 ENTRIES
            </span>
          </div>
          {discoveredList.length === 0 ? (
            <p className="font-mono text-xs text-[#6E786E]">
              [NO ENTRIES] Inspect objects inside Observation Room 04 to log physical evidence.
            </p>
          ) : (
            <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-3">
              {discoveredList.map((clue) => (
                <div
                  key={clue.id}
                  className="aged-paper px-3 py-2 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#3A3022]/30 pb-1">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#1E1A13] truncate">
                      {clue.title}
                    </span>
                    <span className="font-mono text-[10px] tabular-nums text-[#6B2D26] shrink-0">
                      {formatTimeStamp(state.clueTimestamps[clue.id] ?? 0)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-snug text-[#27231A]">
                    {clue.summary}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main Institutional Evidence Tray */}
      <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-2 min-h-[58px]">
        <div className="flex items-center gap-2 overflow-x-auto noir-scroll min-w-0">
          <span className="mr-1 shrink-0 font-mono text-[11px] tracking-[0.1em] text-[#7D877D] uppercase">
            Evidence
          </span>
          {state.inventory.length === 0 ? (
            <span className="font-mono text-[11.5px] text-[#555E56] whitespace-nowrap">
              [EMPTY TRAY]
            </span>
          ) : (
            state.inventory.map((id) => {
              const item = INVENTORY_CATALOG[id];
              const active = state.selectedItemId === id;
              return (
                <div key={id} className="flex items-stretch shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectItem(id)}
                    onDoubleClick={() => onInspectItem(id)}
                    title={`${item.name} — Click to arm/select`}
                    className={`flex items-center gap-2 border px-2.5 py-1.5 font-mono text-[11.5px] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E2B874] ${
                      active
                        ? 'border-[#E2B874] bg-[#211A0E] text-[#F2D59B]'
                        : 'border-[#333D34] bg-[#0D130F] text-[#CFCAC0] hover:border-[#C89B54]/65'
                    }`}
                  >
                    <span className="text-[9.5px] text-[#8CBC91]">
                      [{ITEM_CODES[id]}]
                    </span>
                    <span>{item.shortName}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectItem(id)}
                    aria-label={`Inspect ${item.name}`}
                    className={`border-y border-r px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors whitespace-nowrap ${
                      active
                        ? 'border-[#E2B874] bg-[#16120A] text-[#E2B874] hover:bg-[#2B2111]'
                        : 'border-[#333D34] bg-[#080C09] text-[#7D877D] hover:text-[#D4CFC0] hover:bg-[#131A14]'
                    }`}
                  >
                    View
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Case Notes Toggle */}
        <button
          type="button"
          onClick={onToggleJournal}
          aria-expanded={journalOpen}
          className={`inline-flex shrink-0 items-center gap-2 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E2B874] ${
            journalOpen
              ? 'border-[#E2B874] bg-[#1A160D] text-[#EED39A]'
              : 'border-[#3A453B] bg-[#0D130F] text-[#D4CFC0] hover:border-[#C89B54]/70'
          }`}
        >
          <span>Case Notes</span>
          <span className="tabular-nums text-[#8CBC91]">
            [{discoveredList.length}]
          </span>
          <span aria-hidden="true">{journalOpen ? '▼' : '▲'}</span>
        </button>
      </div>
    </div>
  );
}
