"use client";

import { useState, useMemo } from "react";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProposalFilters } from "@/components/proposal/proposal-filters";
import { DemoProposalsTable } from "@/components/demo/demo-proposals-table";
import { DemoCreateProposalDialog } from "@/components/demo/demo-create-proposal-dialog";
import { demoProposals } from "@/lib/demo/mock-data";
import type { ProposalStatus } from "@/types/proposal";

export default function DemoProposalsPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ProposalStatus | "all">("all");
  const [dateRange, setDateRange] = useState("30");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Map to display format
  const displayData = useMemo(() => {
    return demoProposals.map((p) => ({
      id: p.id,
      initials: p.initials,
      clientName: p.clientName,
      companyName: p.companyName,
      projectTitle: p.projectTitle,
      status: p.status,
      date: p.date,
      updatedDate: p.updatedDate,
    }));
  }, []);

  // Client-side filtering
  const filteredProposals = useMemo(() => {
    let filtered = displayData;

    if (status !== "all") {
      filtered = filtered.filter((p) => p.status === status);
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.clientName.toLowerCase().includes(q) ||
          p.projectTitle.toLowerCase().includes(q) ||
          p.companyName.toLowerCase().includes(q)
      );
    }

    return filtered;
  }, [displayData, status, search]);

  const paginatedProposals = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredProposals.slice(start, start + pageSize);
  }, [filteredProposals, currentPage, pageSize]);

  return (
    <div className="flex flex-col gap-6 lg:p-6 lg:py-0 py-18 px-2 bg-[#fbf8ff] min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-ink">
          Proposals
        </h1>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-text" />
            <Input
              placeholder="Search by client or project name..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full sm:w-80 h-10 pl-10 rounded-[100px] border-hairline bg-white"
            />
          </div>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[100px] bg-primary px-3 sm:px-5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Create New Proposal</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <ProposalFilters
        activeStatus={status}
        onStatusChange={setStatus}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      {/* Proposals Table */}
      <DemoProposalsTable
        proposals={paginatedProposals}
        totalCount={filteredProposals.length}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
      />

      {/* Demo Create Proposal Dialog */}
      <DemoCreateProposalDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
