import express from "express";
import { generateAIRoadmap } from "../controllers/aiController.js";
import protect from "../middleware/authMiddleware.js";
import { chatAI } from "../controllers/aiController.js";


const router = express.Router();

router.post("/generate-roadmap", protect, generateAIRoadmap);
router.post("/chat", chatAI);

export default router;