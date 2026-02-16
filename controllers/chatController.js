// import { callOpenAI } from "../config/openai.js";

// export const handleChat = async (req, res) => {
//   const { message } = req.body;

//   if (!message) {
//     return res.status(400).json({ error: "Message is required" });
//   }

//   try {
//     const aiResponse = await callOpenAI(message);
//     res.json({ reply: aiResponse });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Something went wrong with the AI request" });
//   }
// };

import { callOpenAI } from "../config/openai.js";

export const handleChat = async (req, res) => {
  const { message } = req.body;

  // Input validation
  if (!message || typeof message !== "string" || message.length > 2000) {
    return res.status(400).json({ error: "Invalid message" });
  }

  // Call AI
  const aiResponse = await callOpenAI(message);

  // Optional logging for dev
  if (process.env.NODE_ENV === "development") {
    console.log("AI response:", aiResponse);
  }

  res.json({ reply: aiResponse });
};
