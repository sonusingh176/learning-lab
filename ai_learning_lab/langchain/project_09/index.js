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


// 2. Create technical prompt
const technicalPrompt = ChatPromptTemplate.fromTemplate(
    "Explain {question} technically with a practical example."
);

// 3. Create general prompt
const generalPrompt = ChatPromptTemplate.fromTemplate(
    "Explain {question} in simple English."
);

// 4. Create RunnableBranch
const branch = RunnableBranch.from([
    [
        (input) => input.category === "technical",
        technicalPrompt.pipe(model)
    ],

    [
        (input) => input.category === "general",
        generalPrompt.pipe(model)
    ],

     // Default branch
    RunnableLambda.from((input) => {
        return "Sorry, I cannot identify the question category.";
    })

]);

// 5. Execute branch
const response = await branch.invoke({
    category: "technical",
    question: "What is Node.js?"
})


// 6. Print response
console.log(response.content ?? response);