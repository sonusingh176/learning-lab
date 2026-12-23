
import dotenv from "dotenv";
import { ChatGoogle } from "@langchain/google";
import {
  StringOutputParser,
  JsonOutputParser,
} from "@langchain/core/output_parsers";
import { z } from "zod";

dotenv.config();

// 1. Load model
const model = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});

// Common input
const input =
  "We need a Full Stack Developer with 3 years experience. " +
  "Required skills are React, Node.js and MongoDB. " +
  "Location is Indore.";


// =====================================
// 2. StringOutputParser
// =====================================

const stringParser = new StringOutputParser();

const stringChain = model.pipe(stringParser);

const stringResponse = await stringChain.invoke(input);

console.log("\n--- StringOutputParser ---");
console.log(stringResponse);
console.log(typeof stringResponse);


// =====================================
// 3. JsonOutputParser
// =====================================

const jsonParser = new JsonOutputParser();

const jsonChain = model.pipe(jsonParser);

const jsonResponse = await jsonChain.invoke(
  input +
  "\nReturn the result as JSON with these fields: " +
  "jobTitle, experience, skills, location."
);

console.log("\n--- JsonOutputParser ---");
console.log(jsonResponse);
console.log(jsonResponse.jobTitle);


// =====================================
// 4. Structured Output with Zod
// =====================================

const jobSchema = z.object({
  jobTitle: z.string(),
  experience: z.string(),
  skills: z.array(z.string()),
  location: z.string(),
});

const structuredModel = model.withStructuredOutput(jobSchema);

const structuredResponse = await structuredModel.invoke(input);

console.log("\n--- Structured Output ---");
console.log(structuredResponse);


// =====================================
// 5. Validate and Handle Response
// =====================================

const result = jobSchema.safeParse(structuredResponse);

console.log("\n--- Validation ---");

if (result.success) {
  console.log("Valid data:", result.data);
  console.log("Job Title:", result.data.jobTitle);
  console.log("Skills:", result.data.skills);
} else {
  console.log("Validation failed:", result.error.issues);
}
