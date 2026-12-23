import dotenv from "dotenv";
import {ChatGoogle} from "@langchain/google"
dotenv.config();
// 1. Load the AI model
const model=new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
})

// 2. Ask a question (use 'await' because AI takes a second to reply)
const response = await model.invoke("Who is prime minister of india?");

// 3. Print the answer
console.log(response.content);