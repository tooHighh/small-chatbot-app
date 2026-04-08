import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import OpenAI from "openai";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);
const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey || apiKey === "your_api_key_here") {
  throw new Error("OPENAI_API_KEY is missing in server/.env");
}

const client = new OpenAI({ apiKey });

app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const message = String(req.body?.message || "").trim();
    if (!message) {
      return res.status(400).json({ error: "message is required" });
    }

    const result = await client.responses.create({
      model: "gpt-4o-mini",
      input: message
    });

    return res.json({ reply: result.output_text || "" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "failed to generate response";
    console.error("Chat API error:", message);
    return res.status(500).json({ error: message });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
