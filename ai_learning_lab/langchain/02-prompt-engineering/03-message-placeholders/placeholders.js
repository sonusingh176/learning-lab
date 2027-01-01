import dotenv from "dotenv";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { initChatModel } from "langchain/chat_models/universal";

import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts"
import { HumanMessage, AIMessage } from "@langchain/core/messages";

dotenv.config({ path: "../../.env" });

// Initialize Model
const model = await initChatModel(
    `google:${process.env.GEMINI_MODEL}`,
    {
        apiKey: process.env.GEMINI_API_KEY,
         maxOutputTokens: 50,
    },
   
);

// Create readline interface
const rl = readline.createInterface({ input, output });

const chatHistory = [];

try {
    // Create chat prompt
    const chatPrompt = ChatPromptTemplate.fromMessages([
        ["system", "You are a helpful Psychiatrists."],

        // Insert previous conversation messages
        new MessagesPlaceholder("chat_history"),  //Dynamic history insertion

        // Insert the current question
        ["human", "{input}"],
    ])

    while (true) {
        const userInput = await rl.question("\n I am Psychiatrists Doctor: ");

        if (userInput.toLowerCase() === "exit") {
            break;
        }

        // Prepare prompt with previous messages
        const formattedPrompt = await chatPrompt.invoke({
            chat_history: chatHistory,
            input: userInput,
        });

        // Get AI response
        const response = await model.invoke(formattedPrompt);

        console.log("\nAI:", response.content);

        // Store messages in history
        chatHistory.push(new HumanMessage(userInput));
        chatHistory.push(new AIMessage(response.content));

    }
} catch (error) {
    rl.close();
}
