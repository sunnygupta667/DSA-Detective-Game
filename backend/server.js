import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import gameRoutes from  './routes/gameRoutes.js'
import connectDB from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

// routes
app.use('/api/games', gameRoutes);
app.get("/", (req, res) => {
  res.json({ message: "DSA Detective API is running!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on  http://localhost:${process.env.PORT}`);
});

export default app;
