const fs = require("fs");
const path = require("path");

const structure = {
    "01-langchain-fundamentals": [
        ["01-introduction", "introduction.js"],
        ["02-llm-vs-chat-model", "llm-vs-chat-model.js"],
        ["03-model-invocation", "model-invocation.js"],
        ["04-model-configuration", "model-config.js"],
        ["05-messages", "messages.js"]
    ],

    "02-prompt-engineering": [
        ["01-prompt-templates", "prompt-template.js"],
        ["02-chat-prompt-templates", "chat-prompt.js"],
        ["03-message-placeholders", "placeholders.js"],
        ["04-structured-output", "structured-output.js"],
        ["05-output-parsers", "output-parsers.js"]
    ],

    "03-lcel-and-runnables": [
        ["01-lcel-introduction", "lcel.js"],
        ["02-runnable-sequence", "sequence.js"],
        ["03-runnable-parallel", "parallel.js"],
        ["04-runnable-passthrough", "passthrough.js"],
        ["05-runnable-branch", "branch.js"],
        ["06-batch-stream-retry", "batch-stream-retry.js"],
        ["07-custom-runnables", "custom-runnable.js"]
    ],

    "04-models-tools-and-agents": [
        ["01-model-bindings", "model-bindings.js"],
        ["02-tool-calling", "tool-calling.js"],
        ["03-zod-validation", "zod-validation.js"],
        ["04-create-agent", "create-agent.js"],
        ["05-agent-execution", "agent-execution.js"],
        ["06-agent-memory", "agent-memory.js"],
        ["07-mcp-integration", "mcp-integration.js"]
    ],

    "05-document-processing": [
        ["01-document-loaders", "document-loaders.js"],
        ["02-pdf-loader", "pdf-loader.js"],
        ["03-text-splitters", "text-splitters.js"],
        ["04-recursive-character-splitter", "recursive-splitter.js"],
        ["05-document-metadata", "metadata.js"]
    ],

    "06-embeddings-and-vector-stores": [
        ["01-embeddings", "embeddings.js"],
        ["02-similarity-search", "similarity-search.js"],
        ["03-vector-stores", "vector-stores.js"],
        ["04-chroma", "chroma.js"],
        ["05-pinecone", "pinecone.js"],
        ["06-metadata-filtering", "metadata-filtering.js"]
    ],

    "07-retrieval-and-rag": [
        ["01-retrievers", "retrievers.js"],
        ["02-retrieval-strategies", "retrieval-strategies.js"],
        ["03-rag-fundamentals", "basic-rag.js"],
        ["04-conversational-rag", "conversational-rag.js"],
        ["05-source-citations", "source-citations.js"],
        ["06-rag-agent", "rag-agent.js"]
    ],

    "08-advanced-rag": [
        ["01-query-transformation", "query-transformation.js"],
        ["02-multi-query-retrieval", "multi-query.js"],
        ["03-hybrid-search", "hybrid-search.js"],
        ["04-reranking", "reranking.js"],
        ["05-parent-child-retrieval", "parent-child.js"],
        ["06-rag-evaluation", "rag-evaluation.js"]
    ],

    "09-langgraph": [
        ["01-langgraph-introduction", "introduction.js"],
        ["02-state-and-state-schema", "state.js"],
        ["03-nodes-and-edges", "nodes-edges.js"],
        ["04-conditional-edges", "conditional-edges.js"],
        ["05-checkpointing", "checkpointing.js"],
        ["06-human-in-the-loop", "human-in-the-loop.js"],
        ["07-multi-agent-workflows", "multi-agent.js"],
        ["08-langgraph-memory", "memory.js"]
    ],

    "10-production-and-projects": [
        ["01-langsmith", "tracing.js"],
        ["02-debugging-and-monitoring", "monitoring.js"],
        ["03-testing-and-evaluation", "evaluation.js"],
        ["04-security-and-guardrails", "guardrails.js"],
        ["05-express-api-integration", "server.js"],
        ["06-final-project", null]
    ]
};

// Current project directory
const root = __dirname;

// Create file only if it does not already exist
function createFile(filePath, content = "") {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, content);
        console.log("Created:", filePath);
    }
}

// Create root files
createFile(path.join(root, "README.md"), "# LangChain Learning\n");
createFile(path.join(root, ".gitignore"), "node_modules/\n.env\n");
createFile(path.join(root, ".env.example"), "GEMINI_API_KEY=\n");

// Create package.json if it does not exist
createFile(
    path.join(root, "package.json"),
    JSON.stringify({
        name: "langchain-learning",
        version: "1.0.0",
        type: "module",
        private: true
    }, null, 2)
);

// Create all learning folders and files
for (const [section, lessons] of Object.entries(structure)) {
    for (const [folder, jsFile] of lessons) {
        const folderPath = path.join(root, section, folder);

        fs.mkdirSync(folderPath, { recursive: true });

        createFile(path.join(folderPath, "README.md"));

        if (jsFile) {
            createFile(path.join(folderPath, jsFile));
        }
    }
}

// Create final project src folder
const srcPath = path.join(
    root,
    "10-production-and-projects",
    "06-final-project",
    "src"
);

fs.mkdirSync(srcPath, { recursive: true });
createFile(path.join(srcPath, ".gitkeep"));

console.log("Complete LangChain structure created!");