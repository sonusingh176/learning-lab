import express from "express";
import dotenv from "dotenv";

import { z } from "zod";


import { ChatGoogle } from "@langchain/google/node";
import { createAgent } from "langchain";
import { tool } from "@langchain/core/tools";

import { getWeather } from "./weather.js";
import { convertCurrency } from "./currency-convert.js";


dotenv.config();

const app = express();
app.use(express.json());

// STEP 1: Connect Gemini
const model =new ChatGoogle({
    model: process.env.GEMINI_MODEL,
    apiKey: process.env.GEMINI_API_KEY
});

// STEP 2: Create Weather Tool
const weatherTool = tool( async({city})=>{
    const result = await getWeather(city);
    return JSON.stringify(result);
},{
    name:"get_weather",
    description: "Get current weather of a city",
    schema: z.object({
            city: z.string().describe("City name")
    })

});

// STEP 3: Create Currency Tool
const currencyTool = tool(
    async ({ amount, from_currency, to_currency }) => {
        const result = await convertCurrency({
            amount,
            from: from_currency,
            to: to_currency
        });

        return JSON.stringify(result);
    },
    {
        name: "convert_currency",
        description: "Convert money from one currency to another",
        schema: z.object({
            amount: z.number(),
            from_currency: z.string(),
            to_currency: z.string()
        })
    }
);


// STEP 4: Create AI Agent
const agent = createAgent({
    model,
    tools: [weatherTool, currencyTool]
});

// STEP 5: Create API
app.post("/api/ask", async (req, res) => {
    try {

        const {message}= req.body;

        if(!message){
            return res.status(400).json({
                error:"Message is required"
            });
        }

        // Give the question to our agent
        const result= await agent.invoke({
             messages:[
                 {
                    role: "user",
                    content: message
                }
            ]
        });

          // Get the final answer
        const finalMessage = result.messages.at(-1);

        res.json({
            // answer: finalMessage.text
            answer: finalMessage.content

        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: error.message
        });
    }
})

// STEP 6: Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});