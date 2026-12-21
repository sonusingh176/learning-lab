import dotenv from "dotenv";

import { ChatGoogle } from "@langchain/google";
import { ChatOpenAI } from "@langchain/openai";

dotenv.config();

// 1. Initialize Gemini
const gemini  = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

const openai = new ChatOpenAI({
  model: "gpt-4.1-mini",
  apiKey: process.env.OpenAI_API_KEY
});


const modelWithFallback = gemini.withFallbacks({
  fallbacks: [openai],
});


const response = await modelWithFallback.invoke(
  "Explain Node.js in one line"
);

console.log(response.content);

