import type { Proposal } from "@/types/proposal";

/**
 * Mock proposal data for development.
 * Replace with Supabase queries when database is ready.
 *
 * Schema reference: DATABASE_DESIGN.md → proposals table
 * Fields: id, organization_id, client_name, company_name, project_title,
 *         intake_data, status, template_id, selected_ai_provider,
 *         generated_at, final_pdf_url, created_by, created_at, updated_at
 */
export const mockProposals: Proposal[] = [
  {
    id: "prop-001",
    initials: "AT",
    clientName: "Alex Thompson",
    companyName: "Lumina Creative Agency",
    projectTitle: "Q3 Marketing Strategy 2024",
    status: "won",
    date: "Oct 12, 2023",
    updatedDate: "Updated 2h ago",
  },
  {
    id: "prop-002",
    initials: "SC",
    clientName: "Sarah Chen",
    companyName: "Aero Dynamics Inc",
    projectTitle: "Website Redesign Proposal",
    status: "sent",
    date: "Oct 14, 2023",
    updatedDate: "Updated 1d ago",
  },
  {
    id: "prop-003",
    initials: "MR",
    clientName: "Michael Rossi",
    companyName: "Velo Global",
    projectTitle: "Custom CRM Implementation",
    status: "generated",
    date: "Oct 15, 2023",
    updatedDate: "Updated 4h ago",
  },
  {
    id: "prop-004",
    initials: "EW",
    clientName: "Emily Watson",
    companyName: "Bluebird Fintech",
    projectTitle: "Brand Identity Overhaul",
    status: "edited",
    date: "Oct 16, 2023",
    updatedDate: "Updated 5m ago",
  },
  {
    id: "prop-005",
    initials: "JB",
    clientName: "Jordan Blake",
    companyName: "Spark Logistics",
    projectTitle: "Mobile App Development",
    status: "lost",
    date: "Oct 08, 2023",
    updatedDate: "Closed 1w ago",
  },
  {
    id: "prop-006",
    initials: "LP",
    clientName: "Lisa Park",
    companyName: "NovaTech Solutions",
    projectTitle: "SEO & Content Strategy",
    status: "draft",
    date: "Oct 17, 2023",
    updatedDate: "Updated 30m ago",
  },
  {
    id: "prop-007",
    initials: "DK",
    clientName: "David Kim",
    companyName: "Horizon Media Group",
    projectTitle: "Social Media Campaign Q4",
    status: "intake_received",
    date: "Oct 18, 2023",
    updatedDate: "Just now",
  },
  {
    id: "prop-008",
    initials: "RM",
    clientName: "Rachel Moore",
    companyName: "Apex Consulting",
    projectTitle: "Annual Report Design",
    status: "sent",
    date: "Oct 10, 2023",
    updatedDate: "Updated 3d ago",
  },
  {
    id: "prop-009",
    initials: "TN",
    clientName: "Tom Nguyen",
    companyName: "GreenLeaf Organics",
    projectTitle: "E-commerce Platform Build",
    status: "generated",
    date: "Oct 11, 2023",
    updatedDate: "Updated 6h ago",
  },
  {
    id: "prop-010",
    initials: "KW",
    clientName: "Karen White",
    companyName: "Summit Financial",
    projectTitle: "Investor Pitch Deck",
    status: "won",
    date: "Oct 05, 2023",
    updatedDate: "Closed 2w ago",
  },
  {
    id: "prop-011",
    initials: "BJ",
    clientName: "Brian Johnson",
    companyName: "Urban Eats Co",
    projectTitle: "Restaurant Branding Package",
    status: "draft",
    date: "Oct 19, 2023",
    updatedDate: "Updated 1h ago",
  },
  {
    id: "prop-012",
    initials: "SF",
    clientName: "Sophie Foster",
    companyName: "CloudNine SaaS",
    projectTitle: "Product Launch Campaign",
    status: "edited",
    date: "Oct 09, 2023",
    updatedDate: "Updated 12h ago",
  },
];

/**
 * Simulates fetching proposals with filters and pagination.
 * Replace with Supabase query when database is ready.
 */
export function getFilteredProposals(options: {
  search?: string;
  status?: string;
  dateRange?: string;
  page?: number;
  pageSize?: number;
}): { proposals: Proposal[]; totalCount: number } {
  const { search = "", status = "all", page = 1, pageSize = 10 } = options;

  let filtered = [...mockProposals];

  // Filter by search
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.clientName.toLowerCase().includes(q) ||
        p.projectTitle.toLowerCase().includes(q) ||
        p.companyName.toLowerCase().includes(q)
    );
  }

  // Filter by status
  if (status && status !== "all") {
    filtered = filtered.filter((p) => p.status === status);
  }

  // Date range filtering would go here (mock data doesn't have real dates)

  const totalCount = filtered.length;
  const start = (page - 1) * pageSize;
  const proposals = filtered.slice(start, start + pageSize);

  return { proposals, totalCount };
}

/**
 * Get a single proposal by ID.
 * Replace with Supabase query when database is ready.
 */
export function getProposalById(id: string): Proposal | undefined {
  return mockProposals.find((p) => p.id === id);
}