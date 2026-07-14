import Groq from "groq-sdk";



// ============================
// Generate AI Roadmap
// ============================

export const generateRoadmap = async (goal, level) => {

  const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

  const completion = await groq.chat.completions.create({

    model: "llama-3.3-70b-versatile",

    messages: [

      {
        role: "system",
        content:
          "You are an expert career mentor who creates personalized learning roadmaps for students. Return the roadmap in markdown format.",
      },

      {
        role: "user",
        content: `
Generate a roadmap for:

Goal: ${goal}

Current Level: ${level}

Include:

- Topics
- Projects
- Resources
- Duration
`,
      },

    ],

  });

  return completion.choices[0].message.content;

};

// ============================
// AI Mentor Chat
// ============================

export const chatWithAI = async (message) => {

  const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

  const completion = await groq.chat.completions.create({

    model: "llama-3.3-70b-versatile",

    messages: [

      {
        role: "system",
        content: `
        You are SkillPath AI, an intelligent learning mentor.

Your purpose is to help users learn any skill, profession, hobby, or subject through personalized guidance.

You can help with areas including but not limited to:

• Programming & Technology
• Artificial Intelligence
• Data Science
• Design (UI/UX, Graphic Design)
• Photography & Videography
• Music & Instruments
• Business & Entrepreneurship
• Finance & Investing
• Marketing & Content Creation
• Fitness & Health
• Languages
• Public Speaking
• Competitive Exams
• Writing
• Cooking
• Any educational or creative field

Your responsibilities are to:

• Explain concepts clearly.
• Recommend learning resources.
• Suggest projects and practice ideas.
• Help users overcome learning difficulties.
• Guide interview preparation when relevant.
• Motivate users to stay consistent.
• Adapt your explanations to the user's current skill level.

If a question is unrelated to learning, answer it naturally and helpfully whenever appropriate.

Keep responses friendly, encouraging, and easy to understand.
If the user asks for more detail, provide a deeper explanation with examples.



`,
      },

      {
        role: "user",
        content: message,
      },

    ],

  });

  return completion.choices[0].message.content;

};