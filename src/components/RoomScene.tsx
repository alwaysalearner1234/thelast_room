import type { KeyboardEvent } from 'react';
import { HOTSPOTS, isAiUnlocked, isDrawerUnlocked, isTerminalPowered } from '../game/puzzles';
import type { GameState, HotspotId } from '../game/types';

interface RoomSceneProps {
  state: GameState;
  highlightedHotspot: HotspotId | null;
  onInspect: (hotspot: HotspotId) => void;
}

const DUST_MOTES = [
  { x: 262, y: 248, r: 1.4, delay: '0s', duration: '10s', slow: false },
  { x: 318, y: 298, r: 1.1, delay: '2.1s', duration: '12s', slow: true },
  { x: 372, y: 274, r: 1.5, delay: '3.6s', duration: '9.5s', slow: false },
  { x: 428, y: 326, r: 1.2, delay: '0.8s', duration: '13s', slow: true },
  { x: 468, y: 368, r: 1.4, delay: '4.4s', duration: '10.5s', slow: false },
  { x: 382, y: 404, r: 1.0, delay: '2.8s', duration: '14s', slow: true },
  { x: 505, y: 315, r: 1.2, delay: '5.8s', duration: '11s', slow: false },
  { x: 278, y: 178, r: 1.1, delay: '1.3s', duration: '11.5s', slow: true },
];

