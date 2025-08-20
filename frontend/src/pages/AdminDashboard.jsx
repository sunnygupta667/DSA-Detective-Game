import { useState, useEffect } from 'react';
import AdminForm from '../components/AdminForm';
import axios from 'axios';

const AdminDashboard = () => {
  const [games, setGames] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [adminKey, setAdminKey] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      fetchAdminGames();
    }
  }, [isAuthenticated]);

  const handleAuth = async (e) => {
    e.preventDefault();
    if (!adminKey.trim()) {
      setError('Admin key is required');
      return;
    }
    setIsAuthenticated(true);
    setError('');
  };

  const fetchAdminGames = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/games/admin/all', {
        headers: { 'admin-key': adminKey }
      });
      setGames(response.data);
    } catch (err) {
      setError('Failed to fetch games. Check your admin key.');
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (gameData) => {
    try {
      const headers = { 'admin-key': adminKey };
      
      if (editingGame) {
        await axios.put(`/api/games/admin/${editingGame._id}`, gameData, { headers });
      } else {
        await axios.post('/api/games/admin/create', gameData, { headers });
      }
      
      await fetchAdminGames();
      setShowForm(false);
      setEditingGame(null);
    } catch (err) {
      setError('Failed to save game');
    }
  };

  const handleDelete = async (gameId) => {
    if (!confirm('Are you sure you want to delete this game?')) return;
    
    try {
      await axios.delete(`/api/games/admin/${gameId}`, {
        headers: { 'admin-key': adminKey }
      });
      await fetchAdminGames();
    } catch (err) {
      setError('Failed to delete game');
    }
  };

  const handleEdit = (game) => {
    setEditingGame(game);
    setShowForm(true);
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="detective-card p-6">
            <h2 className="text-2xl font-bold font-detective text-detective-800 mb-6 text-center">
              🔐 Admin Access
            </h2>
            <form onSubmit={handleAuth}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Key
                </label>
                <input
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-detective-500 focus:border-transparent"
                  placeholder="Enter admin key..."
                  required
                />
              </div>
              {error && (
                <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}
              <button type="submit" className="w-full detective-button">
                Access Dashboard
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold font-detective text-detective-800">
          🛠️ Admin Dashboard
        </h2>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingGame(null);
          }}
          className="detective-button"
        >
          + Add New Game
        </button>
      </div>

      {error && (
        <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full max-h-screen overflow-y-auto">
            <AdminForm
              game={editingGame}
              onSave={handleSave}
              onCancel={() => {
                setShowForm(false);
                setEditingGame(null);
              }}
            />
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin text-4xl mb-4">🕵️</div>
          <p>Loading games...</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {games.map((game) => (
            <div key={game._id} className="detective-card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-detective-800 mb-2">
                    {game.icon} {game.title}
                  </h3>
                  <p className="text-gray-600 mb-2">{game.description}</p>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span>Difficulty: {game.difficulty}</span>
                    <span>Puzzles: {game.puzzles.length}</span>
                    <span>Badge: {game.badge}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(game)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(game._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
              
              <div className="mt-4">
                <h4 className="font-semibold mb-2">Puzzles:</h4>
                <div className="space-y-2">
                  {game.puzzles.map((puzzle, index) => (
                    <div key={puzzle.id} className="bg-gray-50 p-3 rounded">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="text-sm font-medium">Level {puzzle.id}: {puzzle.dsaType}</p>
                          <p className="text-sm text-gray-600 mt-1">{puzzle.question}</p>
                        </div>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          Answer: {puzzle.answer}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;