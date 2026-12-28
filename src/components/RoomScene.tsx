import type { KeyboardEvent } from 'react';
import { HOTSPOTS, isAiUnlocked, isDrawerUnlocked, isTerminalPowered } from '../game/puzzles';
import type { GameState, HotspotId } from '../game/types';

interface RoomSceneProps {
  state: GameState;
  highlightedHotspot: HotspotId | null;
  onInspect: (hotspot: HotspotId) => void;
}

const DUST_MOTES = [
  { x: 255, y: 245, r: 1.6, delay: '0s', duration: '9s', slow: false },
  { x: 310, y: 290, r: 1.2, delay: '1.8s', duration: '11s', slow: true },
  { x: 365, y: 265, r: 1.8, delay: '3.2s', duration: '8.5s', slow: false },
  { x: 420, y: 315, r: 1.3, delay: '0.7s', duration: '12s', slow: true },
  { x: 455, y: 365, r: 1.5, delay: '4.1s', duration: '10s', slow: false },
  { x: 390, y: 405, r: 1.1, delay: '2.4s', duration: '13s', slow: true },
  { x: 495, y: 320, r: 1.4, delay: '5.5s', duration: '9.5s', slow: false },
  { x: 270, y: 175, r: 1.2, delay: '1.1s', duration: '10.5s', slow: true },
];

const RAIN_DROPS = [
  { x: 258, y: 78, delay: '0s', dur: '1.4s' },
  { x: 280, y: 92, delay: '0.4s', dur: '1.2s' },
  { x: 304, y: 74, delay: '0.9s', dur: '1.5s' },
  { x: 328, y: 86, delay: '0.2s', dur: '1.3s' },
  { x: 348, y: 72, delay: '0.7s', dur: '1.6s' },
  { x: 366, y: 96, delay: '1.1s', dur: '1.25s' },
];

function handleKey(e: KeyboardEvent, fn: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    fn();
  }
}

