"use client";

import { useState } from "react";
import { DemoWelcomeHeader } from "@/components/demo/demo-welcome-header";
import { DemoActionGuard } from "@/components/demo/demo-action-guard";
import { DemoCreateProposalDialog } from "@/components/demo/demo-create-proposal-dialog";
import { DemoProposalsTable } from "@/components/demo/demo-proposals-table";
import { RecentActivity } from "@/components/dashboard/home/recent-activity";
import { AIBanner } from "@/components/dashboard/home/ai-banner";
import { demoProposals, demoStats, demoQuickActions } from "@/lib/demo/mock-data";
import { Plus, Upload, LayoutTemplate } from "lucide-react";

export default function DemoDashboardPage() {
  const [createOpen, setCreateOpen] = useState(false);

  const displayData = demoProposals.map((p) => ({
    id: p.id,
    initials: p.initials,
    clientName: p.clientName,
    companyName: p.companyName,
    projectTitle: p.projectTitle,
    status: p.status,
    date: p.date,
    updatedDate: p.updatedDate,
  }));

  return (
    <div className="flex flex-col gap-8 lg:p-6 p-2 lg:pt-0 pt-18">
      <div className="flex items-center justify-between">
        <DemoWelcomeHeader />
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="hidden sm:inline-flex h-10 items-center justify-center gap-2 rounded-[100px] bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Create New Proposal
        </button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* New Proposal — opens dialog */}
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="group flex items-center gap-4 rounded-2xl bg-primary text-primary-foreground p-8 text-left transition-all shadow-sm shadow-black/5 hover:shadow-md"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/20">
            <Plus className="size-5" />
          </div>
          <div>
            <p className="text-base font-medium text-primary-foreground">New Proposal</p>
            <p className="mt-0.5 text-sm leading-snug text-white/80">Start from scratch or use AI</p>
          </div>
        </button>

        {/* Upload Documents — opens KB page */}
        <button
          type="button"
          className="group flex items-center gap-4 rounded-2xl bg-canvas border border-hairline p-8 text-left transition-all shadow-sm shadow-black/5 hover:shadow-md"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-strong">
            <Upload className="size-5 text-body" />
          </div>
          <div>
            <p className="text-base font-medium text-ink">Upload Documents</p>
            <p className="mt-0.5 text-sm leading-snug text-body">Import existing PDFs or docs</p>
          </div>
        </button>

        {/* Browse Templates — opens templates page */}
        <button
          type="button"
          className="group flex items-center gap-4 rounded-2xl bg-canvas border border-hairline p-8 text-left transition-all shadow-sm shadow-black/5 hover:shadow-md"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-strong">
            <LayoutTemplate className="size-5 text-body" />
          </div>
          <div>
            <p className="text-base font-medium text-ink">Browse Templates</p>
            <p className="mt-0.5 text-sm leading-snug text-body">Explore high-converting layouts</p>
          </div>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-hairline bg-canvas p-6 min-h-[132px] shadow-sm shadow-black/5">
          <div className="flex items-center gap-2 text-sm text-body"><span>Total Proposals</span></div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-3xl font-semibold tracking-tight text-ink shrink-0">{demoStats.totalProposals}</span>
            <span className="text-sm font-medium text-right leading-tight text-semantic-up">{demoStats.totalProposals} total</span>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-hairline bg-canvas p-6 min-h-[132px] shadow-sm shadow-black/5">
          <div className="flex items-center gap-2 text-sm text-body"><span>Proposals This Month</span></div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-3xl font-semibold tracking-tight text-ink shrink-0">{demoStats.thisMonth}</span>
            <span className="text-sm font-medium text-right leading-tight text-semantic-up">this month</span>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-hairline bg-canvas p-6 min-h-[132px] shadow-sm shadow-black/5">
          <div className="flex items-center gap-2 text-sm text-body"><span>Pending Intake Forms</span></div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-3xl font-semibold tracking-tight text-ink shrink-0">{demoStats.pendingIntake}</span>
            <span className="text-sm font-medium text-right leading-tight text-accent-yellow">Needs review</span>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-hairline bg-canvas p-6 min-h-[132px] shadow-sm shadow-black/5">
          <div className="flex items-center gap-2 text-sm text-body"><span>Conversion Rate</span></div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-3xl font-semibold tracking-tight text-ink shrink-0">{demoStats.conversionRate}%</span>
            <span className="text-sm font-medium text-right leading-tight text-semantic-up">4 won of 24</span>
          </div>
        </div>
      </div>

      <DemoProposalsTable proposals={displayData} showPagination={false} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentActivity />
        <AIBanner />
      </div>

      {/* Demo Create Proposal Dialog */}
      <DemoCreateProposalDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}