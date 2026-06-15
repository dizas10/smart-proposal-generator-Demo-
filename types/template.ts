export type TemplateCategory =
  | "all"
  | "marketing"
  | "freelance"
  | "web_development"
  | "legal"
  | "consulting"
  | "general";

export interface Template {
  id: string;
  title: string;
  description: string;
  category: Exclude<TemplateCategory, "all">;
  sectionCount: number;
  isDefault?: boolean;
  lastUsed: string | null; // null = never used
  usageLabel: string;
}