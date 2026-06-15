// AI Generation types — Phase 28
// Schemas + types for the full proposal generation pipeline

import { z } from "zod";

// ──────────────────────────────────────────────
// Zod Schemas (used with generateObject)
// ──────────────────────────────────────────────

/** A single generated section */
export const AiGeneratedSectionSchema = z.object({
  title: z.string().describe("Section title (e.g. Executive Summary)"),
  content: z.string().describe("Section content as HTML with proper formatting"),
  order: z.number().optional().describe("Section ordering index — auto-assigned if absent"),
});

/** The full proposal output from AI */
export const AiProposalOutputSchema = z.object({
  projectTitle: z.string().describe("Refined project title based on intake data"),
  sections: z.array(AiGeneratedSectionSchema).min(1),
  executiveSummary: z
    .string()
    .describe("A 2-3 sentence executive summary for preview"),
});

export type AiGeneratedSection = z.infer<typeof AiGeneratedSectionSchema>;
export type AiProposalOutput = z.infer<typeof AiProposalOutputSchema>;

// ──────────────────────────────────────────────
// Input / Result types
// ──────────────────────────────────────────────

export interface GenerateProposalInput {
  proposalId: string;
  organizationId: string;
}

export interface GenerationTokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface GenerationMetadata {
  provider: string;
  model: string;
  latencyMs: number;
  tokenUsage: GenerationTokenUsage;
  ragSources: number;
}

export type GenerationErrorCode =
  | "no_ai_settings"
  | "invalid_api_key"
  | "rate_limited"
  | "model_error"
  | "network_error"
  | "invalid_status"
  | "unknown";

export interface GenerationResult {
  sections: AiGeneratedSection[];
  metadata: GenerationMetadata;
  error: string | null;
  errorCode: GenerationErrorCode | null;
}