import { Link } from 'react-router-dom';

const GameCard = ({ game }) => {
  return (
    <div className="detective-card p-6 hover:scale-105 transform transition-all duration-200">
      <div className="text-center mb-4">
        <div className="text-4xl mb-2">{game.icon}</div>
        <h3 className="text-xl font-bold font-detective text-detective-800 mb-2">
          {game.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          {game.description}
        </p>
      </div>
      
      <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
        <span className={`px-2 py-1 rounded text-xs font-semibold ${
          game.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
          game.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {game.difficulty}
        </span>
        <span>{game.puzzles?.length || 0} Puzzles</span>
      </div>

      <div className="mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <span className="mr-2">🏅</span>
          <span>Badge: {game.badge}</span>
        </div>
      </div>

      <Link 
        to={`/game/${game._id || game.id}`}
        className="block w-full   detective-button text-center"
      >
        Start Investigation 🔍
      </Link>
    </div>
  );
};

export default GameCard;