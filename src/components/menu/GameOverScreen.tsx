import { useGameStore } from '@/store/gameStore';

function GameOverScreen() {
  const { currentAnte, currentBlind, score, resetGame } = useGameStore();

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl w-full text-center">
        <div className="text-8xl mb-8">💀</div>

        <h1 className="text-5xl font-bold mb-4 text-red-400">Game Over</h1>

        <p className="text-xl text-gray-300 mb-8">
          You ran out of attempts on Ante {currentAnte} - {currentBlind} Blind
        </p>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 mb-8 border border-white/20">
          <div className="text-3xl font-bold mb-2">{score.finalScore}</div>
          <div className="text-gray-300">Final Score</div>

          <div className="mt-6 pt-6 border-t border-white/20 grid grid-cols-2 gap-4">
            <div>
              <div className="text-2xl font-bold">{score.matchesThisRound}</div>
              <div className="text-sm text-gray-300">Matches Made</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{score.streak}</div>
              <div className="text-sm text-gray-300">Best Streak</div>
            </div>
          </div>
        </div>

        <button
          onClick={resetGame}
          className="px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl font-bold text-xl transition-all transform hover:scale-105"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

export default GameOverScreen;
