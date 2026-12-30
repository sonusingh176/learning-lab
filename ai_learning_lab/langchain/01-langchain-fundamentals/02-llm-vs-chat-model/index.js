import dotenv from "dotenv";
import { initChatModel } from "langchain/chat_models/universal";
import { ChatGoogle } from "@langchain/google";

dotenv.config({ path: "../../.env" })

// 1. Load the AI model
// const model=new ChatGoogle({
//     model:process.env.GEMINI_MODEL,
//     apiKey: process.env.GEMINI_API_KEY
// })


const model = await initChatModel(`google:${process.env.GEMINI_MODEL}`, {
    apiKey: process.env.GEMINI_API_KEY
});


// Example 1: Send plain text input
const textResponse = await model.invoke("What is an LLM? write short defination");

console.log("plain text input:");
console.log(textResponse.content);


// Example 2: Send chat-style input
const chatResponse = await model.invoke([
    ["system", "You are a technical interviewer."],
    ["human","What is Chat Model?"]
]);

console.log("\nChat Input:");
console.log(chatResponse.content);