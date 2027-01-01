import dotenv from "dotenv"
import readline from "node:readline/promises"
import { initChatModel } from "langchain/chat_models/universal";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { stdin as input, stdout as output  } from "node:process";


dotenv.config({path:"../../.env"})


const model = await initChatModel(`google:${process.env.GEMINI_MODEL}`,{
    apiKey:process.env.GEMINI_API_KEY
});


// Create readline interface
const rl = readline.createInterface({ input, output });

// Take input from console
const topic = await rl.question("Enter a topic: ");

const prompt1 = ChatPromptTemplate;

console.log(prompt1);


// Create chat prompt template
const prompt = ChatPromptTemplate.fromMessages([
  ["system", "You are a helpful programming teacher. Explain in simple English."],
  ["human", "Explain {topic} with one example."]
]);

// console.log("prompt",prompt);



// Pass dynamic values
const formattedPrompt = await prompt.invoke({topic})

// Send the prompt to Gemini
const response = await model.invoke(formattedPrompt);

// Print the response
console.log("\nAI Response:\n", response.content);

// Close readline
rl.close();