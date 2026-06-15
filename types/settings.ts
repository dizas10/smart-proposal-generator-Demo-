export type AiProvider = "openai" | "anthropic" | "groq" | "gemini" | "openrouter" | "deepseek" | "local_llm";

export interface AiProviderConfig {
  provider: AiProvider;
  apiKey: string;
  baseUrl: string;
  modelName: string;
  defaultModel: string;
}

export interface OrganizationSettings {
  name: string;
  subdomain: string;
}

export const PROVIDER_INFO: Record<AiProvider, { label: string; description: string; badge: string }> = {
  openai: {
    label: "OpenAI",
    description: "The industry standard for high-accuracy institutional reporting.",
    badge: "RECOMMENDED",
  },
  anthropic: {
    label: "Anthropic",
    description: "Claude models optimized for safety and long-form document context.",
    badge: "RECOMMENDED",
  },
  groq: {
    label: "Groq",
    description: "Ultra-fast LPU inference for real-time collaborative drafting.",
    badge: "FAST & AFFORDABLE",
  },
  gemini: {
    label: "Gemini",
    description: "Google's multimodal models built for speed and scalable reasoning.",
    badge: "RECOMMENDED",
  },
  openrouter: {
    label: "OpenRouter",
    description: "Unified API gateway to 200+ models from every major provider.",
    badge: "MULTI-MODEL",
  },
  deepseek: {
    label: "DeepSeek",
    description: "Cost-efficient reasoning models with competitive benchmark scores.",
    badge: "AFFORDABLE",
  },
  local_llm: {
    label: "Local LLM",
    description: "Connect to LM Studio or Ollama for air-gapped data privacy.",
    badge: "SELF-HOSTED",
  },
};

export const DEFAULT_MODELS: Record<AiProvider, string[]> = {
  openai: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo"],
  anthropic: ["claude-3.5-sonnet", "claude-3.5-haiku", "claude-3-opus"],
  groq: ["llama-3.3-70b-versatile", "mixtral-8x7b-32768", "gemma2-9b-it"],
  gemini: ["gemini-2.0-flash", "gemini-1.5-pro", "gemini-1.5-flash"],
  openrouter: ["openai/gpt-4o", "anthropic/claude-3.5-sonnet", "google/gemini-2.0-flash"],
  deepseek: ["deepseek-chat", "deepseek-reasoner"],
  local_llm: [],
};
