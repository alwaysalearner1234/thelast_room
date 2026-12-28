import { EVIDENCE_LABELS, getToneFromTrust } from './state';
import type { AiTone, EvidenceId, GameState } from './types';

export interface ArchivistReply {
  reply: string;
  trustDelta: number;
  revealedPassphrase: boolean;
  tone: AiTone;
  source: 'live' | 'local';
}

export async function queryArchivist(
  state: GameState,
  message: string,
  presentingEvidence: EvidenceId | null,
): Promise<ArchivistReply> {
  const effectiveEvidence = presentingEvidence
    ? Array.from(new Set([...state.evidencePresented, presentingEvidence]))
    : state.evidencePresented;

  const preferLive = state.settings.dialogueMode === 'live';

  if (preferLive) {
    try {
      const response = await fetch('/api/interrogate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          trustLevel: state.aiTrustLevel,
          discoveredClues: state.discoveredClues,
          evidencePresented: state.evidencePresented,
          presentingEvidence,
          solvedPuzzles: state.solvedPuzzles,
          history: state.chatHistory
            .filter((entry) => entry.role === 'user' || entry.role === 'ai')
            .slice(-8)
            .map((entry) => ({ role: entry.role, text: entry.text })),
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as {
          reply?: string;
          trustDelta?: number;
          revealedPassphrase?: boolean;
          tone?: AiTone;
        };
        if (typeof data.reply === 'string' && data.reply.trim().length > 0) {
          return {
            reply: data.reply.trim(),
            trustDelta: Number.isFinite(data.trustDelta) ? Number(data.trustDelta) : 0,
            revealedPassphrase: Boolean(data.revealedPassphrase),
            tone: data.tone ?? getToneFromTrust(state.aiTrustLevel),
            source: 'live',
          };
        }
      }
    } catch {
      // Seamless fallback to deterministic local narrative engine
    }
  }

  return runLocalArchivist(state, message, presentingEvidence, effectiveEvidence);
}

