
import dotenv from "dotenv";

import { ChatGoogle } from "@langchain/google";
import { ChatPromptTemplate } from "@langchain/core/prompts";

import {
    RunnableParallel,
    RunnablePassthrough
} from "@langchain/core/runnables";

dotenv.config();

// 1. Initialize Gemini
const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

// 2. Create prompt
const summaryPrompt = ChatPromptTemplate.fromTemplate(
    "Explain {topic} in simple English in 3 lines."
);

// 3. Create chain
const chain = RunnableParallel.from({

    // Keep original input
    originalInput: new RunnablePassthrough(),

    // Generate AI summary
    summary: summaryPrompt.pipe(model)

});

// 4. Execute chain
const response = await chain.invoke({
    topic: "MongoDB"
});

// 5. Print result
console.log("Original Input:");
console.log(response.originalInput);

console.log("\nAI Summary:");
console.log(response.summary.content);
