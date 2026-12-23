import dotenv from "dotenv";

import { ChatGoogle } from "@langchain/google";
import { ChatPromptTemplate } from "@langchain/core/prompts";

import {
    RunnableBranch,
    RunnableLambda
} from "@langchain/core/runnables";

dotenv.config();

// 1. Initialize Gemini
const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});


// 2. Create prompt
const prompt = ChatPromptTemplate.fromTemplate(
    "Explain {topic} in simple English in 1 lines."
);

const chain = prompt.pipe(model);

// Stream the response
const stream = await chain.stream({
  topic: "Node.js"
});

// Receive chunks one by one
for await (const chunk of stream) {
  process.stdout.write(chunk.content);
}


