# AI Assistant – Gemini + LangChain Tool Calling

A simple AI-powered assistant built using **Node.js, Express.js, Google Gemini API, and LangChain**.

This project demonstrates how an LLM can understand user queries, select appropriate tools, execute external API functions, and generate human-readable responses.

## Features

- **AI Tool Calling:** Gemini decides which tool to execute based on the user's query.
- **Weather Information:** Get current weather information for a city using the Open-Meteo API.
- **Currency Conversion:** Convert currencies using the Frankfurter API.
- **LangChain Agent:** Uses LangChain's `createAgent()` to manage tool execution.
- **Input Validation:** Uses Zod to define and validate tool parameters.
- **REST API:** Provides an Express.js endpoint to interact with the AI assistant.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API |
| Google Gemini | Large Language Model (LLM) |
| LangChain | Agent and tool orchestration |
| Zod | Input schema validation |
| Open-Meteo API | Weather information |
| Frankfurter API | Currency exchange rates |

## Project Structure

```text
project/
│
├── weather.js
├── currency-convert.js
├── server.js
├── .env
├── .gitignore
└── package.json
```

## How It Works

1. User sends a question through the REST API.
2. Gemini understands the user's intent.
3. The LangChain agent determines which tool is required.
4. The selected tool executes its corresponding API function.
5. The external API returns the requested information.
6. LangChain provides the tool result back to Gemini.
7. Gemini generates a final response for the user.

### Architecture

```text
             User
               |
               v
        Express API
               |
               v
          LangChain Agent
               |
               v
          Google Gemini
               |
        Selects a Tool
               |
        +------+------+
        |             |
        v             v
   Weather Tool   Currency Tool
        |             |
        v             v
   Open-Meteo     Frankfurter
        |             |
        +------+------+
               |
               v
       Tool Execution Result
               |
               v
          Google Gemini
               |
               v
         Final Response
               |
               v
             User
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <project-folder>
```

### 2. Install Dependencies

```bash
npm install
```

Required packages:

```bash
npm install express dotenv zod
npm install langchain @langchain/google @langchain/core
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
```

Get your Gemini API key from:

https://aistudio.google.com/apikey

### 4. Start the Server

```bash
node server.js
```

Server will run at:

```text
http://localhost:5000
```

## API Endpoint

### POST – Ask AI Assistant

```text
http://localhost:5000/api/ask
```

**Request Body – Weather**

```json
{
  "message": "What is the current weather in Indore?"
}
```

**Request Body – Currency Conversion**

```json
{
  "message": "Convert 100 USD into INR"
}
```

**Example Response**

```json
{
  "answer": "100 USD is approximately 8500 INR."
}
```

*Note: The response above is illustrative. Actual results depend on live API data.*

## Tools Implemented

### 1. get_weather

- Accepts a city name.
- Uses the Open-Meteo Geocoding API to find city coordinates.
- Fetches current temperature and humidity.
- Returns weather information.

### 2. convert_currency

- Accepts source currency, target currency, and amount.
- Uses the Frankfurter API to retrieve exchange rates.
- Calculates and returns the converted amount.

## LangChain Concepts Learned

- Connecting Google Gemini with LangChain.
- Creating tools using `tool()`.
- Defining tool schemas using Zod.
- Creating AI agents using `createAgent()`.
- Registering multiple tools with an agent.
- Executing tools based on user intent.
- Managing tool execution and final AI responses using `agent.invoke()`.

## Learning Outcomes

Through this project, I learned how to connect an LLM with external APIs using Tool Calling and how LangChain simplifies agent and tool orchestration.

**Note:** This project currently implements Tool Calling. Semantic Search, Embeddings, Vector Stores, Retrievers, and RAG are not implemented yet.

## Future Improvements

- Implement Semantic Search.
- Learn Embeddings and Vector Databases.
- Implement RAG (Retrieval-Augmented Generation).
- Add conversation history and memory.
- Implement streaming AI responses.
- Explore LangGraph for advanced AI workflows.

---

**Author:** Sonu Kumar Singh