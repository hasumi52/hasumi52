import type { Joker, JokerRarity } from '@/types/game.types';

// Helper to generate joker IDs
const generateJokerId = (() => {
  let counter = 0;
  return () => `joker-${Date.now()}-${counter++}`;
})();

/**
 * Calculate joker price based on rarity
 */
export function getJokerBasePrice(rarity: JokerRarity): number {
  switch (rarity) {
    case 'common':
      return 5;
    case 'uncommon':
      return 8;
    case 'rare':
      return 12;
    case 'legendary':
      return 20;
  }
}

/**
 * Calculate sell price (50% of buy price)
 */
export function getJokerSellPrice(buyPrice: number): number {
  return Math.floor(buyPrice / 2);
}

/**
 * MVP Joker definitions (20 types for Phase 1)
 */
export const JOKER_DEFINITIONS: Omit<Joker, 'id'>[] = [
  // COMMON JOKERS (10)
  {
    name: 'Dictionary',
    description: '+10 chips per definition match',
    rarity: 'common',
    effect: {
      type: 'chips_flat',
      value: 10,
      condition: 'definition',
      description: '+10 chips for definition matches',
    },
    price: 5,
    sellPrice: 2,
    icon: '📖',
  },
  {
    name: 'Thesaurus',
    description: '+5 chips per synonym match',
    rarity: 'common',
    effect: {
      type: 'chips_flat',
      value: 5,
      condition: 'synonym',
      description: '+5 chips for synonym matches',
    },
    price: 5,
    sellPrice: 2,
    icon: '📚',
  },
  {
    name: 'Antithesis',
    description: '+2 mult per antonym match',
    rarity: 'common',
    effect: {
      type: 'mult_per_match',
      value: 2,
      condition: 'antonym',
      description: '+2 mult for antonym matches',
    },
    price: 5,
    sellPrice: 2,
    icon: '⚡',
  },
  {
    name: 'Scholar',
    description: '+1 mult per word difficulty point',
    rarity: 'common',
    effect: {
      type: 'chips_per_difficulty',
      value: 1,
      condition: '',
      description: '+1 mult per difficulty',
    },
    price: 5,
    sellPrice: 2,
    icon: '🎓',
  },
  {
    name: 'Beginner',
    description: '+15 chips',
    rarity: 'common',
    effect: {
      type: 'chips_flat',
      value: 15,
      condition: '',
      description: 'Flat chip bonus',
    },
    price: 5,
    sellPrice: 2,
    icon: '💎',
  },
  {
    name: 'Multiplier',
    description: '+2 mult',
    rarity: 'common',
    effect: {
      type: 'mult_flat',
      value: 2,
      condition: '',
      description: 'Flat mult bonus',
    },
    price: 5,
    sellPrice: 2,
    icon: '✖️',
  },
  {
    name: 'Word Merchant',
    description: 'Earn $2 per match',
    rarity: 'common',
    effect: {
      type: 'money_per_match',
      value: 2,
      condition: '',
      description: 'Money for each match',
    },
    price: 5,
    sellPrice: 2,
    icon: '💰',
  },
  {
    name: 'Bonus',
    description: '+20 chips',
    rarity: 'common',
    effect: {
      type: 'chips_flat',
      value: 20,
      condition: '',
      description: 'Flat chip bonus',
    },
    price: 5,
    sellPrice: 2,
    icon: '🌟',
  },
  {
    name: 'Super Mult',
    description: '+3 mult',
    rarity: 'common',
    effect: {
      type: 'mult_flat',
      value: 3,
      condition: '',
      description: 'Flat mult bonus',
    },
    price: 5,
    sellPrice: 2,
    icon: '⭐',
  },
  {
    name: 'Chip Stack',
    description: '+25 chips',
    rarity: 'common',
    effect: {
      type: 'chips_flat',
      value: 25,
      condition: '',
      description: 'Flat chip bonus',
    },
    price: 5,
    sellPrice: 2,
    icon: '💎',
  },

  // UNCOMMON JOKERS (7)
  {
    name: 'Polyglot',
    description: '+3 mult per Chinese match',
    rarity: 'uncommon',
    effect: {
      type: 'mult_per_match',
      value: 3,
      condition: 'chinese',
      description: '+3 mult for Chinese matches',
    },
    price: 8,
    sellPrice: 4,
    icon: '🇨🇳',
  },
  {
    name: 'Etymologist',
    description: 'Word family matches count as double',
    rarity: 'uncommon',
    effect: {
      type: 'mult_per_match',
      value: 4,
      condition: 'word_family',
      description: '+4 mult for word family matches',
    },
    price: 8,
    sellPrice: 4,
    icon: '🌳',
  },
  {
    name: 'Combo King',
    description: '+1 mult per consecutive match',
    rarity: 'uncommon',
    effect: {
      type: 'combo_bonus',
      value: 1,
      condition: '',
      description: 'Streak multiplier',
    },
    price: 8,
    sellPrice: 4,
    icon: '🔗',
  },
  {
    name: 'Difficulty Bonus',
    description: 'Earn $1 per word difficulty point',
    rarity: 'uncommon',
    effect: {
      type: 'money_per_match',
      value: 1,
      condition: 'difficulty',
      description: 'Money scales with difficulty',
    },
    price: 8,
    sellPrice: 4,
    icon: '💸',
  },
  {
    name: 'Mega Mult',
    description: '+5 mult',
    rarity: 'uncommon',
    effect: {
      type: 'mult_flat',
      value: 5,
      condition: '',
      description: 'Large mult bonus',
    },
    price: 8,
    sellPrice: 4,
    icon: '💫',
  },
  {
    name: 'Chip Hoard',
    description: '+40 chips',
    rarity: 'uncommon',
    effect: {
      type: 'chips_flat',
      value: 40,
      condition: '',
      description: 'Large chip bonus',
    },
    price: 8,
    sellPrice: 4,
    icon: '💰',
  },
  {
    name: 'Second Chance',
    description: 'First failed match each round doesn\'t consume attempt',
    rarity: 'uncommon',
    effect: {
      type: 'special',
      value: 1,
      condition: 'retry',
      description: 'Free retry once per round',
    },
    price: 8,
    sellPrice: 4,
    icon: '🔄',
  },

  // RARE JOKERS (3)
  {
    name: 'Category King',
    description: '+10 mult if all matches are same category',
    rarity: 'rare',
    effect: {
      type: 'special',
      value: 10,
      condition: 'category_match',
      description: 'Bonus for category consistency',
    },
    price: 12,
    sellPrice: 6,
    icon: '👑',
  },
  {
    name: 'Hint Master',
    description: 'Reveal 2 cards at start of each round',
    rarity: 'rare',
    effect: {
      type: 'reveal_card',
      value: 2,
      condition: '',
      description: 'Cards revealed automatically',
    },
    price: 12,
    sellPrice: 6,
    icon: '🔮',
  },
  {
    name: 'Mega Bonus',
    description: '+50 chips and +5 mult',
    rarity: 'rare',
    effect: {
      type: 'special',
      value: 50,
      condition: 'chips_and_mult',
      description: 'Dual bonus',
    },
    price: 12,
    sellPrice: 6,
    icon: '🌟',
  },
];

