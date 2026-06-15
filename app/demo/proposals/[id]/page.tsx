"use client";

import { useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/custom/status-badge";
import { DemoProposalTabs } from "@/components/demo/demo-proposal-tabs";
import { DemoGenerateAITab } from "@/components/demo/demo-generate-ai-tab";
import { DemoVersionsTab } from "@/components/demo/demo-versions-tab";
import { DemoExportTab } from "@/components/demo/demo-export-tab";
import { DemoActionGuard } from "@/components/demo/demo-action-guard";
import { getDemoProposalDetail } from "@/lib/demo/mock-data";
import type { ProposalTab } from "@/components/demo/demo-proposal-tabs";

export default function DemoProposalDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const searchParams = useSearchParams();
  const router = useRouter();
  const tabParam = (searchParams.get("tab") || "overview") as ProposalTab;
  const demoDetail = getDemoProposalDetail(id);

  const proposal = demoDetail
    ? {
        id: demoDetail.id,
        initials: demoDetail.initials,
        clientName: demoDetail.clientName,
        companyName: demoDetail.companyName,
        projectTitle: demoDetail.projectTitle,
        status: demoDetail.status,
        date: demoDetail.createdAt.toLocaleDateString("en-US", {
          month: "short", day: "numeric", year: "numeric",
        }),
        updatedDate: "Updated just now",
        intakeData: demoDetail.intakeData,
        finalPdfUrl: null,
      }
    : null;

  const [showPdfModal, setShowPdfModal] = useState(false);

  if (!proposal) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-lg text-body">Proposal not found.</p>
        <Link href="/demo/proposals">
          <Button variant="outline" className="rounded-[100px] gap-2">
            <ArrowLeft className="size-4" /> Back to Proposals
          </Button>
        </Link>
      </div>
    );
  }

  const activeTab = tabParam;
  const isIntake = proposal.status === "intake_received";

  return (
    <div className="flex flex-col min-h-screen bg-[#fbf8ff]">
      {/* Sticky Header Area */}
      <div className="sticky top-0 z-10 bg-white border-b border-hairline">
        <div className="px-6 pt-6 pb-0">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-text mb-4">
            <Link href="/demo/proposals" className="hover:text-ink transition-colors">Proposals</Link>
            <span>/</span>
            <span className="text-ink font-medium truncate max-w-[200px]">{proposal.projectTitle}</span>
          </div>

          {/* Title Row */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4 min-w-0">
              <Link href="/demo/proposals">
                <Button variant="ghost" size="icon" className="shrink-0 rounded-full">
                  <ArrowLeft className="size-5" />
                </Button>
              </Link>
              <div className="min-w-0">
                <h1 className="text-xl font-semibold text-ink truncate">{proposal.projectTitle}</h1>
                <p className="text-sm text-body">
                  {proposal.clientName}{proposal.companyName ? ` · ${proposal.companyName}` : ""}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <StatusBadge status={proposal.status} />
              {!isIntake && (
                <DemoActionGuard label="Edit Proposal">
                  <Button variant="outline" size="sm" className="rounded-full gap-2">Edit</Button>
                </DemoActionGuard>
              )}
              <DemoActionGuard label="Download PDF">
                <Button variant="default" size="sm" className="rounded-full gap-2">Download PDF</Button>
              </DemoActionGuard>
            </div>
          </div>

          {/* Tabs — demo version, never redirects to sign-in */}
          <DemoProposalTabs proposalId={proposal.id} activeTab={activeTab} />
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 px-6 py-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* ────────── OVERVIEW TAB ────────── */}
          {activeTab === "overview" && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 rounded-2xl border border-hairline bg-white p-6">
                <div>
                  <p className="text-xs font-medium text-muted-text uppercase tracking-wider">Service Category</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {typeof proposal.intakeData?.serviceCategory === "string" ? proposal.intakeData.serviceCategory : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-text uppercase tracking-wider">Budget Range</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {typeof proposal.intakeData?.budgetRange === "string" ? proposal.intakeData.budgetRange : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-text uppercase tracking-wider">Duration</p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {typeof proposal.intakeData?.duration === "string" ? proposal.intakeData.duration : "—"}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-hairline bg-white p-6">
                <h3 className="text-sm font-semibold text-ink mb-3">Project Description</h3>
                <p className="text-sm text-body leading-relaxed">
                  {typeof proposal.intakeData?.projectDescription === "string"
                    ? proposal.intakeData.projectDescription
                    : "No description provided."}
                </p>
              </div>
            </>
          )}

          {/* ────────── GENERATE AI TAB ────────── */}
          {activeTab === "generate-ai" && (
            <DemoGenerateAITab proposalStatus={proposal.status} proposalId={proposal.id} />
          )}

          {/* ────────── VERSIONS TAB ────────── */}
          {activeTab === "versions" && <DemoVersionsTab proposalId={proposal.id} />}

          {/* ────────── EXPORT TAB ────────── */}
          {activeTab === "export" && <DemoExportTab proposalId={proposal.id} />}
        </div>
      </div>
    </div>
  );
}