import dotenv from "dotenv";
import {ChatGoogle} from "@langchain/google";
import { ChatPromptTemplate } from "@langchain/core/prompts";

dotenv.config();

// 1. Load the AI model
const model=new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,

    temperature: 1.5,// 0.1 to 1.5
    maxOutputTokens: 500
})

// 2. Create prompt template
const prompt= ChatPromptTemplate.fromTemplate("Explain {topic} in one-line.");

// 3. Pass dynamic value
const messages = await prompt.invoke({
  topic: "Node.js"
});


// 4. Send prompt to Gemini
const response = await model.invoke(messages);

// 3. Print the answer
console.log(response.content);

/**
 * Temperature controls the randomness and creativity of the model's responses.
 * 
 * 
 * Low temperature – 0.1
 * Medium temperature – 0.7
 * High temperature – 1.5
 */

/**
 * Max Output Tokens
 * 
 * This parameter controls the maximum number of tokens the model can generate in its response.
 * 
 * This sets a generation limit of 200 tokens.
 *   - Lower value: limits response length.
 *   - Higher value: allows longer responses.
 * A token is not exactly one word. As a rough estimate, 100 tokens may represent around 60–80 English words.

 */