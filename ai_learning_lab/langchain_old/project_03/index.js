import dotenv from "dotenv";
import { ChatGoogle } from "@langchain/google";
import {z} from "zod";

dotenv.config();

// 1. Load model
const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

// 2. Define expected output structure
const jobSchema=z.object({
    jobTitle:z.string(),
    eperience:z.string(),
    skills:z.array(z.string()),
    location:z.string()
});

// 3. Create structured model
const structuredModel = model.withStructuredOutput(jobSchema);

// 4. Give input
const resposne = await structuredModel.invoke(
    "We need a Full Stack Developer with 3 years experience. " +
    "Required skills are React, Node.js and MongoDB. " +
    "Location is Indore."
)


// 5. Print result
console.log(resposne);