import type { Card, MatchType, ScoreState, Joker, MatchResult } from '@/types/game.types';

/**
 * Calculate base chips for a match
 */
export function calculateBaseChips(card: Card): number {
  const difficulty = card.wordData.difficulty;
  const baseChips = 10 * difficulty;
  return baseChips;
}

/**
 * Calculate multiplier bonuses
 */
export function calculateMultiplier(
  matchType: MatchType,
  difficulty: number,
  streak: number,
  jokers: Joker[]
): number {
  let mult = 1;

  // Streak bonus: +1 mult per consecutive correct match
  mult += streak;

  // Rare word bonus: +2 mult for difficulty 8-10
  if (difficulty >= 8) {
    mult += 2;
  }

  // Joker effects
  jokers.forEach((joker) => {
    const effect = joker.effect;

    switch (effect.type) {
      case 'mult_flat':
        mult += effect.value;
        break;

      case 'mult_per_match':
        // Check if condition matches current match type
        if (effect.condition === matchType) {
          mult += effect.value;
        }
        break;

      case 'chips_per_difficulty':
        // This doesn't affect mult, handled in chips calculation
        break;

      default:
        // Other joker types handled elsewhere
        break;
    }

    // Apply modifier bonuses
    if (joker.modifier === 'holographic') {
      mult += 10;
    } else if (joker.modifier === 'polychrome') {
      mult *= 1.5;
    }
  });

  return Math.floor(mult);
}

/**
 * Calculate chip bonuses from jokers
 */
export function calculateChipBonuses(
  matchType: MatchType,
  difficulty: number,
  jokers: Joker[]
): number {
  let bonus = 0;

  jokers.forEach((joker) => {
    const effect = joker.effect;

    switch (effect.type) {
      case 'chips_flat':
        bonus += effect.value;
        break;

      case 'chips_per_difficulty':
        bonus += effect.value * difficulty;
        break;

      case 'mult_per_match':
        // Check condition for chip bonus on specific match types
        if (effect.condition === matchType) {
          bonus += effect.value;
        }
        break;
    }

    // Foil modifier
    if (joker.modifier === 'foil') {
      bonus += 50;
    }
  });

  return bonus;
}

/**
 * Process a match attempt
 */
export function processMatch(
  card1: Card,
  _card2: Card,
  matchType: MatchType,
  currentScore: ScoreState,
  jokers: Joker[]
): MatchResult {
  // Calculate base chips
  const baseChips = calculateBaseChips(card1);
  const chipBonus = calculateChipBonuses(matchType, card1.wordData.difficulty, jokers);
  const totalChips = baseChips + chipBonus;

  // Calculate multiplier
  const mult = calculateMultiplier(
    matchType,
    card1.wordData.difficulty,
    currentScore.streak,
    jokers
  );

  // Final score for this match
  const matchScore = totalChips * mult;

  const result: MatchResult = {
    success: true,
    matchType,
    chipsEarned: totalChips,
    multEarned: mult,
    totalScore: matchScore,
    message: `+${totalChips} × ${mult} = ${matchScore}`,
  };

  return result;
}

/**
 * Check for special combo bonuses
 */
export function checkComboBonus(matches: MatchResult[]): number {
  if (matches.length < 5) {
    return 0;
  }

  // Check for "Flush" - 5 matches of same type
  const matchTypes = matches.map((m) => m.matchType);
  const uniqueTypes = new Set(matchTypes);
  if (uniqueTypes.size === 1) {
    return 3; // +3 mult for flush
  }

  // Check for "Straight" - 5 matches with sequential difficulty
  // This would need more complex logic with cards
  // For MVP, skip this

  return 0;
}

/**
 * Calculate target score for a blind
 */
export function calculateTargetScore(ante: number, blindType: 'small' | 'big' | 'boss'): number {
  const baseScores = {
    small: 50,
    big: 100,
    boss: 150,
  };

  const base = baseScores[blindType];
  const multiplier = Math.pow(2, ante - 1); // 1x, 2x, 4x, 8x, 16x

  return Math.floor(base * multiplier);
}

/**
 * Calculate money reward for completing a blind
 */
export function calculateBlindReward(blindType: 'small' | 'big' | 'boss'): number {
  const rewards = {
    small: 5,
    big: 8,
    boss: 12,
  };

  return rewards[blindType];
}

/**
 * Update score state after a match
 */
export function updateScoreState(
  currentState: ScoreState,
  matchResult: MatchResult
): ScoreState {
  return {
    chips: currentState.chips + matchResult.chipsEarned,
    mult: matchResult.multEarned,
    finalScore: currentState.finalScore + matchResult.totalScore,
    streak: matchResult.success ? currentState.streak + 1 : 0,
    matchesThisRound: currentState.matchesThisRound + 1,
  };
}

/**
 * Reset score state for new blind
 */
export function resetScoreState(): ScoreState {
  return {
    chips: 0,
    mult: 1,
    finalScore: 0,
    streak: 0,
    matchesThisRound: 0,
  };
}

/**
 * Check if target score has been reached
 */
export function hasReachedTarget(currentScore: number, targetScore: number): boolean {
  return currentScore >= targetScore;
}
