import { useGameStore } from '@/store/gameStore';

function VictoryScreen() {
  const { score, money, runStartTime, resetGame } = useGameStore();

  const runDuration = Math.floor((Date.now() - runStartTime) / 1000);
  const minutes = Math.floor(runDuration / 60);
  const seconds = runDuration % 60;

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl w-full text-center">
        <div className="text-8xl mb-8 animate-bounce">🎉</div>

        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 text-transparent bg-clip-text">
          Victory!
        </h1>

        <p className="text-xl text-gray-300 mb-8">
          You completed all 4 antes and mastered the vocabulary!
        </p>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 mb-8 border border-white/20">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <div className="text-3xl font-bold text-yellow-400">{score.finalScore}</div>
              <div className="text-sm text-gray-300">Final Score</div>
            </div>

            <div>
              <div className="text-3xl font-bold text-green-400">${money}</div>
              <div className="text-sm text-gray-300">Money Remaining</div>
            </div>

            <div>
              <div className="text-3xl font-bold text-blue-400">
                {minutes}:{seconds.toString().padStart(2, '0')}
              </div>
              <div className="text-sm text-gray-300">Time Taken</div>
            </div>

            <div>
              <div className="text-3xl font-bold text-purple-400">{score.matchesThisRound}</div>
              <div className="text-sm text-gray-300">Total Matches</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={resetGame}
            className="w-full px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl font-bold text-xl transition-all transform hover:scale-105"
          >
            Play Again
          </button>

          <p className="text-gray-400 text-sm">
            🌟 Congratulations! You've successfully learned {52} vocabulary words!
          </p>
        </div>
      </div>
    </div>
  );
}

export default VictoryScreen;
