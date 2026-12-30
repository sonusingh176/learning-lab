import dotenv from "dotenv";
import { initChatModel } from "langchain/chat_models/universal";
dotenv.config({path:"../../.env"})

const model = await initChatModel(`google:${process.env.GEMINI_MODEL}`,{
    apiKey:process.env.GEMINI_API_KEY
});

const response = await model.invoke("Explain REST API in simple English.");

console.log(response.content)