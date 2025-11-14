import { create } from 'zustand';
import type { GameState, Card, Joker, MatchResult } from '@/types/game.types';
import { createBlindConfig, getNextBlindType } from '@/core/blinds';
import { checkMatch, drawCards, shuffleDeck, toggleCardSelection } from '@/core/card';
import { processMatch, resetScoreState, updateScoreState, hasReachedTarget, calculateBlindReward } from '@/core/scoring';

interface GameStore extends GameState {
  // Actions
  startNewGame: (deckName: string, cards: Card[]) => void;
  selectCard: (cardId: string) => void;
  attemptMatch: () => MatchResult | null;
  skipBlind: () => void;
  advanceToNextBlind: () => void;
  buyJoker: (joker: Joker) => void;
  sellJoker: (jokerId: string) => void;
  addMoney: (amount: number) => void;
  resetGame: () => void;
}

const INITIAL_STATE: GameState = {
  currentAnte: 1,
  maxAntes: 4,
  currentBlind: 'small',
  phase: 'menu',
  money: 10,
  score: resetScoreState(),
  blindConfig: createBlindConfig(1, 'small'),
  attemptsRemaining: 5,
  matchesCompleted: 0,
  deck: [],
  hand: [],
  discardPile: [],
  jokers: [],
  maxJokerSlots: 5,
  deckType: 'base',
  deckName: 'Default Deck',
  runStartTime: Date.now(),
};

export const useGameStore = create<GameStore>((set, get) => ({
  ...INITIAL_STATE,

  startNewGame: (deckName: string, cards: Card[]) => {
    const shuffled = shuffleDeck(cards);
    const { drawn, remaining } = drawCards(shuffled, 8);

    const blindConfig = createBlindConfig(1, 'small');

    set({
      ...INITIAL_STATE,
      deckName,
      deck: remaining,
      hand: drawn,
      phase: 'blind',
      blindConfig,
      attemptsRemaining: blindConfig.attempts,
      runStartTime: Date.now(),
    });
  },

  selectCard: (cardId: string) => {
    const state = get();
    const selectedCards = state.hand.filter((c) => c.selected);

    // If already 2 cards selected and trying to select a third, do nothing
    if (selectedCards.length >= 2 && !state.hand.find((c) => c.id === cardId)?.selected) {
      return;
    }

    set({
      hand: state.hand.map((card) =>
        card.id === cardId ? toggleCardSelection(card) : card
      ),
    });
  },

  attemptMatch: () => {
    const state = get();
    const selectedCards = state.hand.filter((c) => c.selected);

    if (selectedCards.length !== 2) {
      return null;
    }

    const [card1, card2] = selectedCards;
    const matchCheck = checkMatch(card1, card2);

    if (!matchCheck.matches || !matchCheck.matchType) {
      // Failed match
      const newAttempts = state.attemptsRemaining - 1;

      // Remove selection
      set({
        hand: state.hand.map((c) => ({ ...c, selected: false })),
        attemptsRemaining: newAttempts,
        score: {
          ...state.score,
          streak: 0, // Reset streak on failure
        },
      });

      // Check if out of attempts
      if (newAttempts <= 0) {
        set({ phase: 'gameover' });
      }

      return {
        success: false,
        chipsEarned: 0,
        multEarned: 0,
        totalScore: 0,
        message: 'No match!',
      };
    }

    // Successful match
    const matchResult = processMatch(
      card1,
      card2,
      matchCheck.matchType,
      state.score,
      state.jokers
    );

    const newScore = updateScoreState(state.score, matchResult);
    const newMatchesCompleted = state.matchesCompleted + 1;

    // Remove matched cards from hand
    const newHand = state.hand.filter((c) => c.id !== card1.id && c.id !== card2.id);

    // Draw new cards if deck has cards
    let updatedHand = newHand;
    let updatedDeck = state.deck;
    if (state.deck.length > 0) {
      const { drawn, remaining } = drawCards(state.deck, 2);
      updatedHand = [...newHand, ...drawn];
      updatedDeck = remaining;
    }

    set({
      hand: updatedHand,
      deck: updatedDeck,
      score: newScore,
      matchesCompleted: newMatchesCompleted,
      discardPile: [...state.discardPile, card1, card2],
    });

    // Check if blind is complete
    if (
      newMatchesCompleted >= state.blindConfig.requiredMatches &&
      hasReachedTarget(newScore.finalScore, state.blindConfig.chipTarget)
    ) {
      // Blind complete! Award money and go to shop
      const reward = calculateBlindReward(state.currentBlind);
      set({
        money: state.money + reward,
        phase: 'shop',
      });
    }

    return matchResult;
  },

  skipBlind: () => {
    const state = get();
    if (!state.blindConfig.canSkip) {
      return;
    }

    // Skip to shop (could give a tag reward here)
    set({ phase: 'shop' });
  },

  advanceToNextBlind: () => {
    const state = get();
    const nextBlind = getNextBlindType(state.currentBlind);

    if (nextBlind === null) {
      // Completed ante, advance to next ante
      const nextAnte = state.currentAnte + 1;

      if (nextAnte > state.maxAntes) {
        // Victory!
        set({ phase: 'victory' });
        return;
      }

      // Start next ante
      const blindConfig = createBlindConfig(nextAnte, 'small');

      // Shuffle all cards back into deck
      const allCards = [...state.hand, ...state.deck, ...state.discardPile];
      const shuffled = shuffleDeck(allCards);
      const { drawn, remaining } = drawCards(shuffled, 8);

      set({
        currentAnte: nextAnte,
        currentBlind: 'small',
        blindConfig,
        attemptsRemaining: blindConfig.attempts,
        matchesCompleted: 0,
        score: resetScoreState(),
        hand: drawn,
        deck: remaining,
        discardPile: [],
        phase: 'blind',
      });
    } else {
      // Move to next blind in same ante
      const blindConfig = createBlindConfig(state.currentAnte, nextBlind);

      // Shuffle all cards back
      const allCards = [...state.hand, ...state.deck, ...state.discardPile];
      const shuffled = shuffleDeck(allCards);
      const { drawn, remaining } = drawCards(shuffled, 8);

      set({
        currentBlind: nextBlind,
        blindConfig,
        attemptsRemaining: blindConfig.attempts,
        matchesCompleted: 0,
        score: resetScoreState(),
        hand: drawn,
        deck: remaining,
        discardPile: [],
        phase: 'blind',
      });
    }
  },

  buyJoker: (joker: Joker) => {
    const state = get();

    if (state.money < joker.price) {
      return;
    }

    if (state.jokers.length >= state.maxJokerSlots) {
      return;
    }

    set({
      jokers: [...state.jokers, joker],
      money: state.money - joker.price,
    });
  },

  sellJoker: (jokerId: string) => {
    const state = get();
    const joker = state.jokers.find((j) => j.id === jokerId);

    if (!joker) {
      return;
    }

    set({
      jokers: state.jokers.filter((j) => j.id !== jokerId),
      money: state.money + joker.sellPrice,
    });
  },

  addMoney: (amount: number) => {
    const state = get();
    set({ money: state.money + amount });
  },

  resetGame: () => {
    set({ ...INITIAL_STATE, phase: 'menu' });
  },
}));
