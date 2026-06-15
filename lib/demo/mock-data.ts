/**
 * Mock data for the CodeCanyon demo mode.
 * All data is pure TypeScript — no DB imports, no async.
 * Matches the exact shapes expected by existing UI components.
 */

import type { Proposal, ProposalStatus } from "@/types/proposal";
import type { Template } from "@/types/template";

// ──────────────────────────────────────────────
// Organization
// ──────────────────────────────────────────────

export interface DemoOrganization {
  id: string;
  name: string;
  tagline: string;
  description: string;
  services: string[];
  website: string;
  primaryColor: string;
  logoUrl: string | null;
}

export const demoOrganization: DemoOrganization = {
  id: "demo-org-001",
  name: "Acme Digital Agency",
  tagline: "We build brands that matter.",
  description:
    "A full-service digital agency specializing in brand strategy, web development, and growth marketing. We help startups and enterprises create meaningful digital experiences.",
  services: [
    "Brand Strategy",
    "Web Development",
    "UI/UX Design",
    "SEO & Content Marketing",
    "Social Media Management",
    "Paid Advertising",
  ],
  website: "https://acme-digital.example.com",
  primaryColor: "#003ec7",
  logoUrl: null,
};

// ──────────────────────────────────────────────
// Proposals
// ──────────────────────────────────────────────

export const demoProposals: Proposal[] = [
  {
    id: "demo-prop-001",
    initials: "AT",
    clientName: "Alex Thompson",
    companyName: "Lumina Creative Agency",
    projectTitle: "Q3 Marketing Strategy 2024",
    status: "won" as ProposalStatus,
    date: "Oct 12, 2023",
    updatedDate: "Updated 2h ago",
  },
  {
    id: "demo-prop-002",
    initials: "SC",
    clientName: "Sarah Chen",
    companyName: "Aero Dynamics Inc",
    projectTitle: "Website Redesign Proposal",
    status: "sent" as ProposalStatus,
    date: "Oct 14, 2023",
    updatedDate: "Updated 1d ago",
  },
  {
    id: "demo-prop-003",
    initials: "MR",
    clientName: "Michael Rossi",
    companyName: "Velo Global",
    projectTitle: "Custom CRM Implementation",
    status: "generated" as ProposalStatus,
    date: "Oct 15, 2023",
    updatedDate: "Updated 4h ago",
  },
  {
    id: "demo-prop-004",
    initials: "EW",
    clientName: "Emily Watson",
    companyName: "Bluebird Fintech",
    projectTitle: "Brand Identity Overhaul",
    status: "edited" as ProposalStatus,
    date: "Oct 16, 2023",
    updatedDate: "Updated 5m ago",
  },
  {
    id: "demo-prop-005",
    initials: "JB",
    clientName: "Jordan Blake",
    companyName: "Spark Logistics",
    projectTitle: "Mobile App Development",
    status: "lost" as ProposalStatus,
    date: "Oct 08, 2023",
    updatedDate: "Closed 1w ago",
  },
  {
    id: "demo-prop-006",
    initials: "LP",
    clientName: "Lisa Park",
    companyName: "NovaTech Solutions",
    projectTitle: "SEO & Content Strategy",
    status: "intake_received" as ProposalStatus,
    date: "Oct 17, 2023",
    updatedDate: "Updated 30m ago",
  },
];

// ──────────────────────────────────────────────
// Templates
// ──────────────────────────────────────────────

export const demoTemplates: Template[] = [
  {
    id: "demo-tpl-001",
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
    id: "demo-tpl-002",
    title: "Freelance Design Proposal",
    description:
      "Optimized for creative agencies and independent designers focusing on brand identity and visual communication",
    category: "freelance",
    sectionCount: 6,
    lastUsed: "5",
    usageLabel: "Last used 5d ago",
  },
  {
    id: "demo-tpl-003",
    title: "SaaS Development Agreement",
    description:
      "Detailed technical specification structures, deployment roadmaps, and milestone-based delivery plans",
    category: "web_development",
    sectionCount: 12,
    lastUsed: null,
    usageLabel: "Never used",
  },
  {
    id: "demo-tpl-004",
    title: "Legal Service Contract",
    description:
      "Standardized engagement terms, confidentiality agreements, and fee structures for legal consultancy",
    category: "legal",
    sectionCount: 10,
    lastUsed: "7",
    usageLabel: "Last used 1w ago",
  },
  {
    id: "demo-tpl-005",
    title: "Business Strategy Review",
    description:
      "Focused on market analysis, SWOT evaluations, and long-term growth roadmaps",
    category: "consulting",
    sectionCount: 9,
    lastUsed: "3",
    usageLabel: "Last used 3d ago",
  },
];

// ──────────────────────────────────────────────
// Dashboard Stats
// ──────────────────────────────────────────────

export interface DemoStats {
  totalProposals: number;
  thisMonth: number;
  pendingIntake: number;
  conversionRate: number;
}

export const demoStats: DemoStats = {
  totalProposals: 24,
  thisMonth: 6,
  pendingIntake: 3,
  conversionRate: 68,
};

// ──────────────────────────────────────────────
// Recent Activity
// ──────────────────────────────────────────────

export interface DemoActivity {
  id: string;
  type: "proposal_created" | "proposal_sent" | "proposal_won" | "proposal_generated" | "document_uploaded" | "template_created";
  description: string;
  timestamp: string;
  relativeTime: string;
}

