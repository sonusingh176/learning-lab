
# Introduction to LangChain

## What is LangChain?

LangChain is a framework used to build
applications powered by Large Language Models (LLMs).

It provides tools to connect models, prompts,
documents, databases, and external APIs.

## Why do we use LangChain?

- Connect different LLM providers.
- Create reusable prompts.
- Build AI chains.
- Implement tool calling.
- Build RAG applications.
- Create AI agents.

## Important Concepts

- LLM
- Chat Models
- Prompts
- Chains
- Tools
- Agents
- RAG

## Interview Questions and Answers

### Q1. What is LangChain?

LangChain is a framework for building
applications using Large Language Models.

### Q2. Why do we use LangChain?

We use LangChain to connect LLMs with
different tools, data sources, and APIs.

### Q3. Can we use LangChain with Google Gemini?

Yes. LangChain supports Google Gemini
through the @langchain/google package.

### Q4. What are the main components of LangChain?

Models, prompts, chains, tools, retrievers,
and agents.

### Q5. Can we build RAG applications using LangChain?

Yes. LangChain provides document loaders,
text splitters, embeddings, retrievers,
and vector store integrations.

## Practical Tasks

- [ ] Install LangChain packages.
- [ ] Connect Google Gemini.
- [ ] Send a question to Gemini.
- [ ] Print the response.


## About Built-In methods:
What is initChatModel in LangChain?


initChatModel() is a helper function in LangChain that allows you to initialize a chat model without importing a separate model class for every AI provider.

Normally, you initialize Gemini like this:
==============================================
```javascript
import { ChatGoogle } from "@langchain/google";

const model = new ChatGoogle({
    model: "gemini-3.5-flash-lite"
});
```
=============================================

With initChatModel, you can initialize the model using a common function.

The main benefit is that switching between AI providers becomes easier.
---------------------------------------------
<details>
<summary>📌 Click to see the code</summary>

```javascript
import { initChatModel } from "langchain";

const model = await initChatModel("gemini-3.5-flash-lite", {
    modelProvider: "google",
    temperature: 0
});

const response = await model.invoke("Explain Node.js");

console.log(response.content);
```

</details>
---------------------------------------------