/**
 * Create a joker instance from definition
 */
export function createJoker(definition: Omit<Joker, 'id'>): Joker {
  return {
    ...definition,
    id: generateJokerId(),
  };
}

/**
 * Get random joker by rarity
 */
export function getRandomJoker(rarity?: JokerRarity): Joker {
  let pool = JOKER_DEFINITIONS;

  if (rarity) {
    pool = pool.filter((j) => j.rarity === rarity);
  }

  const definition = pool[Math.floor(Math.random() * pool.length)];
  return createJoker(definition);
}

/**
 * Get random joker with weighted rarity
 * Common: 75%, Uncommon: 20%, Rare: 4%, Legendary: 1%
 */
export function getRandomWeightedJoker(): Joker {
  const roll = Math.random() * 100;

  let rarity: JokerRarity;
  if (roll < 75) {
    rarity = 'common';
  } else if (roll < 95) {
    rarity = 'uncommon';
  } else if (roll < 99) {
    rarity = 'rare';
  } else {
    rarity = 'legendary';
  }

  return getRandomJoker(rarity);
}

/**
 * Get joker rarity color
 */
export function getJokerRarityColor(rarity: JokerRarity): string {
  switch (rarity) {
    case 'common':
      return '#9ca3af'; // gray
    case 'uncommon':
      return '#3b82f6'; // blue
    case 'rare':
      return '#a855f7'; // purple
    case 'legendary':
      return '#f59e0b'; // gold
  }
}

/**
 * Check if player can afford joker
 */
export function canAffordJoker(joker: Joker, money: number): boolean {
  return money >= joker.price;
}

/**
 * Apply joker modifier bonus to price
 */
export function getModifiedJokerPrice(joker: Joker): number {
  let price = joker.price;

  if (joker.modifier === 'foil') {
    price += 2;
  } else if (joker.modifier === 'holographic') {
    price += 4;
  } else if (joker.modifier === 'polychrome') {
    price += 6;
  }

  return price;
}
