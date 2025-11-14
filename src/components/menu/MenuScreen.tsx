import { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { createDeckFromWordData } from '@/core/card';
import { parseCSV } from '@/utils/csvImport';
import type { WordData } from '@/types/game.types';

// Import default deck data
import defaultDeckCSV from '@/assets/data/default_deck.csv?raw';

function MenuScreen() {
  const startNewGame = useGameStore((state) => state.startNewGame);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleStartWithDefaultDeck = () => {
    setLoading(true);
    setError('');

    try {
      // Parse default deck CSV
      const lines = defaultDeckCSV.trim().split('\n');
      const headers = lines[0].split(',');
      const wordData: WordData[] = [];

      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',');
        if (values.length === headers.length) {
          wordData.push({
            word: values[0],
            definition: values[1],
            synonym: values[2],
            antonym: values[3],
            word_family: values[4],
            chinese: values[5],
            difficulty: parseInt(values[6]) || 5,
            category: values[7],
          });
        }
      }

      if (wordData.length !== 52) {
        throw new Error(`Default deck must have 52 words, found ${wordData.length}`);
      }

      const cards = createDeckFromWordData(wordData);
      startNewGame('Default Deck', cards);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load default deck');
    } finally {
      setLoading(false);
    }
  };

  const handleImportCSV = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError('');

    try {
      const result = await parseCSV(file);

      if (!result.success || !result.data) {
        throw new Error(result.errors?.join(', ') || 'Failed to parse CSV');
      }

      const cards = createDeckFromWordData(result.data);
      startNewGame(file.name, cards);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to import CSV');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 text-transparent bg-clip-text">
            VocaBalatro
          </h1>
          <p className="text-xl text-gray-300">
            Learn vocabulary through roguelike deck-building gameplay
          </p>
        </div>

        {/* Main Menu */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
          <div className="space-y-4">
            <button
              onClick={handleStartWithDefaultDeck}
              disabled={loading}
              className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : '🎮 Start New Run'}
            </button>

            <div className="relative">
              <input
                type="file"
                accept=".csv"
                onChange={handleImportCSV}
                disabled={loading}
                className="hidden"
                id="csv-upload"
              />
              <label
                htmlFor="csv-upload"
                className="block w-full py-4 px-6 bg-white/10 hover:bg-white/20 rounded-xl font-semibold text-lg transition-all cursor-pointer text-center border-2 border-dashed border-white/30 hover:border-white/50"
              >
                📥 Import Custom CSV Deck
              </label>
            </div>

            {error && (
              <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200">
                {error}
              </div>
            )}
          </div>

          {/* Game Info */}
          <div className="mt-8 pt-8 border-t border-white/20 space-y-4 text-sm text-gray-300">
            <div>
              <h3 className="font-semibold text-white mb-2">How to Play:</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Match words with their definitions, synonyms, or antonyms</li>
                <li>Beat 3 blinds per ante to advance</li>
                <li>Buy jokers in the shop to boost your score</li>
                <li>Reach Ante 4 to win!</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">CSV Format:</h3>
              <p className="text-xs font-mono bg-black/30 p-2 rounded">
                word,definition,synonym,antonym,word_family,chinese,difficulty,category
              </p>
              <p className="mt-1">Must have exactly 52 rows</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-400 text-sm">
          <p>Inspired by Balatro • Made with ❤️ for language learners</p>
        </div>
      </div>
    </div>
  );
}

export default MenuScreen;