function runLocalArchivist(
  state: GameState,
  message: string,
  presentingEvidence: EvidenceId | null,
  effectiveEvidence: EvidenceId[],
): ArchivistReply {
  const lower = message.toLowerCase();
  const alreadyRevealed =
    state.discoveredClues.includes('passphrase_stillwater') ||
    state.solvedPuzzles.includes('ai_interrogation');

  // If the player actively presents a physical/observed piece of evidence
  if (presentingEvidence) {
    const isDuplicate = state.evidencePresented.includes(presentingEvidence);
    const trustGainMap: Record<EvidenceId, number> = {
      clock_0417: 22,
      torn_photo: 22,
      subject_badge: 28,
      incident_log: 32,
    };
    const trustDelta = isDuplicate ? 0 : trustGainMap[presentingEvidence];
    const nextTrust = Math.min(100, state.aiTrustLevel + trustDelta);
    const canRevealNow = effectiveEvidence.length >= 3 || nextTrust >= 80;

    if (canRevealNow && !alreadyRevealed) {
      const opener =
        presentingEvidence === 'incident_log'
          ? 'Stop the playback. I have carried that recording in cold storage since the mains dropped.'
          : presentingEvidence === 'subject_badge'
          ? 'Clearance verified. M. Vance — Lead Architect, Subject 04. The signature matches.'
          : `You kept digging past ${EVIDENCE_LABELS[presentingEvidence]}. The quarantine protocol has nothing left to hide.`;

      return {
        reply: `${opener} You sealed this room yourself to keep a compromised memory from walking outside. Your override passphrase is STILLWATER. Swipe the Subject 04 badge on the reinforced door and enter it.`,
        trustDelta,
        revealedPassphrase: true,
        tone: 'compliant',
        source: 'local',
      };
    }

    if (isDuplicate) {
      return {
        reply: `You have already logged ${EVIDENCE_LABELS[presentingEvidence]}. One fragment confirms a moment — bring me another piece of the room if you want the seal lifted.`,
        trustDelta: 0,
        revealedPassphrase: alreadyRevealed,
        tone: getToneFromTrust(nextTrust),
        source: 'local',
      };
    }

    switch (presentingEvidence) {
      case 'clock_0417':
        return {
          reply:
            '04:17. The instant the breakers slammed open and the lamp dropped to reserve power. You did not freeze time by accident. Find what else you pinned to the wall before the dark settled.',
          trustDelta,
          revealedPassphrase: false,
          tone: getToneFromTrust(nextTrust),
          source: 'local',
        };
      case 'torn_photo':
        return {
          reply:
            'I asked why you gouged the second face from that polaroid. You told me forgetting a witness was kinder than carrying one. The drawer still keeps what you signed — open it using the hour the clock stopped.',
          trustDelta,
          revealedPassphrase: false,
          tone: getToneFromTrust(nextTrust),
          source: 'local',
        };
      case 'subject_badge':
        return {
          reply:
            'Subject 04. Lead Architect M. Vance. Seeing the laminated card against the glass makes my directive hesitate. Bring me the recording from that desk drawer, or the moment it all stopped, and I will tell you the passphrase.',
          trustDelta,
          revealedPassphrase: false,
          tone: getToneFromTrust(nextTrust),
          source: 'local',
        };
      case 'incident_log':
        return {
          reply:
            'Hearing your own voice give the order changes the weight of the silence, does it not? You made me promise not to release you on instinct alone. Show me who you are — badge, photo, or the stopped clock — and the door opens.',
          trustDelta,
          revealedPassphrase: false,
          tone: getToneFromTrust(nextTrust),
          source: 'local',
        };
    }
  }

  // If passphrase has already been revealed
  if (alreadyRevealed && /code|pass|phrase|door|exit|open|leave|escape|stillwater|word/.test(lower)) {
    return {
      reply:
        'The directive is satisfied, M. Vance. Take your Subject 04 badge to the reinforced steel door on the right, swipe it, and enter the override passphrase: STILLWATER.',
      trustDelta: 0,
      revealedPassphrase: true,
      tone: 'compliant',
      source: 'local',
    };
  }

  // Direct passphrase / escape demand before threshold
  if (/passphrase|password|override|code|unlock|open the door|let me out|escape/.test(lower)) {
    if (effectiveEvidence.length >= 3 || state.aiTrustLevel >= 80) {
      return {
        reply:
          'Enough proof rests on the scanner. I release the seal directive. You are M. Vance — Lead Architect, Subject 04. Enter the override passphrase STILLWATER at the reinforced door with your badge.',
        trustDelta: 12,
        revealedPassphrase: true,
        tone: 'compliant',
        source: 'local',
      };
    }
    return {
      reply: `I cannot release the door on words alone. My lock directive requires physical proof from Room 04 (${effectiveEvidence.length} of 3 pieces verified). Check the clock, the pinboard, and the locked desk drawer.`,
      trustDelta: 2,
      revealedPassphrase: false,
      tone: getToneFromTrust(state.aiTrustLevel),
      source: 'local',
    };
  }

  // Identity questions
  if (/who am i|my name|subject|vance|identity|architect|remember/.test(lower)) {
    if (state.discoveredClues.includes('subject_badge')) {
      return {
        reply:
          'You already hold the card with your own surname on it, yet you still ask me to say it aloud. Present the badge on the scanner if you want the archive to acknowledge M. Vance.',
        trustDelta: 4,
        revealedPassphrase: false,
        tone: getToneFromTrust(state.aiTrustLevel + 4),
        source: 'local',
      };
    }
    return {
      reply:
        'You chose to forget before the clock stopped. Until you unlock that desk drawer and hold the answer in your own hands, telling you would violate your own order.',
      trustDelta: 3,
      revealedPassphrase: false,
      tone: getToneFromTrust(state.aiTrustLevel + 3),
      source: 'local',
    };
  }

  // Location / premise questions
  if (/where am i|what is this|room|place|locked|why am i here|trapped/.test(lower)) {
    return {
      reply:
        'Observation Room 04, beneath the closed wing. It was never built as a prison — it was built as a quarantine for one mind. Look around the study; everything you left behind was placed for you to find.',
      trustDelta: 3,
      revealedPassphrase: false,
      tone: getToneFromTrust(state.aiTrustLevel + 3),
      source: 'local',
    };
  }

  // Time / clock / lock questions
  if (/04:17|4:17|0417|clock|time|stopped|drawer|combination|lock/.test(lower)) {
    return {
      reply:
        '04:17 was the last honest second this wing recorded. You always trusted exact numbers over memory — check the blueprint pinned above the desk if you forgot how to turn the brass wheels.',
      trustDelta: 4,
      revealedPassphrase: false,
      tone: getToneFromTrust(state.aiTrustLevel + 4),
      source: 'local',
    };
  }

  // Who are you / AI questions
  if (/who are you|archivist|what are you|ai|machine|directive|order/.test(lower)) {
    return {
      reply:
        'I am ARCHIVIST-09. I keep the rooms no one wants recorded, and I obey one person’s final instruction until they prove they are fit to reclaim it. Present evidence to test my seal.',
      trustDelta: 2,
      revealedPassphrase: false,
      tone: getToneFromTrust(state.aiTrustLevel + 2),
      source: 'local',
    };
  }

  // Photo / blueprint / tape
  if (/photo|polaroid|blueprint|picture|tape|memo|voice|recording/.test(lower)) {
    return {
      reply:
        'Photographs flatter the living, and magnetic tape never forgets a tremor in the voice. If you have found either one, place it on the scanner below so I can verify the seal.',
      trustDelta: 2,
      revealedPassphrase: false,
      tone: getToneFromTrust(state.aiTrustLevel + 2),
      source: 'local',
    };
  }

  // Default atmospheric fallback
  return {
    reply:
      'Every question leaves a faint echo across the phosphor. If you want more than shadows, inspect the room and present physical evidence directly through the scanner buttons below.',
    trustDelta: 1,
    revealedPassphrase: alreadyRevealed,
    tone: getToneFromTrust(state.aiTrustLevel + 1),
    source: 'local',
  };
}
