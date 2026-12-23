import dotenv from "dotenv";

import { ChatGoogle } from "@langchain/google";
import { ChatPromptTemplate } from "@langchain/core/prompts";


dotenv.config();

// 1. Initialize Gemini
const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});


const modelWithRetry = model.withRetry({
  stopAfterAttempt: 3,
});

const response = await modelWithRetry.invoke(
  "Explain Node.js in 1 lines."
);

console.log(response.content);




