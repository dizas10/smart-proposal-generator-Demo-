// Proposal-related types
// Implemented in Phase (Proposal Layer)

import { z } from "zod";

// ---- Section Types for Editor ----

export interface ProposalSection {
  id: string;
  title: string;
  content: string;
  order: number;
  /** Visual state: "collapsed" | "active" */
  state: "collapsed" | "active";
}

export const DEFAULT_SECTIONS: ProposalSection[] = [
  {
    id: "sec-exec",
    title: "Executive Summary",
    content:
      "Our Q3 Cloud Migration Strategy outlines the transitional roadmap from on-premise legacy systems to a high-availability AWS architecture. This initiative aims to reduce operational overhead by 40% while increasing system reliability and disaster recovery capabilities. The following document details the infrastructure audit findings, the three-phase migration timeline, and",
    order: 0,
    state: "active",
  },
  {
    id: "sec-infra",
    title: "Current Infrastructure",
    content: "",
    order: 1,
    state: "collapsed",
  },
  {
    id: "sec-roadmap",
    title: "Migration Roadmap",
    content: "",
    order: 2,
    state: "collapsed",
  },
  {
    id: "sec-risk",
    title: "Risk Mitigation",
    content: "",
    order: 3,
    state: "collapsed",
  },
  {
    id: "sec-budget",
    title: "Budget & ROI",
    content: "",
    order: 4,
    state: "collapsed",
  },
  {
    id: "sec-timeline",
    title: "Timeline",
    content: "",
    order: 5,
    state: "collapsed",
  },
];

// ---- Reusable Table Types ----

export type ProposalStatus =
  | "intake_received"
  | "draft"
  | "generated"
  | "edited"
  | "sent"
  | "won"
  | "lost";

export interface Proposal {
  id: string;
  initials: string;
  clientName: string;
  companyName: string;
  projectTitle: string;
  status: ProposalStatus;
  date: string;
  updatedDate: string;
  intakeData?: Record<string, unknown> | null;
  templateId?: string | null;
  finalPdfUrl?: string | null;
}

/** Full DB row shape returned from getProposals query */
export interface ProposalRow {
  id: string;
  organizationId: string | null;
  clientName: string;
  companyName: string | null;
  projectTitle: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Human-friendly relative time */
export function timeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** Map a DB proposal row to the table display shape (Proposal interface) */
export function mapDbRowToProposal(row: {
  id: string;
  clientName: string;
  companyName: string | null;
  projectTitle: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  intakeData?: unknown;
}) {
  const nameParts = row.clientName.split(" ");
  const initials =
    nameParts.length > 1
      ? `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`
      : nameParts[0]?.slice(0, 2) || "??";

  return {
    id: row.id,
    initials: initials.toUpperCase(),
    clientName: row.clientName,
    companyName: row.companyName || "",
    projectTitle: row.projectTitle,
    status: row.status,
    date: row.createdAt.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    updatedDate: `Updated ${timeAgo(row.updatedAt)}`,
    intakeData: (row.intakeData ?? null) as Record<string, unknown> | null,
    templateId: (row as any).templateId ?? null,
    finalPdfUrl: (row as any).finalPdfUrl ?? null,
  };
}

// ---- Shared Intake Schema (used by Dashboard Dialog + Widget + Future) ----

// Step 1: Basic Information
export const basicInfoSchema = z.object({
  projectTitle: z.string().min(1, "Project title is required"),
  clientName: z.string().min(1, "Client name is required"),
  companyName: z.string().min(1, "Company name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
});

// Step 2: Project Details
export const projectDetailsSchema = z.object({
  serviceCategory: z.string().min(1, "Service category is required"),
  serviceType: z.string().optional(),
  projectGoals: z.array(z.string()).min(1, "Select at least one goal"),
  projectDescription: z.string().min(1, "Project description is required"),
});

// Step 3: Budget & Timeline
export const budgetTimelineSchema = z.object({
  budgetRange: z.string().min(1, "Budget range is required"),
  startDate: z.string().min(1, "Start date is required"),
  duration: z.string().min(1, "Project duration is required"),
  budgetNotes: z.string().optional(),
});

/** Full intake schema combining all steps */
export const fullIntakeSchema = basicInfoSchema
  .merge(projectDetailsSchema)
  .merge(budgetTimelineSchema);

export type BasicInfoData = z.infer<typeof basicInfoSchema>;
export type ProjectDetailsData = z.infer<typeof projectDetailsSchema>;
export type BudgetTimelineData = z.infer<typeof budgetTimelineSchema>;
export type FullIntakeData = z.infer<typeof fullIntakeSchema>;

// ---- Constants for select options ----

/** Generic service categories — niche-agnostic for all business types */
export const SERVICE_CATEGORIES = [
  "Web Development",
  "Design & Creative",
  "Marketing",
  "Business Consulting",
  "Legal Services",
  "Software & IT",
  "Other",
] as const;

/** Generic project goals — applicable across industries */
export const PROJECT_GOALS = [
  "Increase Revenue",
  "Build Brand",
  "Improve Efficiency",
  "Reduce Costs",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "$1,000 — $5,000",
  "$5,000 — $10,000",
  "$10,000 — $25,000",
  "$25,000 — $50,000",
  "$50,000 — $100,000",
  "$100,000+",
] as const;

// ---- Filter types for Proposals List Page ----

export const PROPOSAL_STATUSES: { label: string; value: ProposalStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Intake Received", value: "intake_received" },
  { label: "Draft", value: "draft" },
  { label: "Generated", value: "generated" },
  { label: "Edited", value: "edited" },
  { label: "Sent", value: "sent" },
  { label: "Won", value: "won" },
  { label: "Lost", value: "lost" },
];

export const DATE_RANGES = [
  { label: "Last 7 Days", value: "7" },
  { label: "Last 30 Days", value: "30" },
  { label: "Last 90 Days", value: "90" },
  { label: "All Time", value: "all" },
] as const;