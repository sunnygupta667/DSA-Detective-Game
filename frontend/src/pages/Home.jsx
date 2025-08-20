import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GameCard from '../components/GameCard';
import { dummyGames } from '../data/dummyData.js';
import axios from 'axios';

const Home = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
  try {
    const response = await axios.get('/api/games');

    // Safely extract data
    const data = response.data;
    console.log("Fetched data:", data);

    // If the API returns an object (e.g., { games: [...] }), extract the actual array
    const gameList = Array.isArray(data) ? data : data.games;

    if (Array.isArray(gameList)) {
      setGames(gameList);
    } else {
      throw new Error('Invalid data structure from API');
    }
  } catch (err) {
    console.error('Failed to fetch games:', err);
    setGames(dummyGames); // Fallback
    setError('Using offline data');
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">🕵️</div>
          <p className="text-lg">Loading mysteries...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold font-detective text-detective-800 mb-4">
          Welcome, Detective! 🔍
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Solve programming puzzles to crack mysterious cases. Each correct answer brings you closer to the truth!
        </p>
        {error && (
          <div className="mt-4 bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
            ⚠️ {error}
          </div>
        )}
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {games.map((game) => (
          <GameCard key={game._id || game.id} game={game} />
        ))}
      </div>

      {/* Admin Link */}
      <div className="text-center">
        <Link 
          to="/admin" 
          className="text-detective-600 hover:text-detective-800 text-sm font-medium"
        >
          🔧 Admin Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Home;