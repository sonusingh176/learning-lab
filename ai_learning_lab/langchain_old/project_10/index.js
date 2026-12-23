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

// 3. Create chain
const chain = prompt.pipe(model);

// 4. Prepare multiple inputs
const topics = [
    { topic: "Node.js" },
    { topic: "MongoDB" },
    { topic: "React.js" },
    { topic: "Express.js" },
    { topic: "Redis" }
];


// 5. Execute all inputs using batch()
const responses = await chain.batch(topics);


// 6. Print results
responses.forEach((response, index) => {
    console.log(`\nTopic: ${topics[index].topic}`);
    console.log(response.content);
});


