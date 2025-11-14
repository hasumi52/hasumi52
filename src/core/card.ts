import type { Card, WordData, MatchType } from '@/types/game.types';

// Helper to generate unique IDs for cards
const generateId = (() => {
  let counter = 0;
  return () => `card-${Date.now()}-${counter++}`;
})();

/**
 * Create a card from word data
 */
export function createCard(wordData: WordData, faceType: 'word' | MatchType = 'word'): Card {
  return {
    id: generateId(),
    wordData,
    faceType,
    revealed: false,
    selected: false,
  };
}

/**
 * Create a complete deck from word data array
 * MVP: Simple deck with 52 cards, each card has word on one side
 */
export function createDeckFromWordData(wordDataArray: WordData[]): Card[] {
  if (wordDataArray.length !== 52) {
    throw new Error(`Deck must have exactly 52 words, got ${wordDataArray.length}`);
  }

  // For MVP, create cards where:
  // - Half show words (front)
  // - Half show various match types (back)
  const deck: Card[] = [];

  wordDataArray.forEach((wordData, index) => {
    // Determine what type of card this is
    // Distribute match types evenly
    const matchTypes: MatchType[] = ['definition', 'synonym', 'antonym'];
    const faceType: 'word' | MatchType =
      index % 4 === 0 ? 'word' : matchTypes[index % 3];

    deck.push(createCard(wordData, faceType));
  });

  return deck;
}

/**
 * Shuffle a deck using Fisher-Yates algorithm
 */
export function shuffleDeck(deck: Card[]): Card[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Draw cards from deck
 */
export function drawCards(deck: Card[], count: number): { drawn: Card[]; remaining: Card[] } {
  if (count > deck.length) {
    console.warn(`Tried to draw ${count} cards but only ${deck.length} available`);
    count = deck.length;
  }

  const drawn = deck.slice(0, count);
  const remaining = deck.slice(count);

  return { drawn, remaining };
}

/**
 * Check if two cards match
 */
export function checkMatch(card1: Card, card2: Card): { matches: boolean; matchType?: MatchType } {
  // Cards must have same word to potentially match
  if (card1.wordData.word !== card2.wordData.word) {
    return { matches: false };
  }

  // If both showing same side, no match
  if (card1.faceType === card2.faceType) {
    return { matches: false };
  }

  // One must be 'word', other must be a match type
  const wordCard = card1.faceType === 'word' ? card1 :
                   card2.faceType === 'word' ? card2 : null;
  const matchCard = card1.faceType !== 'word' ? card1 :
                    card2.faceType !== 'word' ? card2 : null;

  if (!wordCard || !matchCard) {
    return { matches: false };
  }

  const matchType = matchCard.faceType as MatchType;
  const wordData = wordCard.wordData;

  // Check if the match is valid
  let isValid = false;
  switch (matchType) {
    case 'definition':
      isValid = wordData.definition.length > 0;
      break;
    case 'synonym':
      isValid = wordData.synonym.length > 0;
      break;
    case 'antonym':
      isValid = wordData.antonym.length > 0;
      break;
    case 'word_family':
      isValid = wordData.word_family.length > 0;
      break;
    case 'chinese':
      isValid = wordData.chinese.length > 0;
      break;
  }

  return { matches: isValid, matchType: isValid ? matchType : undefined };
}

/**
 * Get display text for a card based on its face type
 */
export function getCardDisplayText(card: Card): string {
  if (!card.revealed) {
    return '???';
  }

  const { wordData, faceType } = card;

  switch (faceType) {
    case 'word':
      return wordData.word;
    case 'definition':
      return wordData.definition;
    case 'synonym':
      return wordData.synonym;
    case 'antonym':
      return wordData.antonym;
    case 'word_family':
      return wordData.word_family.split(';')[0] || '';  // show first word family member
    case 'chinese':
      return wordData.chinese;
    default:
      return '';
  }
}

/**
 * Get icon for card type
 */
export function getCardTypeIcon(faceType: 'word' | MatchType): string {
  switch (faceType) {
    case 'word':
      return '📝';
    case 'definition':
      return '📖';
    case 'synonym':
      return '🔄';
    case 'antonym':
      return '⚡';
    case 'word_family':
      return '🌳';
    case 'chinese':
      return '🇨🇳';
  }
}

/**
 * Toggle card reveal state
 */
export function toggleCardReveal(card: Card): Card {
  return {
    ...card,
    revealed: !card.revealed,
  };
}

/**
 * Toggle card selection
 */
export function toggleCardSelection(card: Card): Card {
  return {
    ...card,
    selected: !card.selected,
  };
}