export const demoActivities: DemoActivity[] = [
  {
    id: "act-001",
    type: "proposal_won",
    description: "Alex Thompson's proposal marked as Won",
    timestamp: "2024-10-12T14:30:00Z",
    relativeTime: "2 hours ago",
  },
  {
    id: "act-002",
    type: "proposal_generated",
    description: "AI generated proposal for Michael Rossi",
    timestamp: "2024-10-12T10:15:00Z",
    relativeTime: "4 hours ago",
  },
  {
    id: "act-003",
    type: "proposal_sent",
    description: "Proposal sent to Sarah Chen",
    timestamp: "2024-10-11T16:45:00Z",
    relativeTime: "1 day ago",
  },
  {
    id: "act-004",
    type: "proposal_created",
    description: "New intake received from Lisa Park",
    timestamp: "2024-10-11T09:20:00Z",
    relativeTime: "1 day ago",
  },
  {
    id: "act-005",
    type: "document_uploaded",
    description: "Brand guidelines PDF uploaded to Knowledge Base",
    timestamp: "2024-10-10T13:00:00Z",
    relativeTime: "3 days ago",
  },
  {
    id: "act-006",
    type: "template_created",
    description: "New template 'Legal Service Contract' created",
    timestamp: "2024-10-09T11:30:00Z",
    relativeTime: "4 days ago",
  },
];

// ──────────────────────────────────────────────
// Documents (Knowledge Base)
// ──────────────────────────────────────────────

// Define locally to match the component's DocumentRow interface
export interface DemoDocument {
  id: string;
  type: "pdf" | "docx" | "txt";
  name: string;
  category: string;
  dateUploaded: string;
  size: string;
  categoryBadge: string;
  categoryLabel: string;
}

export const demoDocuments: DemoDocument[] = [
  {
    id: "demo-doc-001",
    name: "ClientBrand_PitchDeck_2024.pdf",
    type: "pdf",
    size: "4.2 MB",
    category: "brand_guidelines",
    dateUploaded: "Oct 10, 2024",
    categoryBadge: "brand_guidelines",
    categoryLabel: "Brand Guidelines",
  },
  {
    id: "demo-doc-002",
    name: "Q3_CaseStudy_AcmeCorp.pdf",
    type: "pdf",
    size: "2.8 MB",
    category: "case_studies",
    dateUploaded: "Oct 8, 2024",
    categoryBadge: "case_studies",
    categoryLabel: "Case Study",
  },
  {
    id: "demo-doc-003",
    name: "Pricing_Structure_2024.xlsx",
    type: "pdf",
    size: "1.1 MB",
    category: "pricing",
    dateUploaded: "Oct 5, 2024",
    categoryBadge: "pricing",
    categoryLabel: "Pricing",
  },
  {
    id: "demo-doc-004",
    name: "Past_Proposal_WebDev_2023.pdf",
    type: "pdf",
    size: "5.6 MB",
    category: "past_proposals",
    dateUploaded: "Sep 28, 2024",
    categoryBadge: "past_proposals",
    categoryLabel: "Past Proposal",
  },
];

// ──────────────────────────────────────────────
// AI Settings
// ──────────────────────────────────────────────

export interface DemoAiSettings {
  provider: string;
  apiKey: string;
  defaultModel: string;
  baseUrl: string;
}

export const demoAiSettings: DemoAiSettings = {
  provider: "openai",
  apiKey: "sk-••••••••••••••••",
  defaultModel: "gpt-4o",
  baseUrl: "",
};

// ──────────────────────────────────────────────
// Proposal Detail (for demo/[id] page)
// ──────────────────────────────────────────────

export interface DemoProposalDetail {
  id: string;
  initials: string;
  clientName: string;
  companyName: string;
  projectTitle: string;
  status: ProposalStatus;
  createdAt: Date;
  updatedAt: Date;
  finalPdfUrl: string | null;
  intakeData: Record<string, unknown> | null;
  organizationId: string | null;
}

export function getDemoProposalDetail(id: string): DemoProposalDetail | null {
  const found = demoProposals.find((p) => p.id === id);
  if (!found) return null;

  return {
    id: found.id,
    initials: found.initials,
    clientName: found.clientName,
    companyName: found.companyName,
    projectTitle: found.projectTitle,
    status: found.status as ProposalStatus,
    createdAt: new Date("2024-10-01"),
    updatedAt: new Date(),
    finalPdfUrl: null,
    intakeData: {
      serviceCategory: "Marketing",
      projectDescription: "Full-service digital marketing campaign covering SEO, PPC, and social media.",
      budgetRange: "$10,000 — $25,000",
      startDate: "2024-11-01",
      duration: "3 months",
    },
    organizationId: "demo-org-001",
  };
}

// ──────────────────────────────────────────────
// Quick Actions
// ──────────────────────────────────────────────

export interface DemoQuickAction {
  id: string;
  label: string;
  description: string;
  icon: string;
  href: string;
}

export const demoQuickActions: DemoQuickAction[] = [
  {
    id: "qa-001",
    label: "New Proposal",
    description: "Create a new proposal from scratch",
    icon: "FileText",
    href: "/demo/proposals",
  },
  {
    id: "qa-002",
    label: "Upload Documents",
    description: "Add case studies & brand guidelines",
    icon: "Upload",
    href: "/demo/knowledge-base",
  },
  {
    id: "qa-003",
    label: "Browse Templates",
    description: "Choose from pre-built proposal templates",
    icon: "FileCode",
    href: "/demo/templates",
  },
];