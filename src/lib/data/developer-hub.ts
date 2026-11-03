// Curated by the RayneOps editorial team. Every source URL and license below was checked
// against the repository on the "lastVerified" date. Re-verify before each release.
// Do not add entries without checking the source yourself.

export type ToolCategory =
  | "Language models"
  | "Model tooling"
  | "Application frameworks"
  | "Data & backend"
  | "Speech & audio"
  | "Interfaces";

export interface DeveloperTool {
  slug: string;
  name: string;
  summary: string;
  category: ToolCategory;
  sourceUrl: string;
  license: string;
  lastVerified: string;
}

export const DEVELOPER_TOOL_CATEGORIES: ToolCategory[] = [
  "Language models",
  "Model tooling",
  "Application frameworks",
  "Data & backend",
  "Speech & audio",
  "Interfaces",
];

export const developerTools: DeveloperTool[] = [
  {
    slug: "ollama",
    name: "Ollama",
    summary: "Run open-weight language models locally through a simple command-line and HTTP interface.",
    category: "Language models",
    sourceUrl: "https://github.com/ollama/ollama",
    license: "MIT",
    lastVerified: "2026-11-03",
  },
  {
    slug: "llama-cpp",
    name: "llama.cpp",
    summary: "Efficient C/C++ inference for LLaMA-family and other GGUF-format models on consumer hardware.",
    category: "Language models",
    sourceUrl: "https://github.com/ggml-org/llama.cpp",
    license: "MIT",
    lastVerified: "2026-11-03",
  },
  {
    slug: "transformers",
    name: "Hugging Face Transformers",
    summary: "Library of pretrained model architectures for text, vision, audio, and multimodal tasks in PyTorch.",
    category: "Model tooling",
    sourceUrl: "https://github.com/huggingface/transformers",
    license: "Apache-2.0",
    lastVerified: "2026-11-03",
  },
  {
    slug: "langchain",
    name: "LangChain",
    summary: "Framework for building applications that combine language models with tools, retrieval, and agents.",
    category: "Application frameworks",
    sourceUrl: "https://github.com/langchain-ai/langchain",
    license: "MIT",
    lastVerified: "2026-11-03",
  },
  {
    slug: "gradio",
    name: "Gradio",
    summary: "Build and share web interfaces for machine-learning models with a few lines of Python.",
    category: "Interfaces",
    sourceUrl: "https://github.com/gradio-app/gradio",
    license: "Apache-2.0",
    lastVerified: "2026-11-03",
  },
  {
    slug: "whisper",
    name: "Whisper",
    summary: "Automatic speech recognition and translation models from OpenAI, usable locally.",
    category: "Speech & audio",
    sourceUrl: "https://github.com/openai/whisper",
    license: "MIT",
    lastVerified: "2026-11-03",
  },
  {
    slug: "supabase",
    name: "Supabase",
    summary: "Open-source Postgres platform with authentication, storage, and realtime APIs. Used by several RayneOps projects.",
    category: "Data & backend",
    sourceUrl: "https://github.com/supabase/supabase",
    license: "Apache-2.0",
    lastVerified: "2026-11-03",
  },
];

export function getDeveloperTool(slug: string) {
  return developerTools.find((tool) => tool.slug === slug);
}
