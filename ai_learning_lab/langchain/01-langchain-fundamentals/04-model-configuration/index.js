import dotenv from "dotenv";

import { ChatGoogle } from "@langchain/google";

dotenv.config({ path: "../../.env" })

const model = new ChatGoogle({
    model:process.env.GEMINI_MODEL,
    apiKey: process.env.GEMINI_API_KEY,
    temperature:0.2,
    maxOutputTokens:500,
    topP:0.8,
});

// Invoke Gemini
const response = await model.invoke(
  "Explain Node.js in simple English."
);

// Print response
console.log(response.content);