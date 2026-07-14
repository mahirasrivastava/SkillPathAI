import { generateRoadmap } from "../services/groqService.js";
import { chatWithAI } from "../services/groqService.js";

export const generateAIRoadmap = async (req, res) => {
  try {
    const { goal, level } = req.body;

    if (!goal || !level) {
      return res.status(400).json({
        message: "Goal and level are required.",
      });
    }

    const roadmap = await generateRoadmap(goal, level);

    res.status(200).json({
      success: true,
      roadmap,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const chatAI = async (req, res) => {

    try {

        const { message } = req.body;

        if (!message) {

            return res.status(400).json({
                message: "Message is required",
            });

        }

        const reply = await chatWithAI(message);

        res.json({
            reply,
        });

    }

    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};