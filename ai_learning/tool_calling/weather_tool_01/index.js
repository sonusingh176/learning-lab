
import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { getWeather } from "./weather.js";

dotenv.config();

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const weatherTool = {
  type: "function",
  name: "get_weather",
  description: "Get current weather of a city",
  parameters: {
    type: "object",
    properties: {
      location: { type: "string" }
    },
    required: ["location"]
  }
};

app.post("/api/weather", async (req, res) => {
  try {
    const { city } = req.body;

    // Ask Gemini
    let interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: `Tell me the current weather in ${city}`,
      tools: [weatherTool]
    });

    // Find function call
    const call = interaction.steps.find(
      step => step.type === "function_call"
    );

    if (!call) {
      return res.json({ answer: interaction.output_text });
    }

    // Execute JavaScript function
    const weather = await getWeather(call.arguments.location);

    // Send result back to Gemini
    interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      previous_interaction_id: interaction.id,
      tools: [weatherTool],
      input: [{
        type: "function_result",
        name: call.name,
        call_id: call.id,
        result: weather
      }]
    });

    res.json({
      answer: interaction.output_text,
      weather
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
