import dotenv from "dotenv";

import { ChatGoogle } from "@langchain/google";


dotenv.config();

// 1. Initialize Gemini
const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

let attempts = 0;

const modelWithRetry = model.withRetry({
  stopAfterAttempt: 3,
  onFailedAttempt: (error) => {
    attempts++;
    console.log(`Attempt ${attempts} failed:`, error.message);
  },
});

try {
  console.log("Sending request...");

  const response = await modelWithRetry.invoke(
    "Explain Node.js in simple words"
  );

  console.log("Success!");
  console.log("Response:", response.content);
} catch (error) {
  console.log("All retry attempts failed.");
  console.log(error.message);
}
console.log(response.content);




