import Game from '../models/Game.js'


// Get all games (public)
export const getAllGames = async (req, res) => {
  try {
    const games = await Game.find({ isActive: true }).select('-puzzles.answer');
    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single game with puzzles (public)
export const getGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    // Remove answers from response for public access
    const gameResponse = {
      ...game.toObject(),
      puzzles: game.puzzles.map(puzzle => ({
        ...puzzle.toObject(),
        answer: undefined
      }))
    };
    
    res.json(gameResponse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check puzzle answer (public)
export const checkAnswer = async (req, res) => {
  try {
    const { gameId, puzzleId, answer } = req.body;
    
    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    const puzzle = game.puzzles.find(p => p.id === puzzleId);
    if (!puzzle) {
      return res.status(404).json({ message: 'Puzzle not found' });
    }
    
    const isCorrect = puzzle.answer.toLowerCase().trim() === answer.toLowerCase().trim();
    
    res.json({
      correct: isCorrect,
      hint: isCorrect ? null : puzzle.hint
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get all games with answers
export const getAdminGames = async (req, res) => {
  try {
    const games = await Game.find().sort({ createdAt: -1 });
    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Create new game
export const createGame = async (req, res) => {
  try {
    const game = new Game(req.body);
    const savedGame = await game.save();
    res.status(201).json(savedGame);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Admin: Update game
export const updateGame = async (req, res) => {
  try {
    const game = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    res.json(game);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Admin: Delete game
export const deleteGame = async (req, res) => {
  try {
    const game = await Game.findByIdAndDelete(req.params.id);
    
    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }
    
    res.json({ message: 'Game deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

