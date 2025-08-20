import express from "express";
import {
  getAllGames,
  getGame,
  checkAnswer,
  getAdminGames,
  createGame,
  updateGame,
  deleteGame,
} from "../controllers/gameController.js";
import adminKeyCheck from "../middleware/adminKeyCheck.js";

const router = express.Router();

// Public routes
router.get("/", getAllGames);
router.get("/:id", getGame);
router.post("/check-answer", checkAnswer);

// Admin routes (protected)
router.get('/admin/all', adminKeyCheck, getAdminGames);
router.post('/admin/create', adminKeyCheck, createGame);
router.put('/admin/:id', adminKeyCheck, updateGame);
router.delete('/admin/:id', adminKeyCheck, deleteGame);

export default router;
