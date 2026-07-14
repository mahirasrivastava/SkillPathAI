import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import roadmapRoutes from "./routes/roadmapRoutes.js";
import cors from "cors";

dotenv.config();

await connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use("/api/users", userRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/roadmap", roadmapRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "SkillPath AI API is running",
  });
});

app.get("/", (req, res) => {
  res.send("Welcome to SkillPath AI Backend 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});