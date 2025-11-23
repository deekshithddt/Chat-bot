import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

const OLLAMA_URL = "http://localhost:11434/api/generate";

app.post("/chat", async (req, res) => {
  try {
    if (!req.body?.message) {
      return res.json({ reply: "No message received." });
    }

    const payload = {
      model: "phi3",
      prompt: req.body.message,
      stream: false,
      options: {}  // ← Fix required by newer Ollama builds
    };

    console.log("➡ Sending to Ollama:", payload);

    const ollamaRes = await axios.post(OLLAMA_URL, payload, {
      headers: {
        "Content-Type": "application/json"
      },
      timeout: 30000  // prevent silent crash
    });

    console.log("⬅ Ollama Response:", ollamaRes.data);

    const reply = ollamaRes.data.response || ollamaRes.data.text;
    res.json({ reply });

  } catch (error) {
    console.error("🔥 Backend Error:", error.response?.data || error.message || error);
    res.json({ reply: "Error talking to AI model." });
  }
});

app.listen(5050, () => {
  console.log("Backend running on port 5050");
});
app.get("/", (req, res) => {
  console.log("➡ Backend root hit");
  res.send("Backend is working");
});
