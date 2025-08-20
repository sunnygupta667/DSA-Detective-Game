import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PuzzleBox from '../components/PuzzleBox';
import { dummyGames } from '../data/dummyData.js';
import axios from 'axios';

const GamePlay = () => {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [currentPuzzle, setCurrentPuzzle] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchGame();
  }, [id]);

  const fetchGame = async () => {
    try {
      const response = await axios.get(`/api/games/${id}`);
      setGame(response.data);
    } catch (err) {
      console.error('Failed to fetch game:', err);
      // Fallback to dummy data
      const dummyGame = dummyGames.find(g => g.id === id || g._id === id);
if (dummyGame && Array.isArray(dummyGame.puzzles)) {
  setGame(dummyGame);
} else {
  setError('Game not found or corrupt');
}

    } finally {
      setLoading(false);
    }
  };

  const handlePuzzleComplete = () => {
    if (currentPuzzle < game.puzzles.length - 1) {
      setCurrentPuzzle(currentPuzzle + 1);
    } else {
      setGameComplete(true);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">🕵️</div>
          <p className="text-lg">Loading case files...</p>
        </div>
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Case Not Found</h2>
          <p className="text-lg mb-4">This mystery seems to have vanished! 🔍</p>
          <Link to="/" className="detective-button">
            Return to Cases
          </Link>
        </div>
      </div>
    );
  }

  if (gameComplete) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="detective-card p-8">
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-3xl font-bold font-detective text-detective-800 mb-4">
              Case Closed!
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              Congratulations, Detective! You've successfully cracked "{game.title}".
            </p>
            <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-4 mb-6">
              <p className="text-lg font-semibold text-yellow-800">
                🏅 Badge Earned: {game.badge}
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <Link to="/" className="detective-button">
                🔍 Choose Another Case
              </Link>
              <button 
                onClick={() => {
                  setCurrentPuzzle(0);
                  setGameComplete(false);
                }}
                className="detective-button-secondary"
              >
                🔁 Play Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Game Header */}
        <div className="detective-card p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold font-detective text-detective-800">
              {game.icon} {game.title}
            </h2>
            <Link to="/" className="text-detective-600 hover:text-detective-800 font-medium">
              ← Back to Cases
            </Link>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>Progress: {currentPuzzle + 1} / {game.puzzles.length}</span>
            <span>Difficulty: {game.difficulty}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-detective-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentPuzzle + 1) / game.puzzles.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Current Puzzle */}
        <PuzzleBox 
          puzzle={game.puzzles[currentPuzzle]}
          gameId={game._id || game.id}
          onComplete={handlePuzzleComplete}
        />
      </div>
    </div>
  );
};

export default GamePlay;