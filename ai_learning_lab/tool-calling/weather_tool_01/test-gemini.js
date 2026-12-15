import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const response = await ai.models.generateContent({
  //model: "gemini-2.5-flash",//not working
 model: "gemini-3.5-flash-lite", //workng
  contents: "Say hello in one sentence."
});

console.log(response.text);