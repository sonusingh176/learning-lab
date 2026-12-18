
import express from "express";
import dotenv from "dotenv";

import { ChatGoogle } from "@langchain/google";
import { createAgent } from "langchain";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

import { getWeather } from "./weather.js";

dotenv.config();

const app = express();
app.use(express.json());

// STEP 1: Initialize Gemini through LangChain
const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY
});

// STEP 2: Define our Weather Tool
const weatherTool = tool(
  async ({ location }) => {

    console.log("Weather tool called for:", location);

    // Execute our existing JavaScript function
    const weather = await getWeather(location);

    // Return weather data to the agent
    return JSON.stringify(weather);
  },
  {
    name: "get_weather",

    description: "Get current weather of a city",

    // Define expected input
    schema: z.object({
      location: z.string().describe("Name of the city")
    })
  }
);

// STEP 3: Create LangChain Agent
const agent = createAgent({
  model,
  tools: [weatherTool],

  systemPrompt:
    "You are a helpful weather assistant. Use the get_weather tool whenever the user asks for current weather."
});

// STEP 4: Create Express API
app.post("/api/weather", async (req, res) => {
  try {

    const { city } = req.body;

    if (!city || typeof city !== "string") {
      return res.status(400).json({
        error: "Please provide a valid city"
      });
    }

    // STEP 5: Send user request to LangChain Agent
    const result = await agent.invoke({
      messages: [
        {
          role: "user",
          content: `Tell me the current weather in ${city}`
        }
      ]
    });

    console.log(result);
    // Get the last AI message
    const finalMessage = result.messages.at(-1);

    res.json({
      answer: finalMessage.text
    });

  } catch (error) {

    console.error("Weather Error:", error);

    res.status(500).json({
      error: error.message
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
