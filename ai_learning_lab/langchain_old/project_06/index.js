import dotenv from "dotenv";

import {ChatGoogle} from "@langchain/google";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RunnableLambda } from "@langchain/core/runnables";

dotenv.config();

// 1. Load the AI model
const model=new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY,
})

// 2. Custom JavaScript function using RunnableLambda
const formatTopic = RunnableLambda.from((input)=>{
   console.log("Original input:", input.topic);
     // Convert topic into uppercase
    const formattedTopic = input.topic.toUpperCase();

    console.log("Formatted topic:", formattedTopic);

    return {
        topic: formattedTopic
    };

})

// 3. Create prompt template
const prompt= ChatPromptTemplate.fromTemplate("Explain {topic} in one-line.");


// 4. Connect all Runnables
// Chain them together using .pipe() to create a single RunnableSequence
const chain = formatTopic
    .pipe(prompt)
    .pipe(model);

// 5. Execute the complete chain
//Execute the Runnable using .invoke()
const response = await chain.invoke({
    topic: "mongodb"
});


// 6. Print AI response
console.log("\nGemini Response:");
console.log(response.content);

/**
 * practical example of LangChain Runnables.
 * You've already implemented three important concepts:
  1. RunnableLambda – runs your custom JavaScript function.
  2. RunnableSequence – connects multiple steps using .pipe().
  3. .invoke() – executes the complete chain and returns the result.
 *
*/

