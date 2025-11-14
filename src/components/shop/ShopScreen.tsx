import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { getRandomWeightedJoker, getJokerRarityColor } from '@/core/jokers';
import type { Joker } from '@/types/game.types';

function ShopScreen() {
  const { money, jokers, maxJokerSlots, buyJoker, advanceToNextBlind } = useGameStore();

  // Generate shop items
  const [shopJokers] = useState<Joker[]>(() => [
    getRandomWeightedJoker(),
    getRandomWeightedJoker(),
    getRandomWeightedJoker(),
  ]);

  const handleBuyJoker = (joker: Joker) => {
    if (money >= joker.price && jokers.length < maxJokerSlots) {
      buyJoker(joker);
      // Remove from shop
      const index = shopJokers.findIndex((j) => j.id === joker.id);
      if (index !== -1) {
        shopJokers.splice(index, 1);
      }
    }
  };

  const canBuy = (joker: Joker) =>
    money >= joker.price && jokers.length < maxJokerSlots;

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">🛒 Shop</h1>
          <p className="text-gray-300">Buy jokers and upgrades</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-lg px-6 py-3 border border-white/20">
          <span className="text-2xl">💰</span>
          <span className="ml-2 text-2xl font-bold">${money}</span>
        </div>
      </div>

      {/* Joker Slots Info */}
      <div className="bg-blue-500/20 border border-blue-500/50 rounded-lg p-4 mb-8">
        <div className="text-sm text-blue-200">
          Joker Slots: {jokers.length} / {maxJokerSlots}
        </div>
      </div>

      {/* Jokers for Sale */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Jokers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {shopJokers.map((joker) => (
            <div
              key={joker.id}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border-2 hover:scale-105 transition-transform"
              style={{ borderColor: getJokerRarityColor(joker.rarity) }}
            >
              <div className="text-6xl mb-4 text-center">{joker.icon}</div>

              <div className="text-center mb-4">
                <div className="font-bold text-xl mb-1">{joker.name}</div>
                <div
                  className="text-xs uppercase font-semibold mb-2"
                  style={{ color: getJokerRarityColor(joker.rarity) }}
                >
                  {joker.rarity}
                </div>
                <div className="text-sm text-gray-300">{joker.description}</div>
              </div>

              <button
                onClick={() => handleBuyJoker(joker)}
                disabled={!canBuy(joker)}
                className="w-full py-3 px-4 bg-green-500 hover:bg-green-600 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Buy - ${joker.price}
              </button>

              {!canBuy(joker) && money < joker.price && (
                <div className="text-xs text-red-400 text-center mt-2">
                  Not enough money
                </div>
              )}
              {!canBuy(joker) && jokers.length >= maxJokerSlots && (
                <div className="text-xs text-red-400 text-center mt-2">
                  No joker slots available
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex justify-center">
        <button
          onClick={advanceToNextBlind}
          className="px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl font-bold text-xl transition-all transform hover:scale-105"
        >
          Continue to Next Blind →
        </button>
      </div>
    </div>
  );
}

export default ShopScreen;
