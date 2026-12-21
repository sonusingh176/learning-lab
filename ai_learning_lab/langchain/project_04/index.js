import dotenv from "dotenv";
import {ChatGoogle} from "@langchain/google";
import { ChatPromptTemplate } from "@langchain/core/prompts";

dotenv.config();

// 1. Load the AI model
const model=new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
})

// 2. Create prompt template
const prompt= ChatPromptTemplate.fromTemplate("Explain {topic} in one-line.");

// 3. Pass dynamic value
// const messages = await prompt.invoke({
//   topic: "Node.js"
// });


// 4. Send prompt to Gemini
// const response = await model.invoke(messages);


// 3. Create a chain
const chain = prompt.pipe(model);

// 4. Execute the chain
const response = await chain.invoke({
  topic: "Node.js"
});

// 3. Print the answer
console.log(response.content);

/**
 * The important line is:
 * const chain = prompt.pipe(model);
 * 
 * Previously, you wrote:
 * const messages = await prompt.invoke({
    topic: "Node.js"
    });

    const response = await model.invoke(messages);
    
Now both operations are connected using pipe().

Both approaches produce the same kind of result.

 */