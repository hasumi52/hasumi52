// Core game types for VocaBalatro

export type BlindType = 'small' | 'big' | 'boss';
export type GamePhase = 'menu' | 'blind' | 'shop' | 'gameover' | 'victory';
export type MatchType = 'definition' | 'synonym' | 'antonym' | 'word_family' | 'chinese';
export type CardModifier = 'foil' | 'holographic' | 'polychrome' | 'negative';
export type JokerRarity = 'common' | 'uncommon' | 'rare' | 'legendary';
export type Enhancement = 'chips' | 'mult' | 'wild';

// Word card from CSV
export interface WordData {
  word: string;
  definition: string;
  synonym: string;
  antonym: string;
  word_family: string;  // semicolon-separated
  chinese: string;
  difficulty: number;  // 1-10
  category: string;
}

// Playing card in hand/deck
export interface Card {
  id: string;
  wordData: WordData;
  faceType: 'word' | MatchType;  // what's shown on this side
  revealed: boolean;  // true = showing faceType content
  selected: boolean;
  enhancement?: Enhancement;
  modifier?: CardModifier;
}

// Joker effect types
export type JokerEffectType =
  | 'chips_flat'           // +X chips
  | 'mult_flat'            // +X mult
  | 'mult_per_match'       // +X mult per specific match type
  | 'chips_per_difficulty' // +X chips per difficulty point
  | 'money_per_match'      // +$X per match
  | 'extra_attempt'        // +X attempts
  | 'reveal_card'          // Reveal X cards per round
  | 'double_category'      // 2x score for specific category
  | 'combo_bonus'          // Bonus for streak
  | 'special';             // Custom effect

export interface JokerEffect {
  type: JokerEffectType;
  value: number;
  condition?: string;  // e.g., "synonym", "difficulty>=8", "category:academic"
  description: string;
}

export interface Joker {
  id: string;
  name: string;
  description: string;
  rarity: JokerRarity;
  effect: JokerEffect;
  modifier?: CardModifier;
  price: number;
  sellPrice: number;
  icon: string;  // emoji or icon identifier
}

// Boss blind constraint types
export type BossConstraintType =
  | 'disable_match_type'   // Can't use specific match type
  | 'time_limit'           // X seconds to complete
  | 'reduced_attempts'     // Fewer attempts
  | 'category_only'        // Only one category allowed
  | 'high_difficulty_only' // Only difficulty 6+ words
  | 'no_jokers';           // Jokers disabled

export interface BossConstraint {
  type: BossConstraintType;
  value?: string | number;  // depends on type
}

export interface BossBlind {
  id: string;
  name: string;
  description: string;
  constraint: BossConstraint;
  anteRange: [number, number];  // [minAnte, maxAnte]
  icon: string;
}

// Blind configuration
export interface BlindConfig {
  type: BlindType;
  requiredMatches: number;
  attempts: number;
  chipTarget: number;
  boss?: BossBlind;
  canSkip: boolean;
}

// Scoring state
export interface ScoreState {
  chips: number;
  mult: number;
  finalScore: number;
  streak: number;
  matchesThisRound: number;
}

// Main game state
export interface GameState {
  // Run info
  currentAnte: number;
  maxAntes: number;
  currentBlind: BlindType;
  phase: GamePhase;

  // Resources
  money: number;
  score: ScoreState;

  // Current blind
  blindConfig: BlindConfig;
  attemptsRemaining: number;
  matchesCompleted: number;
  timeRemaining?: number;  // for timed boss blinds

  // Cards
  deck: Card[];
  hand: Card[];
  discardPile: Card[];

  // Jokers
  jokers: Joker[];
  maxJokerSlots: number;

  // Deck info
  deckType: string;
  deckName: string;

  // Meta
  runStartTime: number;
  seed?: string;
}

// Shop item types
export type ShopItemType = 'joker' | 'booster' | 'voucher';

export interface ShopItem {
  id: string;
  type: ShopItemType;
  name: string;
  description: string;
  price: number;
  data: Joker | BoosterPack | Voucher;
}

export interface BoosterPack {
  id: string;
  name: string;
  type: 'arcana' | 'spectral' | 'planet';
  count: number;  // cards in pack
  description: string;
}

export interface Voucher {
  id: string;
  name: string;
  description: string;
  tier: 1 | 2;
  prerequisite?: string;  // ID of tier 1 voucher
  effect: string;  // description of permanent effect
  applied: boolean;
}

// Match result
export interface MatchResult {
  success: boolean;
  matchType?: MatchType;
  chipsEarned: number;
  multEarned: number;
  totalScore: number;
  message: string;
}

// CSV import result
export interface CSVImportResult {
  success: boolean;
  data?: WordData[];
  errors?: string[];
  warnings?: string[];
}

// Deck stats for deck selection
export interface DeckStats {
  name: string;
  description: string;
  modifier: string;
  wordCount: number;
  runsCompleted: number;
  avgScore: number;
  isDefault: boolean;
}

// Settings
export interface GameSettings {
  masterVolume: number;
  sfxVolume: number;
  musicVolume: number;
  animationSpeed: number;  // 0.5, 1.0, 1.5, 2.0
  autoSave: boolean;
}

// Save data
export interface SaveData {
  version: string;
  gameState: GameState;
  settings: GameSettings;
  timestamp: number;
}
