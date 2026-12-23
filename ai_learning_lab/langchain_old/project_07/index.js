import dotenv from "dotenv";

import { ChatGoogle } from "@langchain/google";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RunnableParallel } from "@langchain/core/runnables";

dotenv.config();

// 1. Load the AI model
const model=new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,
})

// 2. Create first prompt
const summaryPrompt = ChatPromptTemplate.fromTemplate(
    "Explain {topic} in simple English in 3 lines."
);

// 3. Create second prompt
const keywordPrompt = ChatPromptTemplate.fromTemplate(
    "Give me 5 important keywords related to {topic}."
);

// 4. Create RunnableParallel
const parallelChain = RunnableParallel.from({
    summary: summaryPrompt.pipe(model),
    keywords: keywordPrompt.pipe(model)
});

// 5. Execute both tasks
const response = await parallelChain.invoke({
    topic: "MongoDB"
});


// 6. Print results
console.log("SUMMARY:");
console.log(response.summary.content);

console.log("\nKEYWORDS:");
console.log(response.keywords.content);


/**
 * 
 * RunnableParallel vs normal JavaScript
You can achieve the same thing using normal JavaScript:
const [summary, keywords] = await Promise.all([
    summaryPrompt.pipe(model).invoke({ topic: "MongoDB" }),
    keywordPrompt.pipe(model).invoke({ topic: "MongoDB" })
]);


Both approaches execute tasks concurrently.

The advantage of RunnableParallel: You get a single Runnable containing multiple independent tasks, which you can further connect using .pipe().

check -> index2.js
 */