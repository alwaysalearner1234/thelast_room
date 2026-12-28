import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Image as ImageIcon,
  Radio,
  Zap,
} from 'lucide-react';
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

function ItemGlyph({ id }: { id: ItemId }) {
  switch (id) {
    case 'glass_fuse':
      return <Zap className="h-4 w-4 text-[#F59E0B]" />;
    case 'torn_photo':
      return <ImageIcon className="h-4 w-4 text-[#BAE6FD]" />;
    case 'subject_badge':
      return <CreditCard className="h-4 w-4 text-[#38BDF8]" />;
    case 'incident_log':
      return <Radio className="h-4 w-4 text-[#FDE68A]" />;
  }
}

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
    <div className="relative z-20 shrink-0 border-t border-[#E2E8F0]/10 bg-[#141923]">
      {/* Collapsible Case Notes Drawer */}
      {journalOpen && (
        <div className="border-b border-[#E2E8F0]/10 bg-[#0E131D] px-4 py-3 max-h-48 overflow-y-auto noir-scroll">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold tracking-wide text-[#E2E8F0]">
              Case Notes
            </h3>
            <span className="font-mono text-[11px] tabular-nums text-[#64748B]">
              {discoveredList.length} recorded
            </span>
          </div>
          {discoveredList.length === 0 ? (
            <p className="text-xs text-[#64748B]">
              Click objects inside Observation Room 04 to log clues and physical evidence.
            </p>
          ) : (
            <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
              {discoveredList.map((clue) => (
                <div
                  key={clue.id}
                  className="rounded-md bg-[#141923] px-3 py-2 border border-[#E2E8F0]/10"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#FDE68A] truncate">
                      {clue.title}
                    </span>
                    <span className="font-mono text-[10.5px] tabular-nums text-[#64748B] shrink-0">
                      {formatTimeStamp(state.clueTimestamps[clue.id] ?? 0)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[#94A3B8]">
                    {clue.summary}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main Bottom Bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-2 min-h-[60px]">
        {/* Inventory Slots */}
        <div className="flex items-center gap-2 overflow-x-auto noir-scroll min-w-0">
          <span className="mr-1 shrink-0 text-xs font-medium text-[#94A3B8]">
            Inventory
          </span>
          {state.inventory.length === 0 ? (
            <span className="text-xs text-[#64748B] italic whitespace-nowrap">
              No items collected yet
            </span>
          ) : (
            state.inventory.map((id) => {
              const item = INVENTORY_CATALOG[id];
              const active = state.selectedItemId === id;
              return (
                <div key={id} className="flex items-center shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectItem(id)}
                    onDoubleClick={() => onInspectItem(id)}
                    title={`${item.name} — Click to select, or open details`}
                    className={`group flex items-center gap-2 rounded-l-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                      active
                        ? 'bg-[#261D10] text-[#FEF3C7] border border-[#F59E0B]/60'
                        : 'bg-[#0B0E14] text-[#E2E8F0] border border-[#E2E8F0]/12 hover:border-[#F59E0B]/40'
                    }`}
                  >
                    <ItemGlyph id={id} />
                    <span>{item.shortName}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectItem(id)}
                    aria-label={`Inspect ${item.name}`}
                    title="Inspect item"
                    className={`rounded-r-md border-y border-r px-2 py-2 text-[11px] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                      active
                        ? 'bg-[#1D160C] text-[#FDE68A] border-[#F59E0B]/60 hover:bg-[#2F2313]'
                        : 'bg-[#0B0E14] text-[#94A3B8] border-[#E2E8F0]/12 hover:text-[#E2E8F0] hover:bg-[#1A2130]'
                    }`}
                  >
                    Examine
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
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0B0E14] px-3 py-2 text-xs font-medium text-[#E2E8F0] border border-[#E2E8F0]/12 hover:border-[#F59E0B]/45 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#F59E0B]" />
          <span>Case Notes</span>
          <span className="font-mono tabular-nums text-[11px] text-[#94A3B8]">
            ({discoveredList.length})
          </span>
          {journalOpen ? (
            <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
          ) : (
            <ChevronUp className="h-3.5 w-3.5 text-[#64748B]" />
          )}
        </button>
      </div>
    </div>
  );
}
