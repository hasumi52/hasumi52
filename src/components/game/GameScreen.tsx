import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import Card from '@/components/ui/Card';
import { getBlindDisplayName, getBlindColor } from '@/core/blinds';

function GameScreen() {
  const {
    currentAnte,
    currentBlind,
    money,
    score,
    blindConfig,
    attemptsRemaining,
    matchesCompleted,
    hand,
    jokers,
    selectCard,
    attemptMatch,
    skipBlind,
  } = useGameStore();

  const [message, setMessage] = useState<string>('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const handleCardClick = (cardId: string) => {
    selectCard(cardId);
  };

  const handleConfirmMatch = () => {
    const result = attemptMatch();

    if (result) {
      if (result.success) {
        setMessage(result.message);
        setMessageType('success');
      } else {
        setMessage('No match! Try again.');
        setMessageType('error');
      }

      setTimeout(() => setMessage(''), 2000);
    }
  };

  const handleClear = () => {
    hand.forEach((card) => {
      if (card.selected) {
        selectCard(card.id);
      }
    });
  };

  const selectedCards = hand.filter((c) => c.selected);
  const blindColor = getBlindColor(currentBlind);

  return (
    <div className="min-h-screen p-6">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-6 items-center">
          <div className="bg-white/10 backdrop-blur-lg rounded-lg px-4 py-2 border border-white/20">
            <span className="text-sm text-gray-300">Ante</span>
            <span className="ml-2 text-xl font-bold">{currentAnte}/4</span>
          </div>

          <div
            className="px-6 py-2 rounded-lg font-bold text-lg"
            style={{ backgroundColor: blindColor }}
          >
            {getBlindDisplayName(currentBlind)}
            {blindConfig.boss && ` - ${blindConfig.boss.name}`}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-lg px-4 py-2 border border-white/20">
          <span className="text-2xl">💰</span>
          <span className="ml-2 text-xl font-bold">${money}</span>
        </div>
      </div>

      {/* Score Display */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 mb-6 border border-white/20">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-sm text-gray-300 mb-1">Score</div>
            <div className="text-3xl font-bold">
              {score.finalScore} / {blindConfig.chipTarget}
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-300 mb-1">Matches</div>
            <div className="text-3xl font-bold">
              {matchesCompleted} / {blindConfig.requiredMatches}
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-300 mb-1">Attempts</div>
            <div className="text-3xl font-bold text-red-400">
              {attemptsRemaining}
            </div>
          </div>

          <div>
            <div className="text-sm text-gray-300 mb-1">Streak</div>
            <div className="text-3xl font-bold text-yellow-400">
              {score.streak}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-3 bg-black/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-300"
            style={{
              width: `${Math.min(
                (score.finalScore / blindConfig.chipTarget) * 100,
                100
              )}%`,
            }}
          ></div>
        </div>
      </div>

      {/* Boss Constraint Warning */}
      {blindConfig.boss && (
        <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{blindConfig.boss.icon}</span>
            <div>
              <div className="font-bold">{blindConfig.boss.name}</div>
              <div className="text-sm text-gray-300">
                {blindConfig.boss.description}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Message */}
      {message && (
        <div
          className={`mb-6 p-4 rounded-lg text-center font-bold ${
            messageType === 'success'
              ? 'bg-green-500/20 border border-green-500/50 text-green-200'
              : 'bg-red-500/20 border border-red-500/50 text-red-200'
          }`}
        >
          {message}
        </div>
      )}

      {/* Hand */}
      <div className="mb-6">
        <div className="text-sm text-gray-300 mb-3">Your Hand</div>
        <div className="flex flex-wrap gap-4 justify-center">
          {hand.map((card) => (
            <Card
              key={card.id}
              card={card}
              onSelect={() => handleCardClick(card.id)}
            />
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 justify-center mb-6">
        <button
          onClick={handleConfirmMatch}
          disabled={selectedCards.length !== 2}
          className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          ✓ Confirm Match ({selectedCards.length}/2)
        </button>

        <button
          onClick={handleClear}
          className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-all"
        >
          ✗ Clear
        </button>

        {blindConfig.canSkip && (
          <button
            onClick={skipBlind}
            className="px-8 py-3 bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/50 rounded-lg font-semibold transition-all"
          >
            ⏭️ Skip Blind
          </button>
        )}
      </div>

      {/* Jokers */}
      {jokers.length > 0 && (
        <div className="mt-8">
          <div className="text-sm text-gray-300 mb-3">Active Jokers</div>
          <div className="flex flex-wrap gap-4 justify-center">
            {jokers.map((joker) => (
              <div
                key={joker.id}
                className="bg-white/10 backdrop-blur-lg rounded-lg p-4 border-2 w-48"
                style={{
                  borderColor:
                    joker.rarity === 'rare'
                      ? '#a855f7'
                      : joker.rarity === 'uncommon'
                      ? '#3b82f6'
                      : '#9ca3af',
                }}
              >
                <div className="text-3xl mb-2 text-center">{joker.icon}</div>
                <div className="font-bold text-sm text-center">{joker.name}</div>
                <div className="text-xs text-gray-300 text-center mt-1">
                  {joker.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default GameScreen;
