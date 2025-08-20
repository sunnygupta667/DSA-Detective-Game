import { useState, useEffect } from 'react';

import axios from 'axios';

const PuzzleBox = ({ puzzle, gameId, onComplete }) => {
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!answer.trim()) return;

    setLoading(true);
    try {
      const response = await axios.post('/api/games/check-answer', {
        gameId,
        puzzleId: puzzle.id,
        answer: answer.trim()
      });

      if (response.data.correct) {
        setIsCorrect(true);
        setFeedback('🟢 Correct! Well done, Detective!');
        setTimeout(() => {
          onComplete();
        }, 2000);
      } else {
        setAttempts(prev => prev + 1);
        setFeedback('🔴 Not quite right. Keep investigating...');
        if (attempts >= 1 && response.data.hint) {
          setShowHint(true);
        }
      }
    } catch (error) {
      // Fallback for offline mode - simple string comparison
      const isOfflineCorrect = puzzle.answer && 
        puzzle.answer.toLowerCase().trim() === answer.toLowerCase().trim();
      
      if (isOfflineCorrect) {
        setIsCorrect(true);
        setFeedback('🟢 Correct! Well done, Detective!');
        setTimeout(() => {
          onComplete();
        }, 2000);
      } else {
        setAttempts(prev => prev + 1);
        setFeedback('🔴 Not quite right. Keep investigating...');
        if (attempts >= 1 && puzzle.hint) {
          setShowHint(true);
        }
      }
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  setAnswer('');
  setFeedback('');
  setShowHint(false);
  setAttempts(0);
  setIsCorrect(false);
  setLoading(false);
}, [puzzle]);


  return (
    <div className="puzzle-box">
      {/* DSA Type Badge */}
      <div className="flex justify-between items-center mb-4">
        <span className="bg-detective-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {puzzle.dsaType.toUpperCase()}
        </span>
        <span className="text-sm text-gray-500">
          Level {puzzle.id}
        </span>
      </div>

      {/* Scene */}
      <div className="scene-text">
        {puzzle.scene}
      </div>

      {/* Question */}
      <div className="question-text">
        🧩 {puzzle.question}
      </div>

      {/* Answer Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Enter your answer..."
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-detective-500 focus:border-transparent"
            disabled={isCorrect || loading}
          />
          <button
            type="submit"
            disabled={isCorrect || loading || !answer.trim()}
            className="detective-button disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '🔍' : 'Submit'}
          </button>
        </div>
      </form>

      {/* Feedback */}
      {feedback && (
        <div className={`p-3 rounded-lg mb-4 ${
          isCorrect 
            ? 'bg-green-100 border border-green-400 text-green-700'
            : 'bg-red-100 border border-red-400 text-red-700'
        }`}>
          {feedback}
        </div>
      )}

      {/* Hint */}
      {showHint && puzzle.hint && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 p-3 rounded-lg mb-4">
          <div className="flex items-start gap-2">
            <span className="text-lg">💡</span>
            <div>
              <p className="font-semibold mb-1">Hint:</p>
              <p className="text-sm">{puzzle.hint}</p>
            </div>
          </div>
        </div>
      )}

      {/* Show Hint Button */}
      {attempts > 0 && !showHint && puzzle.hint && !isCorrect && (
        <button
          onClick={() => setShowHint(true)}
          className="detective-button-secondary text-sm"
        >
          💡 Show Hint
        </button>
      )}

      {/* Progress to Next */}
      {isCorrect && (
        <div className="text-center mt-4">
          <p className="text-detective-600 font-semibold">
            Moving to the next clue...
          </p>
        </div>
      )}
    </div>
  );
};

export default PuzzleBox;