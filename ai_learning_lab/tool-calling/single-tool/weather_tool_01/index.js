
import express from "express";
import dotenv from "dotenv";

import { GoogleGenAI } from "@google/genai";
import { getWeather } from "./weather.js";

dotenv.config();

const app = express();
app.use(express.json());

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Function declaration for Gemini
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

    // Validate incoming request
    if (!city || typeof city !== "string") {
      return res.status(400).json({
        error: "Please provide a valid city"
      });
    }

    console.log("1. Calling Gemini...");

   // STEP 1: Ask Gemini whether it needs the weather tool
    let interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: `Tell me the current weather in ${city}`,
      tools: [weatherTool]
    });

    console.log("2. Gemini response:", interaction.steps);

    // STEP 2: Find the function call requested by Gemini
     const call = (interaction.steps ?? []).find(
      step => step.type === "function_call"
    );

    console.log("3. Function call:", call);

     // If Gemini doesn't request a function
    if (!call) {
      return res.json({ answer: interaction.output_text });
    }

    console.log("4. Calling weather API...");

    // STEP 3: Execute our actual JavaScript function
    const weather = await getWeather(call.arguments.location);

    console.log("5. Weather result:", weather);

    console.log("6. Sending result back to Gemini...");

     // STEP 4: Send function result back to Gemini
  interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",

    // Continue the previous interaction
    previous_interaction_id: interaction.id,

    tools: [weatherTool],

    input: [
      {
        type: "function_result",
       
        // Match the function call ID
        call_id: call.id,
        name: call.name,
        // Actual weather data
        result: weather
      }
    ]
  });

  // STEP 5: Return Gemini's final answer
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
