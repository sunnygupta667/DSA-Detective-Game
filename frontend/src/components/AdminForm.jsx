import { useState, useEffect } from 'react';

const AdminForm = ({ game, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: '🕵️',
    badge: '',
    difficulty: 'Easy',
    puzzles: [
      {
        id: 1,
        scene: '',
        question: '',
        answer: '',
        hint: '',
        dsaType: 'array'
      }
    ],
    isActive: true
  });

  useEffect(() => {
    if (game) {
      setFormData(game);
    }
  }, [game]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePuzzleChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      puzzles: prev.puzzles.map((puzzle, i) => 
        i === index ? { ...puzzle, [field]: value } : puzzle
      )
    }));
  };

  const addPuzzle = () => {
    setFormData(prev => ({
      ...prev,
      puzzles: [
        ...prev.puzzles,
        {
          id: prev.puzzles.length + 1,
          scene: '',
          question: '',
          answer: '',
          hint: '',
          dsaType: 'array'
        }
      ]
    }));
  };

  const removePuzzle = (index) => {
    if (formData.puzzles.length <= 1) return;
    setFormData(prev => ({
      ...prev,
      puzzles: prev.puzzles.filter((_, i) => i !== index)
        .map((puzzle, i) => ({ ...puzzle, id: i + 1 }))
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const dsaTypes = [
    'array', 'string', 'stack', 'queue', 'linkedlist', 
    'tree', 'graph', 'sorting', 'searching', 'recursion'
  ];

  const icons = ['🕵️', '💾', '📜', '🔍', '🧩', '⚡', '🎯', '🛡️', '🔐', '🗝️'];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold font-detective text-detective-800">
          {game ? 'Edit Game' : 'Create New Game'}
        </h3>
        <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-detective-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Icon
            </label>
            <select
              name="icon"
              value={formData.icon}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-detective-500"
            >
              {icons.map(icon => (
                <option key={icon} value={icon}>{icon}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-detective-500"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Badge Name *
            </label>
            <input
              type="text"
              name="badge"
              value={formData.badge}
              onChange={handleChange}
              placeholder="e.g., Stack Solver"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-detective-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Difficulty
            </label>
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-detective-500"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        {/* Puzzles */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-semibold text-detective-800">Puzzles</h4>
            <button
              type="button"
              onClick={addPuzzle}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
            >
              + Add Puzzle
            </button>
          </div>

          {formData.puzzles.map((puzzle, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-3">
                <h5 className="font-semibold">Puzzle {index + 1}</h5>
                {formData.puzzles.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePuzzle(index)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    DSA Type *
                  </label>
                  <select
                    value={puzzle.dsaType}
                    onChange={(e) => handlePuzzleChange(index, 'dsaType', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-detective-500"
                    required
                  >
                    {dsaTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Scene Description *
                </label>
                <textarea
                  value={puzzle.scene}
                  onChange={(e) => handlePuzzleChange(index, 'scene', e.target.value)}
                  rows="2"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-detective-500"
                  placeholder="Set the scene for this puzzle..."
                  required
                />
              </div>

              <div className="mb-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Question *
                </label>
                <textarea
                  value={puzzle.question}
                  onChange={(e) => handlePuzzleChange(index, 'question', e.target.value)}
                  rows="2"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-detective-500"
                  placeholder="What should the player solve?"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Answer *
                  </label>
                  <input
                    type="text"
                    value={puzzle.answer}
                    onChange={(e) => handlePuzzleChange(index, 'answer', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-detective-500"
                    placeholder="Correct answer"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hint
                  </label>
                  <input
                    type="text"
                    value={puzzle.hint}
                    onChange={(e) => handlePuzzleChange(index, 'hint', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-detective-500"
                    placeholder="Optional hint"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Status */}
        <div className="flex items-center">
          <input
            type="checkbox"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
            className="mr-2"
          />
          <label className="text-sm font-medium text-gray-700">
            Active (visible to players)
          </label>
        </div>

        {/* Form Actions */}
        <div className="flex gap-3 pt-4 border-t">
          <button
            type="submit"
            className="detective-button"
          >
            {game ? 'Update Game' : 'Create Game'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="detective-button-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminForm;