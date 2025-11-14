import type { BlindType, BlindConfig, BossBlind } from '@/types/game.types';
import { calculateTargetScore } from './scoring';

/**
 * Boss Blinds for MVP (5 types for Phase 1)
 */
export const BOSS_BLINDS: BossBlind[] = [
  {
    id: 'monolinguist',
    name: 'The Monolinguist',
    description: 'Chinese translations are disabled',
    constraint: {
      type: 'disable_match_type',
      value: 'chinese',
    },
    anteRange: [1, 2],
    icon: '🚫',
  },
  {
    id: 'literalist',
    name: 'The Literalist',
    description: 'Only definition matches allowed',
    constraint: {
      type: 'disable_match_type',
      value: 'definition_only',
    },
    anteRange: [1, 2],
    icon: '📖',
  },
  {
    id: 'contrarian',
    name: 'The Contrarian',
    description: 'Only antonym matches allowed',
    constraint: {
      type: 'disable_match_type',
      value: 'antonym_only',
    },
    anteRange: [2, 3],
    icon: '⚡',
  },
  {
    id: 'minimalist',
    name: 'The Minimalist',
    description: 'Only 3 attempts available',
    constraint: {
      type: 'reduced_attempts',
      value: 3,
    },
    anteRange: [3, 4],
    icon: '⏱️',
  },
  {
    id: 'speedster',
    name: 'The Speedster',
    description: '60-second time limit',
    constraint: {
      type: 'time_limit',
      value: 60,
    },
    anteRange: [3, 5],
    icon: '⚡',
  },
];

/**
 * Get a random boss blind for the given ante
 */
export function getRandomBossBlind(ante: number): BossBlind {
  const availableBosses = BOSS_BLINDS.filter(
    (boss) => ante >= boss.anteRange[0] && ante <= boss.anteRange[1]
  );

  if (availableBosses.length === 0) {
    // Fallback to any boss
    return BOSS_BLINDS[Math.floor(Math.random() * BOSS_BLINDS.length)];
  }

  return availableBosses[Math.floor(Math.random() * availableBosses.length)];
}

/**
 * Create blind configuration
 */
export function createBlindConfig(
  ante: number,
  blindType: BlindType
): BlindConfig {
  const chipTarget = calculateTargetScore(ante, blindType);

  switch (blindType) {
    case 'small':
      return {
        type: 'small',
        requiredMatches: 3 + ante, // 4, 5, 6, 7 for antes 1-4
        attempts: 5,
        chipTarget,
        canSkip: true,
      };

    case 'big':
      return {
        type: 'big',
        requiredMatches: 5 + ante, // 6, 7, 8, 9 for antes 1-4
        attempts: 5,
        chipTarget,
        canSkip: true,
      };

    case 'boss': {
      const boss = getRandomBossBlind(ante);
      const baseAttempts = 5;
      const attempts =
        boss.constraint.type === 'reduced_attempts'
          ? (boss.constraint.value as number)
          : baseAttempts;

      return {
        type: 'boss',
        requiredMatches: 6 + ante, // 7, 8, 9, 10 for antes 1-4
        attempts,
        chipTarget,
        boss,
        canSkip: false,
      };
    }
  }
}

/**
 * Check if a match type is allowed for current blind
 */
export function isMatchTypeAllowed(
  matchType: string,
  blindConfig: BlindConfig
): boolean {
  if (blindConfig.type !== 'boss' || !blindConfig.boss) {
    return true;
  }

  const constraint = blindConfig.boss.constraint;

  switch (constraint.type) {
    case 'disable_match_type':
      // Check if this specific match type is disabled
      if (constraint.value === matchType) {
        return false;
      }
      // Check for "X_only" constraints
      if (typeof constraint.value === 'string' && constraint.value.endsWith('_only')) {
        const allowedType = constraint.value.replace('_only', '');
        return matchType === allowedType;
      }
      return true;

    default:
      return true;
  }
}

/**
 * Get next blind type in sequence
 */
export function getNextBlindType(currentType: BlindType): BlindType | null {
  switch (currentType) {
    case 'small':
      return 'big';
    case 'big':
      return 'boss';
    case 'boss':
      return null; // Move to next ante
  }
}

/**
 * Check if player has completed all blinds for the ante
 */
export function isAnteComplete(currentBlind: BlindType): boolean {
  return currentBlind === 'boss';
}

/**
 * Get display name for blind type
 */
export function getBlindDisplayName(blindType: BlindType): string {
  switch (blindType) {
    case 'small':
      return 'Small Blind';
    case 'big':
      return 'Big Blind';
    case 'boss':
      return 'Boss Blind';
  }
}

/**
 * Get color theme for blind type
 */
export function getBlindColor(blindType: BlindType): string {
  switch (blindType) {
    case 'small':
      return '#3b82f6'; // blue
    case 'big':
      return '#8b5cf6'; // purple
    case 'boss':
      return '#dc2626'; // red
  }
}
