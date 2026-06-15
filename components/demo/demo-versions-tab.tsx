"use client";

import { useState } from "react";
import { FileText, Eye, RotateCcw, History, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { DemoActionGuard } from "@/components/demo/demo-action-guard";
import { VersionDetailDialog } from "@/components/proposal/version-detail-dialog";

interface DemoVersionsTabProps {
  proposalId: string;
}

interface DemoVersionItem {
  id: string;
  versionNumber: number;
  isFinal: boolean;
  label: string;
  isCurrent: boolean;
  description: string;
  author: string;
  date: string;
}

const MOCK_VERSIONS: DemoVersionItem[] = [
  {
    id: "v1",
    versionNumber: 3,
    isFinal: true,
    label: "FINAL",
    isCurrent: true,
    description: "4 sections: Executive Summary, Scope of Work, Pricing, Terms & Conditions",
    author: "AI Generated",
    date: "Mar 15 • 2:30 PM",
  },
  {
    id: "v2",
    versionNumber: 2,
    isFinal: false,
    label: "DRAFT",
    isCurrent: false,
    description: "3 sections: Executive Summary, Scope of Work, Pricing",
    author: "AI Generated",
    date: "Mar 14 • 1:15 PM",
  },
  {
    id: "v3",
    versionNumber: 1,
    isFinal: false,
    label: "DRAFT",
    isCurrent: false,
    description: "2 sections: Executive Summary, Scope of Work",
    author: "AI Generated",
    date: "Mar 13 • 11:00 AM",
  },
];

export function DemoVersionsTab({ proposalId }: DemoVersionsTabProps) {
  const [detailVersion, setDetailVersion] = useState<{
    versionNumber: number;
    isFinal: boolean;
    createdAt: string;
    content: Array<{ id: string; title: string; content: string; order: number }>;
  } | null>(null);

  if (MOCK_VERSIONS.length === 0) {
    return (
      <div className="max-w-[936px]">
        <EmptyState
          icon={<History className="size-12" />}
          title="No versions yet"
          description="Versions will appear here once the proposal has been generated or edited."
        />
      </div>
    );
  }

  const latestVersionNumber = MOCK_VERSIONS[0]?.versionNumber ?? 1;

  return (
    <>
      <div className="max-w-[936px] flex flex-col gap-0">
        {MOCK_VERSIONS.map((version, index) => {
          const isCurrent = version.versionNumber === latestVersionNumber;
          return (
            <DemoVersionRow
              key={version.id}
              version={version}
              isLast={index === MOCK_VERSIONS.length - 1}
              onViewDetail={() =>
                setDetailVersion({
                  versionNumber: version.versionNumber,
                  isFinal: version.isFinal,
                  createdAt: version.date,
                  content: [
                    { id: "s1", title: "Executive Summary", content: "Mock content for demo.", order: 1 },
                    { id: "s2", title: "Scope of Work", content: "Mock content for demo.", order: 2 },
                    { id: "s3", title: "Pricing", content: "Mock content for demo.", order: 3 },
                  ],
                })
              }
            />
          );
        })}
      </div>

      {/* Version Detail Dialog */}
      <VersionDetailDialog
        open={detailVersion !== null}
        onClose={() => setDetailVersion(null)}
        version={detailVersion}
      />
    </>
  );
}

interface DemoVersionRowProps {
  version: DemoVersionItem;
  isLast: boolean;
  onViewDetail: () => void;
}

function DemoVersionRow({ version, isLast, onViewDetail }: DemoVersionRowProps) {
  return (
    <div className="flex items-start gap-4 sm:gap-8 pb-8">
      <div className="flex flex-col items-center shrink-0">
        <div
          className={`size-10 rounded-full flex items-center justify-center shrink-0 ${
            version.isCurrent
              ? "bg-primary shadow-sm"
              : "bg-white border border-hairline shadow-sm"
          }`}
        >
          {version.isCurrent ? (
            <FileText className="size-4.5 text-white" />
          ) : (
            <FileText className="size-4.5 text-body" />
          )}
        </div>
        {!isLast && <div className="w-px flex-1 bg-hairline min-h-[158px]" />}
      </div>

      <div className="flex-1 pb-0">
        <div
          className={`rounded-xl border p-6 shadow-sm ${
            version.isCurrent
              ? "bg-[#f3f2ff] border-primary/50 shadow-sm"
              : "bg-white border-hairline"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="flex flex-col gap-2 flex-1">
              <div className="flex items-center gap-5">
                <h3 className="text-lg font-semibold text-ink">
                  Version {version.versionNumber}
                </h3>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    version.isCurrent
                      ? "bg-primary/10 text-primary"
                      : "bg-surface-strong text-muted-text"
                  }`}
                >
                  {version.label}
                </span>
              </div>

              {version.isCurrent && (
                <span className="text-xs text-body">Current Version</span>
              )}

              <p className="text-sm text-body leading-relaxed">
                {version.description}
              </p>

              <div className="flex items-center gap-8 pt-1.5">
                <span className="text-xs text-muted-text">{version.author}</span>
                <span className="text-xs text-muted-text">{version.date}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 shrink-0 ml-6">
              {!version.isCurrent && (
                <DemoActionGuard label="Delete Version">
                  <button
                    type="button"
                    className="text-sm text-red-500 hover:text-red-600 transition-colors p-1"
                    title="Delete version"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </DemoActionGuard>
              )}
              {!version.isCurrent && (
                <DemoActionGuard label="Restore Version">
                  <button
                    type="button"
                    className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="size-3.5" />
                    Restore
                  </button>
                </DemoActionGuard>
              )}
              <Button
                variant={version.isCurrent ? "default" : "outline"}
                className="rounded-full px-6 text-sm"
                size="sm"
                onClick={onViewDetail}
              >
                <Eye className="size-3.5 mr-1.5" />
                View
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}