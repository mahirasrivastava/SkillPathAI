import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  saveRoadmap,
  getRoadmaps,
} from "../controllers/roadmapController.js";

const router = express.Router();

// Save AI Roadmap
router.post("/", protect, saveRoadmap);

// Get Logged-in User's Roadmaps
router.get("/", protect, getRoadmaps);

export default router;