export function RoomScene({ state, highlightedHotspot, onInspect }: RoomSceneProps) {
  const powered = isTerminalPowered(state);
  const drawerOpen = isDrawerUnlocked(state);
  const aiReady = isAiUnlocked(state);
  const hasFuse = state.discoveredClues.includes('glass_fuse');
  const hasClock = state.discoveredClues.includes('clock_0417');
  const hasPhoto = state.discoveredClues.includes('torn_photo');

  const isSelectedFuse = state.selectedItemId === 'glass_fuse';
  const isSelectedBadge = state.selectedItemId === 'subject_badge';

  const glowClass = (id: HotspotId) =>
    highlightedHotspot === id ? 'opacity-100 animate-hotspot-glow' : '';

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#080B10] select-none">
      {/* Subtle atmospheric radial vignette behind SVG */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 45% 48%, rgba(245, 158, 11, 0.055) 0%, rgba(11, 14, 20, 0.3) 55%, rgba(5, 7, 11, 0.92) 100%)',
        }}
      />

      <svg
        viewBox="0 0 1100 660"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        role="img"
        aria-label="Interactive observation room study containing a bookshelf, wall clock, pinboard, junction box, locked desk drawer, CRT terminal, and reinforced steel exit door"
      >
        <defs>
          {/* Wall & Floor Gradients */}
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0D121B" />
            <stop offset="65%" stopColor="#121824" />
            <stop offset="100%" stopColor="#0B0F17" />
          </linearGradient>
          <linearGradient id="leftWallGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#090D14" />
            <stop offset="100%" stopColor="#121824" />
          </linearGradient>
          <linearGradient id="rightWallGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#111722" />
            <stop offset="100%" stopColor="#090C12" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F131A" />
            <stop offset="100%" stopColor="#07090D" />
          </linearGradient>
          <linearGradient id="woodTopGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B2B20" />
            <stop offset="100%" stopColor="#261B14" />
          </linearGradient>
          <linearGradient id="woodFrontGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#241913" />
            <stop offset="100%" stopColor="#17100C" />
          </linearGradient>
          <linearGradient id="steelDoorGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#263041" />
            <stop offset="50%" stopColor="#1B2230" />
            <stop offset="100%" stopColor="#121721" />
          </linearGradient>
          <radialGradient id="lampGlow" cx="50%" cy="20%" r="72%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.46" />
            <stop offset="38%" stopColor="#F59E0B" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lampBulb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="1" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="crtGlow" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#0EA5E9" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="moonShaft" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.14" />
            <stop offset="70%" stopColor="#64748B" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#64748B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="badgeLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <clipPath id="windowClip">
            <rect x="242" y="68" width="144" height="84" rx="2" />
          </clipPath>
          <clipPath id="crtScreenClip">
            <rect x="641" y="295" width="122" height="88" rx="6" />
          </clipPath>
          <filter id="softBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="glowAmber" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowCyan" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Room Architecture */}
        <rect x="0" y="0" width="1100" height="660" fill="#070A0F" />
        {/* Back wall */}
        <rect x="115" y="34" width="845" height="472" fill="url(#wallGrad)" />
        {/* Subtle concrete panel seams on back wall */}
        <g stroke="rgba(226,232,240,0.035)" strokeWidth="1">
          <line x1="255" y1="34" x2="255" y2="506" />
          <line x1="455" y1="34" x2="455" y2="506" />
          <line x1="655" y1="34" x2="655" y2="506" />
          <line x1="835" y1="34" x2="835" y2="506" />
          <line x1="115" y1="215" x2="960" y2="215" />
          <line x1="115" y1="395" x2="960" y2="395" />
        </g>

        {/* Left perspective wall */}
        <polygon points="0,0 115,34 115,506 0,610" fill="url(#leftWallGrad)" />
        {/* Right perspective wall */}
        <polygon points="960,34 1100,0 1100,610 960,506" fill="url(#rightWallGrad)" />
        {/* Ceiling */}
        <polygon points="0,0 1100,0 960,34 115,34" fill="#080B10" />
        {/* Baseboard molding */}
        <rect x="115" y="492" width="845" height="14" fill="#0A0E15" />
        <line x1="115" y1="492" x2="960" y2="492" stroke="rgba(226,232,240,0.07)" strokeWidth="1" />

        {/* Floor perspective */}
        <polygon points="0,610 115,506 960,506 1100,610 1100,660 0,660" fill="url(#floorGrad)" />
        {/* Subtle floor plank lines */}
        <g stroke="rgba(226,232,240,0.032)" strokeWidth="1">
          <line x1="115" y1="506" x2="0" y2="610" />
          <line x1="280" y1="506" x2="180" y2="660" />
          <line x1="460" y1="506" x2="430" y2="660" />
          <line x1="620" y1="506" x2="665" y2="660" />
          <line x1="790" y1="506" x2="910" y2="660" />
          <line x1="960" y1="506" x2="1100" y2="610" />
          <line x1="45" y1="560" x2="1055" y2="560" />
          <line x1="0" y1="612" x2="1100" y2="612" />
        </g>

        {/* Overhead Conduit Pipes */}
        <g fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round">
          <path d="M115 56 H818 V220" />
          <path d="M818 145 H960" strokeWidth="3.5" />
          <path d="M778 242 H800" stroke="#334155" strokeWidth="3" />
          <path d="M726 378 C765 378, 780 355, 795 318" stroke={powered ? '#38BDF8' : '#334155'} strokeOpacity={powered ? 0.5 : 0.7} strokeWidth="2.5" />
        </g>

        {/* High Barred Observation Window (Rain-streaked atmospheric detail) */}
        <g>
          <rect x="234" y="60" width="160" height="100" rx="3" fill="#0A0F17" stroke="#222C3C" strokeWidth="2" />
          <rect x="242" y="68" width="144" height="84" rx="2" fill="url(#windowSky)" />
          <g clipPath="url(#windowClip)">
            {RAIN_DROPS.map((d, idx) => (
              <line
                key={idx}
                className="rain-drop"
                x1={d.x}
                y1={d.y}
                x2={d.x - 10}
                y2={d.y + 34}
                stroke="rgba(186,230,253,0.32)"
                strokeWidth="1.2"
                style={{
                  animation: `rain-streak ${d.dur} linear ${d.delay} infinite`,
                }}
              />
            ))}
            {/* Distant skyline silhouettes */}
            <rect x="242" y="126" width="26" height="28" fill="#0B111E" />
            <rect x="274" y="114" width="32" height="40" fill="#0C1322" />
            <rect x="315" y="122" width="24" height="32" fill="#0B111E" />
            <rect x="348" y="110" width="40" height="44" fill="#0C1322" />
          </g>
          {/* Steel vertical bars */}
          <g stroke="#0F151F" strokeWidth="4">
            <line x1="278" y1="68" x2="278" y2="152" />
            <line x1="314" y1="68" x2="314" y2="152" />
            <line x1="350" y1="68" x2="350" y2="152" />
            <line x1="242" y1="110" x2="386" y2="110" strokeWidth="2.5" />
          </g>
          {/* Soft diagonal moonlight shaft */}
          <polygon points="242,152 386,152 545,506 205,506" fill="url(#moonShaft)" className="pointer-events-none" />
        </g>

        {/* Warm Room Rug beneath desk */}
        <polygon points="250,552 805,552 848,622 208,622" fill="#131924" stroke="rgba(245,158,11,0.08)" strokeWidth="1" />
        <polygon points="274,562 781,562 818,612 238,612" fill="none" stroke="rgba(226,232,240,0.04)" strokeWidth="1" />

        {/* ========================= */}
        {/* HOTSPOT 1: BOOKSHELF      */}
        {/* ========================= */}
        <g
          className="room-hotspot"
          role="button"
          tabIndex={0}
          aria-label={HOTSPOTS.bookshelf.ariaLabel}
          onClick={() => onInspect('bookshelf')}
          onKeyDown={(e) => handleKey(e, () => onInspect('bookshelf'))}
        >
          {/* Outer frame */}
          <rect x="64" y="138" width="150" height="392" rx="2" fill="#1A1310" stroke="#2D221B" strokeWidth="2" />
          {/* Inner dark back */}
          <rect x="74" y="148" width="130" height="366" fill="#0E0B09" />
          {/* Shelves */}
          <rect x="74" y="230" width="130" height="8" fill="#2A1E17" />
          <rect x="74" y="314" width="130" height="8" fill="#2A1E17" />
          <rect x="74" y="398" width="130" height="8" fill="#2A1E17" />
          <rect x="74" y="482" width="130" height="8" fill="#2A1E17" />

          {/* Shelf 1 books */}
          <g>
            <rect x="82" y="172" width="16" height="58" fill="#263142" rx="1" />
            <rect x="100" y="164" width="14" height="66" fill="#302420" rx="1" />
            <rect x="116" y="178" width="18" height="52" fill="#1E2B34" rx="1" />
            <rect x="137" y="168" width="15" height="62" fill="#28232E" rx="1" />
            <rect x="157" y="176" width="14" height="54" fill="#3A2D21" rx="1" transform="rotate(-12 164 230)" />
          </g>

          {/* Shelf 2 books — Interactive amber-trimmed hollowed ledger */}
          <g>
            <rect x="82" y="252" width="18" height="62" fill="#1E293B" rx="1" />
            <rect x="102" y="246" width="22" height="68" fill="#3B231A" stroke={hasFuse ? '#574337' : '#F59E0B'} strokeWidth={hasFuse ? 0.6 : 1.2} rx="1" />
            <line x1="106" y1="258" x2="120" y2="258" stroke="#F59E0B" strokeOpacity={hasFuse ? 0.25 : 0.85} strokeWidth="2" />
            <line x1="106" y1="265" x2="120" y2="265" stroke="#F59E0B" strokeOpacity={hasFuse ? 0.18 : 0.6} strokeWidth="1.2" />
            <rect x="127" y="258" width="17" height="56" fill="#1B2A32" rx="1" />
            <rect x="147" y="248" width="20" height="66" fill="#25262E" rx="1" />
            <rect x="170" y="262" width="14" height="52" fill="#2B211A" rx="1" />
          </g>

          {/* Shelf 3: archive box & stacked journals */}
          <g>
            <rect x="84" y="346" width="58" height="52" fill="#1C222D" stroke="#2D3748" strokeWidth="1" rx="1" />
            <rect x="103" y="356" width="20" height="8" fill="#0E131B" stroke="#475569" strokeWidth="0.8" />
            <rect x="150" y="384" width="44" height="14" fill="#2A201B" rx="1" />
            <rect x="154" y="370" width="38" height="14" fill="#1E2832" rx="1" />
          </g>

          {/* Shelf 4: thick binders */}
          <g>
            <rect x="82" y="422" width="24" height="60" fill="#1F252F" rx="1" />
            <rect x="109" y="426" width="22" height="56" fill="#2C241E" rx="1" />
            <rect x="134" y="420" width="26" height="62" fill="#1A2229" rx="1" />
            <rect x="166" y="432" width="22" height="50" fill="#2A1E1B" rx="1" />
          </g>

          {/* Subtle gleam if fuse not found */}
          {!hasFuse && (
            <circle cx="113" cy="260" r="3" fill="#F59E0B" className="animate-hotspot-glow" filter="url(#glowAmber)" />
          )}

          <rect
            className={`hotspot-outline ${glowClass('bookshelf')}`}
            x="61"
            y="135"
            width="156"
            height="398"
            rx="4"
            fill="rgba(245,158,11,0.04)"
            stroke="#F59E0B"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <g className="hotspot-label">
            <rect x="82" y="102" width="114" height="24" rx="4" fill="#141923" stroke="rgba(245,158,11,0.45)" strokeWidth="1" />
            <text x="139" y="118" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontFamily="Manrope, sans-serif" fontWeight="600">
              Bookshelf
            </text>
          </g>
        </g>

        {/* ========================= */}
        {/* HOTSPOT 2: WALL CLOCK     */}
        {/* ========================= */}
        <g
          className="room-hotspot"
          role="button"
          tabIndex={0}
          aria-label={HOTSPOTS.clock.ariaLabel}
          onClick={() => onInspect('clock')}
          onKeyDown={(e) => handleKey(e, () => onInspect('clock'))}
        >
          {/* Drop shadow */}
          <circle cx="445" cy="142" r="46" fill="rgba(0,0,0,0.45)" />
          {/* Brass bezel */}
          <circle cx="442" cy="138" r="44" fill="#2A2218" stroke="#9A7234" strokeWidth="4" />
          <circle cx="442" cy="138" r="38" fill="#151921" stroke="#3D3122" strokeWidth="1.5" />
          {/* Tick marks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 - 90) * (Math.PI / 180);
            const x1 = 442 + Math.cos(angle) * 29;
            const y1 = 138 + Math.sin(angle) * 29;
            const x2 = 442 + Math.cos(angle) * 34;
            const y2 = 138 + Math.sin(angle) * 34;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 3 === 0 ? '#E2E8F0' : '#64748B'}
                strokeWidth={i % 3 === 0 ? 2 : 1}
              />
            );
          })}
          {/* Jammed hands at 04:17 */}
          {/* Hour hand (~128.5 deg clockwise from 12) */}
          <line x1="442" y1="138" x2="458" y2="151" stroke="#E2E8F0" strokeWidth="3.2" strokeLinecap="round" />
          {/* Minute hand (17/60 * 360 = 102 deg clockwise from 12) */}
          <line x1="442" y1="138" x2="468" y2="144" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="442" cy="138" r="3" fill="#F59E0B" />
          {/* Cracked glass lines */}
          <g stroke="rgba(226,232,240,0.22)" strokeWidth="0.9">
            <line x1="418" y1="114" x2="438" y2="132" />
            <line x1="438" y1="132" x2="448" y2="122" />
            <line x1="438" y1="132" x2="424" y2="149" />
          </g>

          {!hasClock && (
            <circle cx="476" cy="108" r="3" fill="#F59E0B" className="animate-hotspot-glow" filter="url(#glowAmber)" />
          )}

          <circle
            className={`hotspot-outline ${glowClass('clock')}`}
            cx="442"
            cy="138"
            r="51"
            fill="rgba(245,158,11,0.04)"
            stroke="#F59E0B"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <g className="hotspot-label">
            <rect x="386" y="59" width="112" height="24" rx="4" fill="#141923" stroke="rgba(245,158,11,0.45)" strokeWidth="1" />
            <text x="442" y="75" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontFamily="Manrope, sans-serif" fontWeight="600">
              Wall Clock
            </text>
          </g>
        </g>

        {/* ========================= */}
        {/* HOTSPOT 3: PINBOARD       */}
        {/* ========================= */}
        <g
          className="room-hotspot"
          role="button"
          tabIndex={0}
          aria-label={HOTSPOTS.pinboard.ariaLabel}
          onClick={() => onInspect('pinboard')}
          onKeyDown={(e) => handleKey(e, () => onInspect('pinboard'))}
        >
          {/* Wooden corkboard frame */}
          <rect x="524" y="96" width="206" height="148" rx="3" fill="#1F1713" stroke="#362820" strokeWidth="3" />
          <rect x="533" y="105" width="188" height="130" fill="#1E1814" />

          {/* Pinned blueprint sheet */}
          <rect x="546" y="116" width="96" height="106" fill="#162233" stroke="#2D4A6A" strokeWidth="1" transform="rotate(-2 594 169)" />
          <g stroke="rgba(56,189,248,0.28)" strokeWidth="0.8" transform="rotate(-2 594 169)">
            <rect x="556" y="128" width="76" height="58" fill="none" />
            <line x1="556" y1="157" x2="632" y2="157" />
            <line x1="594" y1="128" x2="594" y2="186" />
            <line x1="558" y1="202" x2="622" y2="202" />
            <line x1="558" y1="210" x2="604" y2="210" />
          </g>
          {/* Brass pin on blueprint */}
          <circle cx="593" cy="119" r="3" fill="#F59E0B" />

          {/* Torn Polaroid */}
          <g transform="rotate(6 672 162)">
            <rect x="642" y="124" width="62" height="72" fill="#CBD5E1" rx="1" />
            <rect x="647" y="129" width="52" height="46" fill="#111827" />
            {/* Two faint silhouettes */}
            <circle cx="664" cy="147" r="6" fill="#334155" />
            <path d="M654 175 C654 160, 674 160, 674 175" fill="#334155" />
            <circle cx="684" cy="149" r="5.5" fill="#475569" />
            <path d="M675 175 C675 162, 693 162, 693 175" fill="#475569" />
            {/* Scratch mark over second face */}
            <line x1="677" y1="142" x2="691" y2="156" stroke="#DC2626" strokeWidth="1.6" />
            <line x1="690" y1="142" x2="678" y2="156" stroke="#DC2626" strokeWidth="1.6" />
            {/* Torn corner */}
            <polygon points="688,196 704,179 704,196" fill="#1E1814" />
          </g>
          {/* Connecting red thread */}
          <path d="M593 119 Q635 135 671 124" fill="none" stroke="#B91C1C" strokeWidth="1.2" opacity="0.85" />
          <circle cx="671" cy="124" r="2.8" fill="#EF4444" />

          {!hasPhoto && (
            <circle cx="716" cy="108" r="3" fill="#F59E0B" className="animate-hotspot-glow" filter="url(#glowAmber)" />
          )}

          <rect
            className={`hotspot-outline ${glowClass('pinboard')}`}
            x="520"
            y="92"
            width="214"
            height="156"
            rx="4"
            fill="rgba(245,158,11,0.04)"
            stroke="#F59E0B"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <g className="hotspot-label">
            <rect x="556" y="64" width="142" height="24" rx="4" fill="#141923" stroke="rgba(245,158,11,0.45)" strokeWidth="1" />
            <text x="627" y="80" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontFamily="Manrope, sans-serif" fontWeight="600">
              Photo &amp; Blueprint
            </text>
          </g>
        </g>

        {/* ========================= */}
        {/* HOTSPOT 4: JUNCTION BOX   */}
        {/* ========================= */}
        <g
          className="room-hotspot"
          role="button"
          tabIndex={0}
          aria-label={HOTSPOTS.fusebox.ariaLabel}
          onClick={() => onInspect('fusebox')}
          onKeyDown={(e) => handleKey(e, () => onInspect('fusebox'))}
        >
          <rect x="784" y="218" width="66" height="98" rx="3" fill="#1B222D" stroke="#334155" strokeWidth="2" />
          <rect x="792" y="226" width="50" height="82" rx="1.5" fill="#121720" stroke="#242E3F" strokeWidth="1" />
          {/* Fuse window */}
          <rect x="803" y="242" width="28" height="36" rx="2" fill="#090C12" stroke="#334155" strokeWidth="1" />
          {powered ? (
            <>
              <rect x="812" y="246" width="10" height="28" rx="2" fill="#F59E0B" fillOpacity="0.3" stroke="#F59E0B" strokeWidth="1" />
              <line x1="817" y1="250" x2="817" y2="270" stroke="#FEF3C7" strokeWidth="1.6" filter="url(#glowAmber)" />
            </>
          ) : (
            <path d="M810 250 L824 270 M824 250 L810 270" stroke="#475569" strokeWidth="1.2" />
          )}
          {/* Status light */}
          <circle
            cx="817"
            cy="294"
            r="3.8"
            fill={powered ? '#38BDF8' : '#F59E0B'}
            filter={powered ? 'url(#glowCyan)' : 'url(#glowAmber)'}
            className={powered ? '' : 'animate-hotspot-glow'}
          />

          <rect
            className={`hotspot-outline ${glowClass('fusebox') || (isSelectedFuse && !powered ? 'opacity-100 animate-hotspot-glow' : '')}`}
            x="778"
            y="212"
            width="78"
            height="110"
            rx="4"
            fill={isSelectedFuse && !powered ? 'rgba(245,158,11,0.12)' : 'rgba(245,158,11,0.04)'}
            stroke="#F59E0B"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <g className="hotspot-label">
            <rect x="760" y="180" width="114" height="24" rx="4" fill="#141923" stroke="rgba(245,158,11,0.45)" strokeWidth="1" />
            <text x="817" y="196" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontFamily="Manrope, sans-serif" fontWeight="600">
              {powered ? 'Junction Box' : 'Install Fuse'}
            </text>
          </g>
        </g>

        {/* ========================= */}
        {/* MAIN DESK & ATMOSPHERE    */}
        {/* ========================= */}
        {/* Desk legs */}
        <rect x="292" y="420" width="22" height="145" fill="#120C09" />
        <rect x="760" y="420" width="22" height="145" fill="#120C09" />
        {/* Under-desk shadow */}
        <polygon points="278,566 798,566 778,548 298,548" fill="rgba(0,0,0,0.55)" />

        {/* Wooden Chair silhouette slightly left of center */}
        <g opacity="0.88">
          <rect x="405" y="468" width="96" height="12" rx="3" fill="#1C1511" />
          <rect x="415" y="480" width="10" height="86" fill="#130E0B" />
          <rect x="481" y="480" width="10" height="86" fill="#130E0B" />
          <path d="M412 468 L406 508 L416 508" fill="none" stroke="#130E0B" strokeWidth="6" />
        </g>

        {/* Desk back modesty panel */}
        <rect x="314" y="420" width="446" height="106" fill="#110B09" />

        {/* Desk Tabletop */}
        <polygon points="272,374 800,374 812,398 260,398" fill="url(#woodTopGrad)" stroke="#4A3628" strokeWidth="1" />
        {/* Desk Front Fascia */}
        <rect x="260" y="398" width="552" height="32" fill="url(#woodFrontGrad)" stroke="#33251B" strokeWidth="1" />

        {/* Scattered Papers & Ink Blotter on Desk */}
        <g>
          <polygon points="365,382 478,382 486,396 355,396" fill="#131922" opacity="0.85" />
          <polygon points="494,380 546,380 554,394 502,394" fill="#CBD5E1" opacity="0.72" />
          <polygon points="526,384 574,381 580,393 532,395" fill="#94A3B8" opacity="0.58" />
          {/* Coffee mug ring */}
          <rect x="592" y="362" width="16" height="19" rx="2" fill="#273244" stroke="#3E4C63" strokeWidth="1" />
          <path d="M608 366 C615 366, 615 377, 608 377" fill="none" stroke="#3E4C63" strokeWidth="1.5" />
        </g>

        {/* Flickering Amber Desk Lamp */}
        <g>
          {/* Ambient light cone cast down over desk */}
          <polygon
            points="324,296 378,296 575,525 180,525"
            fill="url(#lampGlow)"
            className="animate-lamp pointer-events-none"
          />
          {/* Lamp Base */}
          <ellipse cx="326" cy="382" rx="24" ry="6" fill="#2B2118" stroke="#6B5030" strokeWidth="1" />
          {/* Hinged Arm */}
          <path d="M324 378 L302 328 L348 292" fill="none" stroke="#8F6A35" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Green/Amber Banker Shade */}
          <path d="M326 286 L372 286 L384 304 L318 304 Z" fill="#261C12" stroke="#C58B2B" strokeWidth="1.5" />
          {/* Warm Bulb Glow */}
          <ellipse cx="350" cy="304" rx="22" ry="7" fill="url(#lampBulb)" className="animate-lamp" />
        </g>

        {/* Drifting Dust Motes in light shafts */}
        <g className="pointer-events-none">
          {DUST_MOTES.map((m, i) => (
            <circle
              key={i}
              className="dust-mote"
              cx={m.x}
              cy={m.y}
              r={m.r}
              fill={i < 6 ? '#FDE68A' : '#CBD5E1'}
              style={{
                animation: `${m.slow ? 'dust-drift-slow' : 'dust-drift'} ${m.duration} ease-in-out ${m.delay} infinite`,
              }}
            />
          ))}
        </g>

        {/* ========================= */}
        {/* HOTSPOT 5: DESK DRAWER    */}
        {/* ========================= */}
        <g
          className="room-hotspot"
          role="button"
          tabIndex={0}
          aria-label={HOTSPOTS.desk_drawer.ariaLabel}
          onClick={() => onInspect('desk_drawer')}
          onKeyDown={(e) => handleKey(e, () => onInspect('desk_drawer'))}
        >
          {/* Left drawer stack cabinet */}
          <rect x="274" y="430" width="144" height="122" fill="#1B130E" stroke="#2F2119" strokeWidth="1.5" />
          {/* Center locked main drawer */}
          <rect
            x="426"
            y={drawerOpen ? 446 : 434}
            width="192"
            height="64"
            rx="2"
            fill="#231913"
            stroke={drawerOpen ? '#38BDF8' : '#4A3626'}
            strokeWidth={drawerOpen ? 1.5 : 1.5}
          />
          {/* Brass Combination Lock Plate */}
          <rect x="488" y={drawerOpen ? 462 : 450} width="68" height="28" rx="3" fill="#120E0B" stroke="#A67C37" strokeWidth="1.5" />
          {drawerOpen ? (
            <text x="522" y="480" textAnchor="middle" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              OPEN
            </text>
          ) : (
            <g fill="#F59E0B" opacity="0.88">
              <rect x="495" y="456" width="11" height="16" rx="1" fill="#1F1812" stroke="#9A7234" strokeWidth="0.8" />
              <rect x="509" y="456" width="11" height="16" rx="1" fill="#1F1812" stroke="#9A7234" strokeWidth="0.8" />
              <rect x="523" y="456" width="11" height="16" rx="1" fill="#1F1812" stroke="#9A7234" strokeWidth="0.8" />
              <rect x="537" y="456" width="11" height="16" rx="1" fill="#1F1812" stroke="#9A7234" strokeWidth="0.8" />
            </g>
          )}
          {/* Side drawer handles */}
          <rect x="330" y="456" width="32" height="5" rx="2" fill="#8C6834" />
          <rect x="330" y="510" width="32" height="5" rx="2" fill="#8C6834" />
          <line x1="274" y1="488" x2="418" y2="488" stroke="#110B08" strokeWidth="2" />

          {/* Right drawer stack */}
          <rect x="626" y="430" width="150" height="122" fill="#1B130E" stroke="#2F2119" strokeWidth="1.5" />
          <rect x="684" y="456" width="34" height="5" rx="2" fill="#8C6834" />
          <rect x="684" y="510" width="34" height="5" rx="2" fill="#8C6834" />
          <line x1="626" y1="488" x2="776" y2="488" stroke="#110B08" strokeWidth="2" />

          <rect
            className={`hotspot-outline ${glowClass('desk_drawer')}`}
            x="421"
            y="428"
            width="202"
            height="86"
            rx="4"
            fill="rgba(245,158,11,0.05)"
            stroke="#F59E0B"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <g className="hotspot-label">
            <rect x="454" y="520" width="136" height="24" rx="4" fill="#141923" stroke="rgba(245,158,11,0.45)" strokeWidth="1" />
            <text x="522" y="536" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontFamily="Manrope, sans-serif" fontWeight="600">
              {drawerOpen ? 'Open Drawer' : 'Locked Drawer'}
            </text>
          </g>
        </g>

        {/* ========================= */}
        {/* HOTSPOT 6: CRT TERMINAL   */}
        {/* ========================= */}
        <g
          className="room-hotspot"
          role="button"
          tabIndex={0}
          aria-label={HOTSPOTS.terminal.ariaLabel}
          onClick={() => onInspect('terminal')}
          onKeyDown={(e) => handleKey(e, () => onInspect('terminal'))}
        >
          {/* Ambient Cyan CRT glow halo when powered */}
          {powered && (
            <ellipse cx="702" cy="340" rx="135" ry="95" fill="url(#crtGlow)" className="pointer-events-none animate-crt" />
          )}
          {/* Monitor chassis */}
          <rect x="626" y="280" width="152" height="118" rx="10" fill="#1D232E" stroke="#364152" strokeWidth="2" />
          {/* Screen bezel */}
          <rect x="636" y="290" width="132" height="98" rx="7" fill="#0B0F16" />
          {/* Screen content */}
          <g clipPath="url(#crtScreenClip)">
            {powered ? (
              <g className="animate-crt">
                <rect x="641" y="295" width="122" height="88" fill="#081C2C" />
                {/* Subtle phosphor lines */}
                <g stroke="rgba(56,189,248,0.16)" strokeWidth="1">
                  <line x1="641" y1="308" x2="763" y2="308" />
                  <line x1="641" y1="322" x2="763" y2="322" />
                  <line x1="641" y1="336" x2="763" y2="336" />
                  <line x1="641" y1="350" x2="763" y2="350" />
                  <line x1="641" y1="364" x2="763" y2="364" />
                </g>
                <text x="652" y="317" fill="#38BDF8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  ARCHIVIST-09
                </text>
                <line x1="652" y1="324" x2="740" y2="324" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" />
                <text x="652" y="339" fill="#BAE6FD" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  {aiReady ? 'OVERRIDE READY' : `TRUST ${state.aiTrustLevel}%`}
                </text>
                <rect x="652" y="349" width="76" height="5" rx="1" fill="#0C2D45" />
                <rect
                  x="652"
                  y="349"
                  width={Math.max(4, Math.round((state.aiTrustLevel / 100) * 76))}
                  height="5"
                  rx="1"
                  fill="#38BDF8"
                />
                <rect x="652" y="365" width="7" height="10" fill="#38BDF8" className="animate-hotspot-glow" />
              </g>
            ) : (
              <g>
                <rect x="641" y="295" width="122" height="88" fill="#090C11" />
                {/* Diagonal faint glass glare */}
                <polygon points="641,295 705,295 660,383 641,383" fill="rgba(226,232,240,0.035)" />
                <text x="702" y="343" textAnchor="middle" fill="#475569" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  NO SIGNAL
                </text>
              </g>
            )}
          </g>
          {/* Power LED on monitor bezel */}
          <circle
            cx="758"
            cy="393"
            r="2.6"
            fill={powered ? '#38BDF8' : '#F59E0B'}
            filter={powered ? 'url(#glowCyan)' : 'url(#glowAmber)'}
          />
          {/* Monitor stand & keyboard */}
          <polygon points="668,398 736,398 746,410 658,410" fill="#171D26" stroke="#2D3748" strokeWidth="1" />
          <polygon points="632,412 752,412 764,424 620,424" fill="#1B222D" stroke="#2D3748" strokeWidth="1" />

          <rect
            className={`hotspot-outline ${glowClass('terminal')}`}
            x="620"
            y="274"
            width="164"
            height="136"
            rx="8"
            fill="rgba(56,189,248,0.04)"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <g className="hotspot-label">
            <rect x="642" y="244" width="120" height="24" rx="4" fill="#141923" stroke="rgba(56,189,248,0.45)" strokeWidth="1" />
            <text x="702" y="260" textAnchor="middle" fill="#BAE6FD" fontSize="11.5" fontFamily="Manrope, sans-serif" fontWeight="600">
              {powered ? 'CRT Terminal' : 'Dead Terminal'}
            </text>
          </g>
        </g>

        {/* ========================= */}
        {/* HOTSPOT 7: EXIT DOOR      */}
        {/* ========================= */}
        <g
          className="room-hotspot"
          role="button"
          tabIndex={0}
          aria-label={HOTSPOTS.exit_door.ariaLabel}
          onClick={() => onInspect('exit_door')}
          onKeyDown={(e) => handleKey(e, () => onInspect('exit_door'))}
        >
          {/* Heavy Steel Door Frame */}
          <rect x="872" y="138" width="144" height="398" rx="3" fill="#0E131B" stroke="#2D3748" strokeWidth="3" />
          {/* Door slab */}
          <rect x="881" y="148" width="126" height="380" rx="2" fill="url(#steelDoorGrad)" stroke="#334155" strokeWidth="1.5" />
          {/* Steel rivets & reinforcement panel */}
          <rect x="896" y="168" width="96" height="122" rx="2" fill="none" stroke="rgba(226,232,240,0.09)" strokeWidth="1.5" />
          <rect x="896" y="346" width="96" height="154" rx="2" fill="none" stroke="rgba(226,232,240,0.08)" strokeWidth="1.5" />
          {/* Narrow armored viewport */}
          <rect x="916" y="196" width="56" height="58" rx="2" fill="#0A0F18" stroke="#334155" strokeWidth="2" />
          <line x1="924" y1="204" x2="942" y2="246" stroke="rgba(226,232,240,0.08)" strokeWidth="3" />

          {/* Heavy Wheel Latch */}
          <circle cx="912" cy="332" r="14" fill="none" stroke="#64748B" strokeWidth="4" />
          <line x1="912" y1="318" x2="912" y2="346" stroke="#475569" strokeWidth="2.5" />
          <line x1="898" y1="332" x2="926" y2="332" stroke="#475569" strokeWidth="2.5" />
          <circle cx="912" cy="332" r="4" fill="#94A3B8" />

          {/* Electronic Keypad + Badge Slot */}
          <rect x="954" y="294" width="38" height="58" rx="3" fill="#0D121B" stroke="#475569" strokeWidth="1.2" />
          {/* Keypad mini LEDs */}
          <rect x="962" y="302" width="22" height="10" rx="1" fill={state.doorUnlocked || aiReady ? '#0C3246' : '#1E1A14'} />
          <g fill="#475569">
            <rect x="962" y="318" width="5" height="5" rx="0.5" />
            <rect x="970" y="318" width="5" height="5" rx="0.5" />
            <rect x="978" y="318" width="5" height="5" rx="0.5" />
            <rect x="962" y="326" width="5" height="5" rx="0.5" />
            <rect x="970" y="326" width="5" height="5" rx="0.5" />
            <rect x="978" y="326" width="5" height="5" rx="0.5" />
            <rect x="962" y="334" width="21" height="4" rx="0.5" fill={state.doorBadgeSwiped ? '#38BDF8' : '#F59E0B'} opacity="0.85" />
          </g>

          {/* Overhead Door Beacon */}
          <rect x="920" y="114" width="48" height="14" rx="3" fill="#111722" stroke="#334155" strokeWidth="1" />
          <circle
            cx="944"
            cy="121"
            r="4.2"
            fill={aiReady || state.doorUnlocked ? '#38BDF8' : '#B45309'}
            filter={aiReady || state.doorUnlocked ? 'url(#glowCyan)' : 'url(#glowAmber)'}
          />
          {aiReady && (
            <polygon points="918,128 970,128 996,240 892,240" fill="url(#badgeLight)" className="pointer-events-none" />
          )}

          <rect
            className={`hotspot-outline ${glowClass('exit_door') || (isSelectedBadge ? 'opacity-100 animate-hotspot-glow' : '')}`}
            x="868"
            y="134"
            width="152"
            height="406"
            rx="5"
            fill={aiReady || isSelectedBadge ? 'rgba(56,189,248,0.06)' : 'rgba(245,158,11,0.04)'}
            stroke={aiReady || isSelectedBadge ? '#38BDF8' : '#F59E0B'}
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <g className="hotspot-label">
            <rect x="880" y="78" width="128" height="24" rx="4" fill="#141923" stroke="rgba(56,189,248,0.45)" strokeWidth="1" />
            <text x="944" y="94" textAnchor="middle" fill="#BAE6FD" fontSize="11.5" fontFamily="Manrope, sans-serif" fontWeight="600">
              Exit Door
            </text>
          </g>
        </g>

        {/* Room Sector Stencil subtle on back wall */}
        <text
          x="160"
          y="88"
          fill="rgba(226,232,240,0.12)"
          fontSize="12"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.16em"
        >
          WARD IV · 04
        </text>
      </svg>

      {/* Selected item subtle floating action reminder */}
      {state.selectedItemId && (
        <div className="pointer-events-none absolute bottom-4 left-4 rounded-md bg-[#141923]/92 px-3 py-1.5 text-xs text-[#FDE68A] backdrop-blur-sm border border-[#F59E0B]/30">
          Active item selected — click a matching hotspot in the room to use it.
        </div>
      )}
    </div>
  );
}
