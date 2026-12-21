
import dotenv from "dotenv";

import { ChatGoogle } from "@langchain/google";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { RunnableLambda } from "@langchain/core/runnables";

dotenv.config();

// 1. Initialize Gemini
const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

// 2. Create prompts
const summaryPrompt = ChatPromptTemplate.fromTemplate(
    "Explain {topic} in simple English in 3 lines."
);

const keywordPrompt = ChatPromptTemplate.fromTemplate(
    "Give me 5 important keywords related to {topic}."
);

// 3. Execute both tasks using Promise.all()
const [summary, keywords] = await Promise.all([
    summaryPrompt.pipe(model).invoke({ topic: "MongoDB" }),
    keywordPrompt.pipe(model).invoke({ topic: "MongoDB" })
]);

// 4. Create a normal JavaScript object
const parallelResult = {
    summary: summary.content,
    keywords: keywords.content
};

// 5. Convert custom formatting function into Runnable
const formatResponse = RunnableLambda.from((input) => {

    return {
        topic: "MongoDB",
        summary: input.summary,
        keywords: input.keywords,
        message: "MongoDB explanation generated successfully."
    };

});

// 6. Execute the next Runnable
const finalResponse = await formatResponse.invoke(parallelResult);

// 7. Print final result
console.log(finalResponse);
