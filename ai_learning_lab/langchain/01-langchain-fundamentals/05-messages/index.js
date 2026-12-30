import dotenv from "dotenv";
import { initChatModel } from "langchain/chat_models/universal";

import { SystemMessage,HumanMessage,AIMessage} from "@langchain/core/messages";

dotenv.config({path:"../../.env"})


const model = await initChatModel(`google:${process.env.GEMINI_MODEL}`,{
    apiKey:process.env.GEMINI_API_KEY
});


const messages = [
    new SystemMessage("You are a helpful JavaScript teacher."),
    new HumanMessage("What is a Promise in JavaScript?"),
    new AIMessage( "A Promise represents a future result of an asynchronous operation."),
    new HumanMessage("Give me one simple example."),

]

const response = await model.invoke(messages);

console.log(response.content)