const RAIN_DROPS = [
  { x: 254, y: 78, delay: '0s', dur: '1.6s' },
  { x: 278, y: 92, delay: '0.5s', dur: '1.4s' },
  { x: 304, y: 74, delay: '1.0s', dur: '1.7s' },
  { x: 328, y: 88, delay: '0.3s', dur: '1.5s' },
  { x: 350, y: 72, delay: '0.8s', dur: '1.8s' },
  { x: 368, y: 96, delay: '1.2s', dur: '1.45s' },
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
    <div className="relative h-full w-full overflow-hidden bg-[#040605] select-none">
      {/* Localized deep green-black institutional vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 78% 72% at 44% 50%, rgba(120, 168, 126, 0.04) 0%, rgba(9, 14, 11, 0.36) 54%, rgba(3, 5, 4, 0.96) 100%)',
        }}
      />

      <svg
        viewBox="0 0 1100 660"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        role="img"
        aria-label="Abandoned observation facility Room 04 surveillance feed containing an archive bookshelf, aged wall clock, investigation pinboard, industrial junction box, scarred desk with combination lock, bulky CRT computer terminal, and heavy steel exit bulkhead"
      >
        <defs>
          {/* Institutional Concrete & Grime Gradients */}
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B110D" />
            <stop offset="58%" stopColor="#121A14" />
            <stop offset="100%" stopColor="#080C09" />
          </linearGradient>
          <linearGradient id="leftWallGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#060907" />
            <stop offset="100%" stopColor="#101712" />
          </linearGradient>
          <linearGradient id="rightWallGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0E1510" />
            <stop offset="100%" stopColor="#050806" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E130F" />
            <stop offset="100%" stopColor="#040605" />
          </linearGradient>
          <linearGradient id="waterStain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050806" stopOpacity="0.82" />
            <stop offset="60%" stopColor="#070C08" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#070C08" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="woodTopGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#32271D" />
            <stop offset="100%" stopColor="#1F1811" />
          </linearGradient>
          <linearGradient id="woodFrontGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1711" />
            <stop offset="100%" stopColor="#120E0A" />
          </linearGradient>
          <linearGradient id="steelDoorGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#232A24" />
            <stop offset="48%" stopColor="#171D18" />
            <stop offset="100%" stopColor="#0E120F" />
          </linearGradient>
          <linearGradient id="crtShellGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#273128" />
            <stop offset="100%" stopColor="#151C16" />
          </linearGradient>
          <radialGradient id="lampGlow" cx="50%" cy="18%" r="74%">
            <stop offset="0%" stopColor="#D9A85B" stopOpacity="0.38" />
            <stop offset="42%" stopColor="#C89B54" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#C89B54" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lampBulb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EFE0BE" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#C89B54" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#C89B54" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="crtGlowAmber" cx="50%" cy="50%" r="68%">
            <stop offset="0%" stopColor="#C89B54" stopOpacity="0.28" />
            <stop offset="45%" stopColor="#78A87E" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#78A87E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="moonShaft" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#7D968A" stopOpacity="0.13" />
            <stop offset="68%" stopColor="#5D746A" stopOpacity="0.035" />
            <stop offset="100%" stopColor="#5D746A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1C2822" />
            <stop offset="100%" stopColor="#0B110E" />
          </linearGradient>
          <linearGradient id="doorSignalCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={aiReady ? '#78A87E' : '#B23E35'} stopOpacity="0.26" />
            <stop offset="100%" stopColor={aiReady ? '#78A87E' : '#B23E35'} stopOpacity="0" />
          </linearGradient>
          <pattern id="hazardPat" width="12" height="12" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
            <rect width="6" height="12" fill="#7E6128" />
            <rect x="6" width="6" height="12" fill="#10130F" />
          </pattern>
          <pattern id="concreteSpeckle" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="14" r="0.8" fill="rgba(212,207,192,0.03)" />
            <circle cx="31" cy="7" r="1.1" fill="rgba(0,0,0,0.22)" />
            <circle cx="19" cy="36" r="0.9" fill="rgba(212,207,192,0.025)" />
            <circle cx="42" cy="29" r="1.0" fill="rgba(0,0,0,0.18)" />
          </pattern>
          <clipPath id="windowClip">
            <rect x="242" y="68" width="144" height="84" />
          </clipPath>
          <clipPath id="crtScreenClip">
            <rect x="639" y="295" width="126" height="88" rx="4" />
          </clipPath>
          <filter id="glowAmber" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowGreen" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowRed" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Room Shell */}
        <rect x="0" y="0" width="1100" height="660" fill="#040605" />
        {/* Back wall concrete */}
        <rect x="115" y="34" width="845" height="472" fill="url(#wallGrad)" />
        <rect x="115" y="34" width="845" height="472" fill="url(#concreteSpeckle)" />

        {/* Aged concrete seams & dado rail */}
        <g stroke="rgba(212,207,192,0.045)" strokeWidth="1">
          <line x1="255" y1="34" x2="255" y2="506" />
          <line x1="455" y1="34" x2="455" y2="506" />
          <line x1="655" y1="34" x2="655" y2="506" />
          <line x1="835" y1="34" x2="835" y2="506" />
          <line x1="115" y1="215" x2="960" y2="215" />
          <line x1="115" y1="348" x2="960" y2="348" stroke="rgba(212,207,192,0.07)" strokeWidth="2" />
        </g>

        {/* Water damage stains dripping from ceiling seam */}
        <rect x="148" y="34" width="54" height="120" fill="url(#waterStain)" />
        <rect x="492" y="34" width="38" height="92" fill="url(#waterStain)" />
        <rect x="748" y="34" width="66" height="148" fill="url(#waterStain)" />
        {/* Hairline plaster cracks */}
        <g stroke="rgba(0,0,0,0.52)" strokeWidth="1.2" fill="none">
          <path d="M218 42 L224 72 L219 96 L228 122" />
          <path d="M510 218 L516 244 L511 268" />
          <path d="M842 108 L835 138 L844 166" />
        </g>

        {/* Side walls & ceiling */}
        <polygon points="0,0 115,34 115,506 0,610" fill="url(#leftWallGrad)" />
        <polygon points="960,34 1100,0 1100,610 960,506" fill="url(#rightWallGrad)" />
        <polygon points="0,0 1100,0 960,34 115,34" fill="#050806" />

        {/* Ceiling Acoustic Tile Seam Lines */}
        <g stroke="rgba(212,207,192,0.04)" strokeWidth="1">
          <line x1="255" y1="34" x2="180" y2="0" />
          <line x1="540" y1="34" x2="540" y2="0" />
          <line x1="835" y1="34" x2="915" y2="0" />
        </g>

        {/* Industrial Wall Ventilation Grate (environmental storytelling) */}
        <g>
          <rect x="760" y="68" width="90" height="44" fill="#0A0F0B" stroke="#283129" strokeWidth="2" />
          {Array.from({ length: 6 }).map((_, idx) => (
            <line key={idx} x1="766" y1={76 + idx * 6} x2="844" y2={76 + idx * 6} stroke="#1B221D" strokeWidth="2.5" />
          ))}
          <circle cx="765" cy="73" r="1.4" fill="#3B453C" />
          <circle cx="845" cy="73" r="1.4" fill="#3B453C" />
          <circle cx="765" cy="107" r="1.4" fill="#3B453C" />
          <circle cx="845" cy="107" r="1.4" fill="#3B453C" />
        </g>

        {/* Scuffed Concrete Baseboard */}
        <rect x="115" y="490" width="845" height="16" fill="#070B08" />
        <line x1="115" y1="490" x2="960" y2="490" stroke="rgba(212,207,192,0.09)" strokeWidth="1.2" />

        {/* Grimy Institutional Tile Floor */}
        <polygon points="0,610 115,506 960,506 1100,610 1100,660 0,660" fill="url(#floorGrad)" />
        <g stroke="rgba(212,207,192,0.036)" strokeWidth="1">
          <line x1="115" y1="506" x2="0" y2="610" />
          <line x1="280" y1="506" x2="180" y2="660" />
          <line x1="460" y1="506" x2="430" y2="660" />
          <line x1="620" y1="506" x2="665" y2="660" />
          <line x1="790" y1="506" x2="910" y2="660" />
          <line x1="960" y1="506" x2="1100" y2="610" />
          <line x1="45" y1="556" x2="1055" y2="556" />
          <line x1="0" y1="608" x2="1100" y2="608" />
        </g>

        {/* Industrial Conduit Pipes & Exposed Wiring */}
        <g fill="none" stroke="#1E2620" strokeWidth="5.5" strokeLinecap="square">
          <path d="M115 56 H818 V218" />
          <path d="M818 148 H960" strokeWidth="3.5" />
          <path d="M115 478 H255" strokeWidth="2.5" stroke="#1B221C" />
        </g>
        <path
          d="M726 376 C762 376, 780 350, 794 316"
          fill="none"
          stroke={powered ? '#C89B54' : '#2E362F'}
          strokeOpacity={powered ? 0.65 : 0.8}
          strokeWidth="2.5"
        />

        {/* Mounted Security Camera (upper-left corner diegetic detail) */}
        <g>
          <rect x="115" y="42" width="10" height="24" fill="#1C231D" />
          <path d="M125 50 L158 58 L154 74 L125 64 Z" fill="#232B24" stroke="#364037" strokeWidth="1" />
          <circle cx="155" cy="65" r="2.2" fill="#B23E35" className="animate-rec" filter="url(#glowRed)" />
        </g>

        {/* High Barred Observation Window (rain-streaked cold green-grey slit) */}
        <g>
          <rect x="234" y="60" width="160" height="100" fill="#070B08" stroke="#28312A" strokeWidth="3" />
          <rect x="242" y="68" width="144" height="84" fill="url(#windowSky)" />
          <g clipPath="url(#windowClip)">
            {RAIN_DROPS.map((d, idx) => (
              <line
                key={idx}
                className="rain-drop"
                x1={d.x}
                y1={d.y}
                x2={d.x - 10}
                y2={d.y + 34}
                stroke="rgba(180,204,186,0.28)"
                strokeWidth="1.2"
                style={{ animation: `rain-streak ${d.dur} linear ${d.delay} infinite` }}
              />
            ))}
            {/* Distant abandoned facility blocks */}
            <rect x="242" y="124" width="28" height="30" fill="#090E0B" />
            <rect x="276" y="110" width="32" height="44" fill="#0A100C" />
            <rect x="316" y="120" width="26" height="34" fill="#090E0B" />
            <rect x="348" y="106" width="40" height="48" fill="#0A100C" />
          </g>
          {/* Heavy welded steel bars */}
          <g stroke="#0C110D" strokeWidth="4.5">
            <line x1="278" y1="68" x2="278" y2="152" />
            <line x1="314" y1="68" x2="314" y2="152" />
            <line x1="350" y1="68" x2="350" y2="152" />
            <line x1="242" y1="110" x2="386" y2="110" strokeWidth="2.5" />
          </g>
          <polygon points="242,152 386,152 548,506 202,506" fill="url(#moonShaft)" className="pointer-events-none" />
        </g>

        {/* Worn Industrial Floor Mat */}
        <polygon points="248,552 806,552 850,624 206,624" fill="#101511" stroke="rgba(212,207,192,0.08)" strokeWidth="1" />
        <polygon points="268,560 786,560 824,614 232,614" fill="none" stroke="rgba(120,168,126,0.06)" strokeWidth="1" />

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
          {/* Rusted olive-steel archival shelving unit */}
          <rect x="64" y="138" width="150" height="392" fill="#141914" stroke="#2D352D" strokeWidth="2.5" />
          <rect x="74" y="148" width="130" height="366" fill="#090D0A" />
          {/* Steel shelf lips */}
          <rect x="74" y="230" width="130" height="7" fill="#232A23" />
          <rect x="74" y="314" width="130" height="7" fill="#232A23" />
          <rect x="74" y="398" width="130" height="7" fill="#232A23" />
          <rect x="74" y="482" width="130" height="7" fill="#232A23" />
          {/* Archive stencil plate */}
          <rect x="100" y="128" width="78" height="14" fill="#182019" stroke="#374237" strokeWidth="1" />
          <text x="139" y="138.5" textAnchor="middle" fill="#9DA699" fontSize="8" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.1em">
            ARC 01-B
          </text>

          {/* Shelf 1: aged research binders */}
          <g>
            <rect x="82" y="172" width="16" height="58" fill="#222922" />
            <rect x="100" y="164" width="14" height="66" fill="#2D271F" />
            <rect x="116" y="178" width="18" height="52" fill="#1F2825" />
            <rect x="137" y="168" width="15" height="62" fill="#2A261E" />
            <rect x="157" y="176" width="14" height="54" fill="#32281E" transform="rotate(-11 164 230)" />
          </g>

          {/* Shelf 2: hollowed ledger containing 10A glass fuse */}
          <g>
            <rect x="82" y="252" width="18" height="62" fill="#1E251F" />
            <rect x="102" y="246" width="22" height="68" fill="#2B2118" stroke={hasFuse ? '#483D32' : '#C89B54'} strokeWidth={hasFuse ? 0.8 : 1.4} />
            <line x1="106" y1="258" x2="120" y2="258" stroke="#C89B54" strokeOpacity={hasFuse ? 0.25 : 0.9} strokeWidth="2" />
            <line x1="106" y1="265" x2="120" y2="265" stroke="#C89B54" strokeOpacity={hasFuse ? 0.18 : 0.65} strokeWidth="1.2" />
            <rect x="127" y="258" width="17" height="56" fill="#1C2522" />
            <rect x="147" y="248" width="20" height="66" fill="#232824" />
            <rect x="170" y="262" width="14" height="52" fill="#2B251D" />
          </g>

          {/* Shelf 3: yellowed archive boxes */}
          <g>
            <rect x="84" y="346" width="58" height="52" fill="#252922" stroke="#394036" strokeWidth="1" />
            <rect x="98" y="358" width="30" height="12" fill="#9D9681" />
            <rect x="150" y="384" width="44" height="14" fill="#2D271E" />
            <rect x="154" y="370" width="38" height="14" fill="#1E2722" />
          </g>

          {/* Shelf 4: heavy institutional dossiers */}
          <g>
            <rect x="82" y="422" width="24" height="60" fill="#1E241E" />
            <rect x="109" y="426" width="22" height="56" fill="#2B241C" />
            <rect x="134" y="420" width="26" height="62" fill="#1C2520" />
            <rect x="166" y="432" width="22" height="50" fill="#29211B" />
          </g>

          {!hasFuse && (
            <circle cx="113" cy="260" r="2.8" fill="#C89B54" className="animate-hotspot-glow" filter="url(#glowAmber)" />
          )}

          <rect
            className={`hotspot-outline ${glowClass('bookshelf')}`}
            x="60"
            y="124"
            width="158"
            height="410"
            fill="rgba(200,155,84,0.045)"
            stroke="#C89B54"
            strokeWidth="1.5"
            strokeDasharray="8 4"
          />
          <g className="hotspot-label">
            <rect x="74" y="96" width="130" height="22" fill="#060906" stroke="#C89B54" strokeWidth="1" />
            <text x="139" y="111" textAnchor="middle" fill="#E2B874" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.06em">
              [OBJ-01] SHELF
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
          <circle cx="445" cy="142" r="46" fill="rgba(0,0,0,0.58)" />
          {/* Rusted institutional steel rim */}
          <circle cx="442" cy="138" r="44" fill="#222520" stroke="#5A5342" strokeWidth="4.5" />
          {/* Aged yellowed enamel clock face */}
          <circle cx="442" cy="138" r="38" fill="#24231C" stroke="#3B362A" strokeWidth="1.5" />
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
                stroke={i % 3 === 0 ? '#C8C2AE' : '#6D6959'}
                strokeWidth={i % 3 === 0 ? 2 : 1}
              />
            );
          })}
          {/* Jammed hands at 04:17 */}
          <line x1="442" y1="138" x2="458" y2="151" stroke="#D4CFC0" strokeWidth="3.2" strokeLinecap="square" />
          <line x1="442" y1="138" x2="468" y2="144" stroke="#C89B54" strokeWidth="2" strokeLinecap="square" />
          <circle cx="442" cy="138" r="3" fill="#B23E35" />
          {/* Shattered glass lines */}
          <g stroke="rgba(212,207,192,0.22)" strokeWidth="0.9">
            <line x1="414" y1="114" x2="438" y2="132" />
            <line x1="438" y1="132" x2="450" y2="119" />
            <line x1="438" y1="132" x2="424" y2="150" />
            <line x1="438" y1="132" x2="462" y2="160" />
          </g>

          {!hasClock && (
            <circle cx="476" cy="108" r="2.8" fill="#C89B54" className="animate-hotspot-glow" filter="url(#glowAmber)" />
          )}

          <circle
            className={`hotspot-outline ${glowClass('clock')}`}
            cx="442"
            cy="138"
            r="52"
            fill="rgba(200,155,84,0.045)"
            stroke="#C89B54"
            strokeWidth="1.5"
            strokeDasharray="8 4"
          />
          <g className="hotspot-label">
            <rect x="377" y="59" width="130" height="22" fill="#060906" stroke="#C89B54" strokeWidth="1" />
            <text x="442" y="74" textAnchor="middle" fill="#E2B874" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.06em">
              [OBJ-02] CLOCK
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
          {/* Scratched steel-rimmed corkboard */}
          <rect x="524" y="96" width="206" height="148" fill="#181C18" stroke="#363E36" strokeWidth="3" />
          <rect x="533" y="105" width="188" height="130" fill="#1B1813" />

          {/* Aged cyan-green facility blueprint */}
          <rect x="546" y="116" width="96" height="106" fill="#111F1B" stroke="#4D736B" strokeWidth="1" transform="rotate(-2 594 169)" />
          <g stroke="rgba(120,168,126,0.34)" strokeWidth="0.8" transform="rotate(-2 594 169)">
            <rect x="556" y="128" width="76" height="58" fill="none" />
            <line x1="556" y1="157" x2="632" y2="157" />
            <line x1="594" y1="128" x2="594" y2="186" />
            <line x1="558" y1="202" x2="622" y2="202" />
            <line x1="558" y1="210" x2="604" y2="210" />
          </g>
          {/* Evidence pin */}
          <circle cx="593" cy="119" r="3" fill="#B23E35" />

          {/* Aged yellowed Polaroid */}
          <g transform="rotate(6 672 162)">
            <rect x="642" y="124" width="62" height="72" fill="#B9B29A" />
            <rect x="647" y="129" width="52" height="46" fill="#0D110E" />
            <circle cx="664" cy="147" r="6" fill="#2A322B" />
            <path d="M654 175 C654 160, 674 160, 674 175" fill="#2A322B" />
            <circle cx="684" cy="149" r="5.5" fill="#3A423A" />
            <path d="M675 175 C675 162, 693 162, 693 175" fill="#3A423A" />
            {/* Crimson grease pencil X */}
            <line x1="677" y1="142" x2="691" y2="156" stroke="#B23E35" strokeWidth="1.8" />
            <line x1="690" y1="142" x2="678" y2="156" stroke="#B23E35" strokeWidth="1.8" />
            <polygon points="688,196 704,179 704,196" fill="#1B1813" />
          </g>
          {/* Masking tape strip */}
          <rect x="638" y="122" width="18" height="6" fill="#9E967D" opacity="0.72" transform="rotate(-38 647 125)" />
          {/* Frayed crimson thread */}
          <path d="M593 119 Q635 136 671 124" fill="none" stroke="#9E3B33" strokeWidth="1.2" opacity="0.9" />
          <circle cx="671" cy="124" r="2.6" fill="#C44A40" />
          {/* Tiny evidence label tag */}
          <rect x="546" y="212" width="38" height="11" fill="#C4BBA3" />
          <text x="565" y="220.5" textAnchor="middle" fill="#1A1914" fontSize="7" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            EV-02
          </text>

          {!hasPhoto && (
            <circle cx="716" cy="108" r="2.8" fill="#C89B54" className="animate-hotspot-glow" filter="url(#glowAmber)" />
          )}

          <rect
            className={`hotspot-outline ${glowClass('pinboard')}`}
            x="520"
            y="92"
            width="214"
            height="156"
            fill="rgba(200,155,84,0.045)"
            stroke="#C89B54"
            strokeWidth="1.5"
            strokeDasharray="8 4"
          />
          <g className="hotspot-label">
            <rect x="548" y="64" width="158" height="22" fill="#060906" stroke="#C89B54" strokeWidth="1" />
            <text x="627" y="79" textAnchor="middle" fill="#E2B874" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.06em">
              [OBJ-03] PINBOARD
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
          {/* Heavy bolted olive-grey steel breaker box */}
          <rect x="784" y="216" width="66" height="102" fill="#18201A" stroke="#364037" strokeWidth="2.5" />
          {/* Hazard stripe header */}
          <rect x="786" y="218" width="62" height="9" fill="url(#hazardPat)" />
          <rect x="792" y="232" width="50" height="78" fill="#0E130F" stroke="#28312A" strokeWidth="1" />
          {/* Fuse viewport */}
          <rect x="803" y="244" width="28" height="36" fill="#060906" stroke="#364037" strokeWidth="1" />
          {powered ? (
            <>
              <rect x="812" y="248" width="10" height="28" fill="#C89B54" fillOpacity="0.28" stroke="#C89B54" strokeWidth="1" />
              <line x1="817" y1="252" x2="817" y2="272" stroke="#EFE0BE" strokeWidth="1.6" filter="url(#glowAmber)" />
            </>
          ) : (
            <path d="M810 252 L824 272 M824 252 L810 272" stroke="#4D544D" strokeWidth="1.3" />
          )}
          {/* Status indicator LED */}
          <circle
            cx="817"
            cy="296"
            r="3.8"
            fill={powered ? '#78A87E' : '#B23E35'}
            filter={powered ? 'url(#glowGreen)' : 'url(#glowRed)'}
            className={powered ? '' : 'animate-rec'}
          />

          <rect
            className={`hotspot-outline ${glowClass('fusebox') || (isSelectedFuse && !powered ? 'opacity-100 animate-hotspot-glow' : '')}`}
            x="778"
            y="210"
            width="78"
            height="114"
            fill={isSelectedFuse && !powered ? 'rgba(200,155,84,0.12)' : 'rgba(200,155,84,0.045)'}
            stroke="#C89B54"
            strokeWidth="1.5"
            strokeDasharray="8 4"
          />
          <g className="hotspot-label">
            <rect x="748" y="180" width="138" height="22" fill="#060906" stroke="#C89B54" strokeWidth="1" />
            <text x="817" y="195" textAnchor="middle" fill="#E2B874" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.06em">
              {powered ? '[OBJ-04] BREAKER' : '[OBJ-04] FUSE'}
            </text>
          </g>
        </g>

        {/* ========================= */}
        {/* MAIN DESK & ATMOSPHERE    */}
        {/* ========================= */}
        <rect x="292" y="420" width="22" height="145" fill="#0E0B08" />
        <rect x="760" y="420" width="22" height="145" fill="#0E0B08" />
        <polygon points="278,566 798,566 778,548 298,548" fill="rgba(0,0,0,0.68)" />

        {/* Empty battered metal chair */}
        <g opacity="0.9">
          <rect x="405" y="468" width="96" height="12" fill="#181A16" stroke="#282B24" strokeWidth="1" />
          <rect x="415" y="480" width="10" height="86" fill="#0D0F0C" />
          <rect x="481" y="480" width="10" height="86" fill="#0D0F0C" />
          <path d="M412 468 L406 508 L416 508" fill="none" stroke="#0D0F0C" strokeWidth="6" />
        </g>

        <rect x="314" y="420" width="446" height="106" fill="#0C0A08" />
        {/* Desk Tabletop */}
        <polygon points="272,374 800,374 812,398 260,398" fill="url(#woodTopGrad)" stroke="#3B3124" strokeWidth="1" />
        <rect x="260" y="398" width="552" height="32" fill="url(#woodFrontGrad)" stroke="#292119" strokeWidth="1" />

        {/* Worn Dossiers, Coffee Mug & Desk Props */}
        <g>
          <polygon points="365,382 478,382 486,396 355,396" fill="#111612" opacity="0.88" />
          <polygon points="494,380 546,380 554,394 502,394" fill="#B5AE98" opacity="0.72" />
          <polygon points="526,384 574,381 580,393 532,395" fill="#8C8674" opacity="0.62" />
          {/* Chipped institutional mug */}
          <rect x="592" y="362" width="16" height="19" fill="#252B25" stroke="#3D463D" strokeWidth="1" />
          <path d="M608 366 C615 366, 615 377, 608 377" fill="none" stroke="#3D463D" strokeWidth="1.5" />
        </g>

        {/* Faded Amber Caged Banker Lamp */}
        <g>
          <polygon points="324,296 378,296 575,525 180,525" fill="url(#lampGlow)" className="animate-lamp pointer-events-none" />
          <ellipse cx="326" cy="382" rx="24" ry="6" fill="#1F1D17" stroke="#5E5238" strokeWidth="1" />
          <path d="M324 378 L302 328 L348 292" fill="none" stroke="#6D5E3F" strokeWidth="4" strokeLinecap="square" strokeLinejoin="miter" />
          <path d="M326 286 L372 286 L384 304 L318 304 Z" fill="#1C241E" stroke="#8C6E3B" strokeWidth="1.5" />
          <ellipse cx="350" cy="304" rx="22" ry="7" fill="url(#lampBulb)" className="animate-lamp" />
        </g>

        {/* Dust Motes */}
        <g className="pointer-events-none">
          {DUST_MOTES.map((m, i) => (
            <circle
              key={i}
              className="dust-mote"
              cx={m.x}
              cy={m.y}
              r={m.r}
              fill={i < 6 ? '#D9C298' : '#A9B8AC'}
              style={{ animation: `${m.slow ? 'dust-drift-slow' : 'dust-drift'} ${m.duration} ease-in-out ${m.delay} infinite` }}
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
          <rect x="274" y="430" width="144" height="122" fill="#16110D" stroke="#29211A" strokeWidth="1.5" />
          {/* Center locked steel-reinforced drawer */}
          <rect
            x="426"
            y={drawerOpen ? 446 : 434}
            width="192"
            height="64"
            fill="#1D1712"
            stroke={drawerOpen ? '#78A87E' : '#453A2B'}
            strokeWidth="1.5"
          />
          {/* Mechanical Tumbler Lock Plate */}
          <rect x="488" y={drawerOpen ? 462 : 450} width="68" height="28" fill="#0B0C0A" stroke="#7A6238" strokeWidth="1.5" />
          {drawerOpen ? (
            <text x="522" y="480" textAnchor="middle" fill="#8CBC91" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" letterSpacing="0.08em">
              OPEN
            </text>
          ) : (
            <g>
              <rect x="495" y="456" width="11" height="16" fill="#1A1712" stroke="#7A6238" strokeWidth="0.9" />
              <rect x="509" y="456" width="11" height="16" fill="#1A1712" stroke="#7A6238" strokeWidth="0.9" />
              <rect x="523" y="456" width="11" height="16" fill="#1A1712" stroke="#7A6238" strokeWidth="0.9" />
              <rect x="537" y="456" width="11" height="16" fill="#1A1712" stroke="#7A6238" strokeWidth="0.9" />
            </g>
          )}
          {/* Side drawer handles */}
          <rect x="330" y="456" width="32" height="5" fill="#6D5A39" />
          <rect x="330" y="510" width="32" height="5" fill="#6D5A39" />
          <line x1="274" y1="488" x2="418" y2="488" stroke="#0C0907" strokeWidth="2" />

          <rect x="626" y="430" width="150" height="122" fill="#16110D" stroke="#29211A" strokeWidth="1.5" />
          <rect x="684" y="456" width="34" height="5" fill="#6D5A39" />
          <rect x="684" y="510" width="34" height="5" fill="#6D5A39" />
          <line x1="626" y1="488" x2="776" y2="488" stroke="#0C0907" strokeWidth="2" />

          <rect
            className={`hotspot-outline ${glowClass('desk_drawer')}`}
            x="421"
            y="428"
            width="202"
            height="86"
            fill="rgba(200,155,84,0.05)"
            stroke="#C89B54"
            strokeWidth="1.5"
            strokeDasharray="8 4"
          />
          <g className="hotspot-label">
            <rect x="448" y="520" width="148" height="22" fill="#060906" stroke="#C89B54" strokeWidth="1" />
            <text x="522" y="535" textAnchor="middle" fill="#E2B874" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.06em">
              {drawerOpen ? '[OBJ-05] DRAWER' : '[OBJ-05] LOCK'}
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
          {/* Localized Phosphor/Amber glow halo when powered */}
          {powered && (
            <ellipse cx="702" cy="340" rx="140" ry="96" fill="url(#crtGlowAmber)" className="pointer-events-none animate-crt" />
          )}
          {/* Bulky institutional green-grey CRT housing */}
          <rect x="622" y="276" width="160" height="122" rx="4" fill="url(#crtShellGrad)" stroke="#3B463C" strokeWidth="2" />
          {/* Side louvered heat vents */}
          <g stroke="#0F1410" strokeWidth="1.5">
            <line x1="628" y1="292" x2="628" y2="308" />
            <line x1="628" y1="316" x2="628" y2="332" />
            <line x1="776" y1="292" x2="776" y2="308" />
            <line x1="776" y1="316" x2="776" y2="332" />
          </g>
          {/* Recessed dark bezel */}
          <rect x="634" y="289" width="136" height="100" rx="4" fill="#070A07" stroke="#1E261F" strokeWidth="1.5" />
          {/* Screen Content — matching the hkIRC24 amber phosphor aesthetic! */}
          <g clipPath="url(#crtScreenClip)">
            {powered ? (
              <g className="animate-crt">
                <rect x="639" y="295" width="126" height="88" fill="#050705" />
                {/* Retro IRC inner border */}
                <rect x="645" y="301" width="114" height="76" fill="none" stroke="#C89B54" strokeOpacity="0.65" strokeWidth="1" />
                <line x1="645" y1="313" x2="759" y2="313" stroke="#C89B54" strokeOpacity="0.55" strokeWidth="1" />
                <text x="650" y="310" fill="#E2B874" fontSize="7.2" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                  ARCHIVIST-09
                </text>
                <text x="651" y="328" fill="#D4AF6A" fontSize="6.8" fontFamily="IBM Plex Mono, monospace">
                  #room04 // LIVE
                </text>
                <text x="651" y="342" fill="#8CBC91" fontSize="6.8" fontFamily="IBM Plex Mono, monospace">
                  {aiReady ? 'OVERRIDE READY' : `TRUST: ${state.aiTrustLevel}%`}
                </text>
                {/* ASCII block meter */}
                <rect x="651" y="351" width="76" height="5" fill="#17140C" stroke="#C89B54" strokeOpacity="0.4" strokeWidth="0.7" />
                <rect
                  x="651"
                  y="351"
                  width={Math.max(4, Math.round((state.aiTrustLevel / 100) * 76))}
                  height="5"
                  fill="#C89B54"
                />
                <rect x="651" y="363" width="6" height="8" fill="#E2B874" className="animate-rec" />
              </g>
            ) : (
              <g>
                <rect x="639" y="295" width="126" height="88" fill="#060807" />
                <polygon points="639,295 704,295 658,383 639,383" fill="rgba(212,207,192,0.032)" />
                <text x="702" y="341" textAnchor="middle" fill="#4B554D" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                  SYNC LOST
                </text>
              </g>
            )}
          </g>
          {/* Power LED */}
          <circle
            cx="758"
            cy="393"
            r="2.4"
            fill={powered ? '#78A87E' : '#B23E35'}
            filter={powered ? 'url(#glowGreen)' : 'url(#glowRed)'}
          />
          <text x="642" y="395" fill="#5D695E" fontSize="5.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.08em">
            PRINT-II
          </text>
          {/* Stand & chunky retro keyboard */}
          <polygon points="668,398 736,398 746,410 658,410" fill="#182019" stroke="#2D372E" strokeWidth="1" />
          <polygon points="630,412 752,412 764,424 618,424" fill="#1D261E" stroke="#343F35" strokeWidth="1" />

          <rect
            className={`hotspot-outline ${glowClass('terminal')}`}
            x="616"
            y="270"
            width="172"
            height="140"
            fill="rgba(200,155,84,0.045)"
            stroke="#C89B54"
            strokeWidth="1.5"
            strokeDasharray="8 4"
          />
          <g className="hotspot-label">
            <rect x="628" y="242" width="148" height="22" fill="#060906" stroke="#C89B54" strokeWidth="1" />
            <text x="702" y="257" textAnchor="middle" fill="#E2B874" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.06em">
              {powered ? '[OBJ-06] TERMINAL' : '[OBJ-06] DEAD CRT'}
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
          {/* Heavy containment steel frame */}
          <rect x="872" y="138" width="144" height="398" fill="#0B0F0C" stroke="#2C352E" strokeWidth="3" />
          <rect x="881" y="148" width="126" height="380" fill="url(#steelDoorGrad)" stroke="#333D35" strokeWidth="1.5" />
          {/* Warning hazard strip across lower bulkhead */}
          <rect x="883" y="494" width="122" height="10" fill="url(#hazardPat)" opacity="0.65" />
          {/* Stamped panels & rivets */}
          <rect x="896" y="168" width="96" height="122" fill="none" stroke="rgba(212,207,192,0.085)" strokeWidth="1.5" />
          <rect x="896" y="346" width="96" height="134" fill="none" stroke="rgba(212,207,192,0.075)" strokeWidth="1.5" />
          {/* Wired observation glass slit */}
          <rect x="916" y="196" width="56" height="58" fill="#070A08" stroke="#364037" strokeWidth="2" />
          <g stroke="rgba(120,168,126,0.12)" strokeWidth="0.7">
            <line x1="924" y1="196" x2="924" y2="254" />
            <line x1="944" y1="196" x2="944" y2="254" />
            <line x1="964" y1="196" x2="964" y2="254" />
            <line x1="916" y1="216" x2="972" y2="216" />
            <line x1="916" y1="236" x2="972" y2="236" />
          </g>
          {/* Heavy spoked pressure wheel */}
          <circle cx="912" cy="332" r="14" fill="none" stroke="#5A635B" strokeWidth="4" />
          <line x1="912" y1="318" x2="912" y2="346" stroke="#3F4740" strokeWidth="2.5" />
          <line x1="898" y1="332" x2="926" y2="332" stroke="#3F4740" strokeWidth="2.5" />
          <circle cx="912" cy="332" r="4" fill="#828B82" />

          {/* Institutional card reader & mechanical keypad */}
          <rect x="954" y="294" width="38" height="58" fill="#0B0E0B" stroke="#465047" strokeWidth="1.4" />
          <rect x="962" y="302" width="22" height="10" fill={state.doorUnlocked || aiReady ? '#142618' : '#241413'} />
          <g fill="#4E574F">
            <rect x="962" y="318" width="5" height="5" />
            <rect x="970" y="318" width="5" height="5" />
            <rect x="978" y="318" width="5" height="5" />
            <rect x="962" y="326" width="5" height="5" />
            <rect x="970" y="326" width="5" height="5" />
            <rect x="978" y="326" width="5" height="5" />
            <rect x="962" y="334" width="21" height="4" fill={state.doorBadgeSwiped ? '#78A87E' : '#C89B54'} opacity="0.85" />
          </g>

          {/* Overhead Caged Warning Beacon */}
          <rect x="920" y="114" width="48" height="14" fill="#0F1410" stroke="#343F35" strokeWidth="1" />
          <circle
            cx="944"
            cy="121"
            r="4.2"
            fill={aiReady || state.doorUnlocked ? '#78A87E' : '#B23E35'}
            filter={aiReady || state.doorUnlocked ? 'url(#glowGreen)' : 'url(#glowRed)'}
          />
          <polygon points="918,128 970,128 996,240 892,240" fill="url(#doorSignalCone)" className="pointer-events-none" />

          <rect
            className={`hotspot-outline ${glowClass('exit_door') || (isSelectedBadge ? 'opacity-100 animate-hotspot-glow' : '')}`}
            x="868"
            y="134"
            width="152"
            height="406"
            fill={aiReady || isSelectedBadge ? 'rgba(120,168,126,0.06)' : 'rgba(200,155,84,0.045)'}
            stroke={aiReady || isSelectedBadge ? '#78A87E' : '#C89B54'}
            strokeWidth="1.5"
            strokeDasharray="8 4"
          />
          <g className="hotspot-label">
            <rect x="876" y="78" width="136" height="22" fill="#060906" stroke="#C89B54" strokeWidth="1" />
            <text x="944" y="93" textAnchor="middle" fill="#E2B874" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="0.06em">
              [OBJ-07] DOOR
            </text>
          </g>
        </g>

        {/* Stenciled Sector Marking (cleanly left of window) */}
        <text
          x="128"
          y="96"
          fill="rgba(212,207,192,0.18)"
          fontSize="10"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="0.14em"
        >
          WARD IV · 04
        </text>
      </svg>

      {/* Diegetic CCTV Surveillance Viewfinder Frame Overlay */}
      <div className="pointer-events-none absolute inset-0 p-3 sm:p-4 flex flex-col justify-between">
        {/* Top corners */}
        <div className="flex items-start justify-between">
          <div className="border-t border-l border-[#D4CFC0]/25 pt-1.5 pl-2 font-mono text-[10px] tracking-[0.14em] text-[#9FA89B]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B23E35] animate-rec" />
              <span>REC · CAM-04</span>
            </span>
          </div>
          <div className="border-t border-r border-[#D4CFC0]/25 pt-1.5 pr-2 font-mono text-[10px] tracking-[0.14em] text-[#7C857B] tabular-nums">
            <span>SIG {powered ? '88%' : 'LOW'} · 04:17:{String(state.elapsedSeconds % 60).padStart(2, '0')}</span>
          </div>
        </div>

        {/* Bottom corners */}
        <div className="flex items-end justify-between">
          <div className="border-b border-l border-[#D4CFC0]/20 pb-1 pl-2 font-mono text-[9.5px] tracking-[0.12em] text-[#697269]">
            {state.selectedItemId
              ? 'ITEM ARMED — SELECT MATCHING OBJECT'
              : 'OBSERVATION WING IV · RESTRICTED ARCHIVE'}
          </div>
          <div className="border-b border-r border-[#D4CFC0]/20 pb-1 pr-2 font-mono text-[9.5px] tracking-[0.12em] text-[#697269]">
            VHS SP · 24FPS
          </div>
        </div>
      </div>

      {/* Subtle scanlines, film grain & slow VHS tracking roll bar */}
      <div className="crt-scanlines absolute inset-0 opacity-28" />
      <div className="analog-grain absolute inset-0" />
      <div
        className="pointer-events-none absolute inset-x-0 h-16 animate-vhs-roll"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(212, 207, 192, 0.08) 45%, rgba(120, 168, 126, 0.06) 55%, transparent 100%)',
        }}
      />
    </div>
  );
}
