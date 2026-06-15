import type { Template } from "@/types/template";

export const mockTemplates: Template[] = [
  {
    id: "tpl-001",
    title: "Strategic Marketing Plan",
    description:
      "A comprehensive framework for quarterly strategy, multi-channel growth",
    category: "marketing",
    sectionCount: 8,
    isDefault: true,
    lastUsed: "2",
    usageLabel: "Last used 2d ago",
  },
  {
    id: "tpl-002",
    title: "Freelance Design Proposal",
    description:
      "Optimized for creative agencies and independent designers focusing on brand identity and visual communication",
    category: "freelance",
    sectionCount: 6,
    lastUsed: "5",
    usageLabel: "Last used 5d ago",
  },
  {
    id: "tpl-003",
    title: "SaaS Development Agreement",
    description:
      "Detailed technical specification structures, deployment roadmaps, and milestone-based delivery plans",
    category: "web_development",
    sectionCount: 12,
    lastUsed: null,
    usageLabel: "Never used",
  },
  {
    id: "tpl-004",
    title: "Legal Service Contract",
    description:
      "Standardized engagement terms, confidentiality agreements, and fee structures for legal consultancy",
    category: "legal",
    sectionCount: 10,
    lastUsed: "7",
    usageLabel: "Last used 1w ago",
  },
  {
    id: "tpl-005",
    title: "Business Strategy Review",
    description:
      "Focused on market analysis, SWOT evaluations, and long-term growth roadmaps",
    category: "consulting",
    sectionCount: 9,
    lastUsed: "3",
    usageLabel: "Last used 3d ago",
  },
];

export const CATEGORY_LABELS: Record<string, string> = {
  all: "All",
  marketing: "Marketing",
  freelance: "Freelance",
  web_development: "Web Development",
  legal: "Legal",
  consulting: "Consulting",
  general: "General",
};

export const CATEGORY_OPTIONS = [
  { value: "all", label: "All" },
  { value: "marketing", label: "Marketing" },
  { value: "freelance", label: "Freelance" },
  { value: "web_development", label: "Web Development" },
  { value: "legal", label: "Legal" },
  { value: "consulting", label: "Consulting" },
  { value: "general", label: "General" },
] as const;