import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Check API Key exists
if (!process.env.OPENAI_API_KEY) {
  console.log("❌ ERROR: OPENAI_API_KEY is missing in .env file");
}

// ✅ OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ✅ Test route
app.get("/", (req, res) => {
  res.send("✅ Backend is running successfully!");
});

// ✅ AI Generate Route
app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    // ✅ Prompt validation
    if (!prompt || prompt.trim() === "") {
      return res.status(400).json({ error: "Prompt is required!" });
    }

    // ✅ OpenAI API Call
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const reply = response.choices[0].message.content;

    res.json({ reply });
  } catch (error) {
    console.log("❌ Backend Error:", error);

    res.status(500).json({
      error: error.message || "Something went wrong in backend!",
    });
  }
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
