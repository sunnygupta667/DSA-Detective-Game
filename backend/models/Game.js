import mongoose from 'mongoose';

const puzzleSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  scene: { type: String, required: true },
  question: { type: String, required: true },
  answer: { type: String, required: true },
  hint: { type: String, default: "" },
  dsaType: { type: String, required: true },
});

const gameSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, default: "🕵️" },
    badge: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Easy",
    },
    puzzles: [puzzleSchema],
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

const Game = mongoose.model('Game', gameSchema);
export default Game;
