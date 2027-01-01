import dotenv from "dotenv"
import { initChatModel } from "langchain/chat_models/universal";
import { PromptTemplate } from "@langchain/core/prompts";

dotenv.config({path:"../../.env"})

const model = await initChatModel(`google:${process.env.GEMINI_MODEL}`,{
    apiKey:process.env.GEMINI_API_KEY
});

// Create a reusable prompt template
const prompt = PromptTemplate.fromTemplate(
    "Explain {topic} in simple English with one example."
);


// Pass dynamic values
const formattedPrompt = await prompt.invoke({
   topic: "JavaScript Promises",
})

// Send the prompt to Gemini
const response = await model.invoke(formattedPrompt);

// Print the response
console.log(response.content);