import Roadmap from "../models/Roadmap.js";

// ==========================
// Save AI Roadmap
// ==========================
export const saveRoadmap = async (req, res) => {
  try {
    const { goal, skillLevel, roadmap } = req.body;

    const savedRoadmap = await Roadmap.create({
      user: req.user.id,
      goal,
      skillLevel,
      roadmap,
    });

    res.status(201).json({
      message: "Roadmap saved successfully",
      roadmap: savedRoadmap,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// Get User's Roadmaps
// ==========================
export const getRoadmaps = async (req, res) => {
  try {

    const roadmaps = await Roadmap.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(roadmaps);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};