import { useState } from 'react';
import type { Card as CardType } from '@/types/game.types';
import { getCardDisplayText, getCardTypeIcon } from '@/core/card';

interface CardProps {
  card: CardType;
  onSelect: () => void;
  disabled?: boolean;
}

function Card({ card, onSelect, disabled = false }: CardProps) {
  const [isFlipping, setIsFlipping] = useState(false);

  const handleClick = () => {
    if (disabled) return;

    if (!card.revealed) {
      setIsFlipping(true);
      setTimeout(() => setIsFlipping(false), 300);
    }

    onSelect();
  };

  const displayText = getCardDisplayText(card);
  const icon = getCardTypeIcon(card.faceType);
  const difficulty = card.wordData.difficulty;

  // Get difficulty color
  const getDifficultyColor = (diff: number) => {
    if (diff <= 3) return 'bg-green-500';
    if (diff <= 6) return 'bg-yellow-500';
    if (diff <= 8) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div
      onClick={handleClick}
      className={`
        relative w-32 h-44 cursor-pointer transition-all duration-200
        ${card.selected ? 'ring-4 ring-yellow-400 -translate-y-4' : ''}
        ${isFlipping ? 'card-flip' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
      `}
    >
      {/* Card Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-lg shadow-2xl border-2 border-white/20">
        {/* Difficulty Badge */}
        <div className={`absolute top-2 right-2 w-6 h-6 ${getDifficultyColor(difficulty)} rounded-full flex items-center justify-center text-xs font-bold text-white`}>
          {difficulty}
        </div>

        {/* Card Type Icon */}
        <div className="absolute top-2 left-2 text-2xl">
          {icon}
        </div>

        {/* Card Content */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="text-center">
            {card.revealed ? (
              <>
                <p className="text-white font-semibold text-sm break-words">
                  {displayText}
                </p>
              </>
            ) : (
              <div className="text-4xl">❓</div>
            )}
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
          <span className="text-xs bg-black/30 px-2 py-1 rounded-full text-white/70">
            {card.wordData.category}
          </span>
        </div>
      </div>

      {/* Selection Glow Effect */}
      {card.selected && (
        <div className="absolute inset-0 bg-yellow-400/20 rounded-lg animate-pulse"></div>
      )}
    </div>
  );
}

export default Card;
