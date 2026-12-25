import dotenv from "dotenv";
import { initChatModel } from "langchain/chat_models/universal";
import { ChatGoogle } from "@langchain/google";

dotenv.config({ path: "../../.env" })

// 1. Load the AI model
// const model=new ChatGoogle({
//     model:process.env.GEMINI_MODEL,
//     apiKey: process.env.GEMINI_API_KEY
// })

const model2 = await initChatModel(`google:${process.env.GEMINI_MODEL}`, {
    apiKey: process.env.GEMINI_API_KEY
});

// Run the model
// 2. Ask a question (use 'await' because AI takes a second to reply)
const response = await model2.invoke("Who is prime minister of india?");

// 3. Print the answer
console.log(response.content);