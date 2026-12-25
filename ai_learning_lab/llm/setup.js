
import fs from "node:fs";
import path from "node:path";

// Root directory
const rootDir = process.cwd();

// Folder structure
const structure = {
  "01-llm-fundamentals": [
    "01-introduction-to-ai",
    "02-machine-learning-vs-deep-learning",
    "03-generative-ai",
    "04-what-is-an-llm",
    "05-foundation-models",
    "06-open-source-vs-closed-source",
    "07-llm-model-parameters"
  ],
  "02-neural-network-fundamentals": [
    "01-neural-networks",
    "02-neurons-weights-biases",
    "03-activation-functions",
    "04-forward-propagation",
    "05-backpropagation",
    "06-loss-functions",
    "07-gradient-descent",
    "08-tensors-vectors-matrices",
    "09-probability-and-softmax"
  ],
  "03-tokenization-and-embeddings": [
    "01-text-processing",
    "02-tokenization",
    "03-bpe-tokenization",
    "04-wordpiece-and-sentencepiece",
    "05-special-tokens",
    "06-word-embeddings",
    "07-vector-embeddings",
    "08-cosine-similarity",
    "09-semantic-similarity"
  ],
  "04-transformer-architecture": [
    "01-introduction-to-transformers",
    "02-encoder-and-decoder",
    "03-self-attention",
    "04-query-key-value",
    "05-scaled-dot-product-attention",
    "06-multi-head-attention",
    "07-positional-encoding",
    "08-feed-forward-network",
    "09-layer-normalization",
    "10-residual-connections",
    "11-causal-masking"
  ],
  "05-llm-training-and-fine-tuning": [
    "01-llm-training",
    "02-pre-training",
    "03-next-token-prediction",
    "04-language-modeling",
    "05-training-vs-inference",
    "06-fine-tuning",
    "07-supervised-fine-tuning",
    "08-instruction-tuning",
    "09-rlhf-and-dpo",
    "10-lora-and-qlora"
  ],
  "06-llm-inference-and-optimization": [
    "01-text-generation",
    "02-autoregressive-generation",
    "03-temperature",
    "04-top-k-and-top-p",
    "05-greedy-and-beam-search",
    "06-context-window",
    "07-kv-cache",
    "08-model-quantization",
    "09-batch-inference",
    "10-streaming-responses"
  ],
  "07-prompt-engineering-and-api": [
    "01-prompt-engineering",
    "02-zero-one-few-shot-prompting",
    "03-system-and-user-prompts",
    "04-context-injection",
    "05-structured-output",
    "06-function-and-tool-calling",
    "07-multi-turn-conversations",
    "08-gemini-api-integration",
    "09-api-error-handling"
  ],
  "08-rag-and-vector-databases": [
    "01-introduction-to-rag",
    "02-document-loading",
    "03-text-chunking",
    "04-embedding-generation",
    "05-vector-databases",
    "06-similarity-search",
    "07-hybrid-search-and-reranking",
    "08-rag-pipeline",
    "09-llm-memory"
  ],
  "09-advanced-llm-and-production": [
    "01-hallucinations",
    "02-guardrails",
    "03-prompt-injection",
    "04-llm-evaluation",
    "05-llm-observability",
    "06-token-and-cost-optimization",
    "07-local-llms-and-ollama",
    "08-hugging-face",
    "09-vllm-and-model-serving",
    "10-llm-deployment"
  ],
  "10-llm-projects": [
    "01-ai-chatbot",
    "02-ai-text-summarizer",
    "03-ai-resume-analyzer",
    "04-rag-document-assistant"
  ]
};

// File names for each topic
const codeFiles = {
  "01-llm-fundamentals": [
    "introduction.js", "comparison.js", "generative-ai.js",
    "llm-basics.js", "foundation-models.js",
    "model-comparison.js", "model-parameters.js"
  ],
  "02-neural-network-fundamentals": [
    "neural-network.js", "weights-biases.js",
    "activation-functions.js", "forward-propagation.js",
    "backpropagation.js", "loss-functions.js",
    "gradient-descent.js", "mathematical-operations.js", "softmax.js"
  ],
  "03-tokenization-and-embeddings": [
    "text-processing.js", "tokenization.js", "bpe.js",
    "tokenizers.js", "special-tokens.js",
    "word-embeddings.js", "embeddings.js",
    "cosine-similarity.js", "semantic-similarity.js"
  ],
  "04-transformer-architecture": [
    "transformers.js", "encoder-decoder.js", "self-attention.js",
    "qkv.js", "scaled-dot-product.js", "multi-head-attention.js",
    "positional-encoding.js", "feed-forward.js",
    "layer-normalization.js", "residual-connections.js",
    "causal-masking.js"
  ],
  "05-llm-training-and-fine-tuning": [
    "training.js", "pre-training.js", "next-token-prediction.js",
    "language-modeling.js", "training-inference.js",
    "fine-tuning.js", "sft.js", "instruction-tuning.js",
    "alignment.js", "lora.js"
  ],
  "06-llm-inference-and-optimization": [
    "text-generation.js", "autoregressive.js", "temperature.js",
    "sampling.js", "decoding.js", "context-window.js",
    "kv-cache.js", "quantization.js", "batch-inference.js",
    "streaming.js"
  ],
  "07-prompt-engineering-and-api": [
    "prompt-engineering.js", "prompting-techniques.js",
    "system-user-prompts.js", "context-injection.js",
    "structured-output.js", "tool-calling.js",
    "conversations.js", "gemini-api.js", "error-handling.js"
  ],
  "08-rag-and-vector-databases": [
    "rag-introduction.js", "document-loading.js", "chunking.js",
    "embedding-generation.js", "vector-database.js",
    "similarity-search.js", "retrieval.js", "rag-pipeline.js",
    "memory.js"
  ],
  "09-advanced-llm-and-production": [
    "hallucinations.js", "guardrails.js", "prompt-injection.js",
    "evaluation.js", "observability.js", "cost-optimization.js",
    "ollama.js", "hugging-face.js", "model-serving.js",
    "deployment.js"
  ],
  "10-llm-projects": [
    "chatbot.js", "summarizer.js",
    "resume-analyzer.js", "document-assistant.js"
  ]
};

// Create root files
const rootFiles = [
  "README.md",
  "package.json",
  ".env.example",
  ".gitignore"
];

rootFiles.forEach((file) => {
  const filePath = path.join(rootDir, file);

  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "");
  }
});

// Create all folders and files
for (const [mainFolder, subFolders] of Object.entries(structure)) {
  subFolders.forEach((subFolder, index) => {
    const folderPath = path.join(rootDir, mainFolder, subFolder);

    // Create topic folder
    fs.mkdirSync(folderPath, { recursive: true });

    // Create README.md
    fs.writeFileSync(
      path.join(folderPath, "README.md"),
      "",
      { flag: "wx" }
    );

    // Create JavaScript file
    const jsFile = codeFiles[mainFolder][index];

    fs.writeFileSync(
      path.join(folderPath, jsFile),
      "// Add your practical code here\n",
      { flag: "wx" }
    );

    // Create .gitkeep
    fs.writeFileSync(
      path.join(folderPath, ".gitkeep"),
      "",
      { flag: "wx" }
    );

    console.log(`Created: ${mainFolder}/${subFolder}`);
  });
}

console.log("\nLLM repository structure created successfully!");
