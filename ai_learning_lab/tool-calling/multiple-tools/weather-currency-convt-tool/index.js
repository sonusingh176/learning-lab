import express from "express";
import dotenv from "dotenv";

import { convertCurrency } from "./currency-convert.js";
import { getWeather } from "./weather.js";

import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

// STEP 1: Connect with Gemini
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
})


//STEP 2: define tool or Tell Gemini which tools are available
const tools = [
    {
        type: "function",
        name: "convert_currency",
        description: "Convert an amount from one currency to another.",
        // defer_loading: true,
        parameters: {
            type: "object",
            properties: {
                amount: { type: "number" },
                from_currency: { type: "string" },
                to_currency: { type: "string" },
            },
            required: ["amount", "from_currency", "to_currency"],
        },
    },
    {
        type: "function",
        name: "get_weather",
        description: "Get current weather of a city",
        //  defer_loading: true,
        parameters: {
            type: "object",
            properties: {
                city: { type: "string" }
            },
            required: ["city"]
        }
    }
]



// STEP 3: Create an API endpoint

app.post("/api/ask", async (req, res) => {
    try {
        const { message } = req.body;

        // STEP 4: Send user's question to Gemini
        let interaction = await ai.interactions.create({
            model: "gemini-3.5-flash-lite",
            input: message,
            tools: tools
        });

        // STEP 5: Check whether Gemini wants to call a function
        const toolResults = [];

        for (const step of interaction.steps ?? []) {

            if (step.type === "function_call") {
                let result;

                // STEP 6: Execute the requested function
                if (step.name === "get_weather") {
                    result = await getWeather(step.arguments.city);
                }

                if (step.name === "convert_currency") {
                    result = await convertCurrency({
                        from: step.arguments.from_currency,
                        to: step.arguments.to_currency,
                        amount: step.arguments.amount
                    });
                }

                // STEP 7: Keep the function result
                toolResults.push({
                    type: "function_result",
                    name: step.name,
                    call_id: step.id,
                    result: result
                });

            }
        }

        // STEP 8: Send function results back to Gemini
        if (toolResults.length > 0) {
        interaction = await ai.interactions.create({
            model: "gemini-3.5-flash-lite",
            previous_interaction_id: interaction.id,
            input: toolResults
        });
        }

        // STEP 9: Send Gemini's final answer to the user
        res.json({
        answer: interaction.output_text
        });




    } catch (error) {
        console.log(error);

        res.status(500).json({
        error: error.message
        });
    }
})


// Start server
app.listen(5000, () => {
    console.log("server running on port 5000");
})