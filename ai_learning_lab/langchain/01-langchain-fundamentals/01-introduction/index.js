import "dotenv/config";
import { ChatGoogle } from "@langchain/google";

// 1. Load the AI model
const model=new ChatGoogle({
    model:process.env.GEMINI_MODEL,
    apiKey: process.env.GEMINI_API_KEY
})

// Run the model
// 2. Ask a question (use 'await' because AI takes a second to reply)
const response = await model.invoke("Who is prime minister of india?");

// 3. Print the answer
console.log(response.content);