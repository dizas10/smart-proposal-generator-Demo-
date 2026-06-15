"use client";

import { FileText, Eye, RotateCcw } from "lucide-react";
import { DemoActionGuard } from "@/components/demo/demo-action-guard";

interface DemoExportTabProps {
  proposalId?: string;
}

export function DemoExportTab({ proposalId }: DemoExportTabProps) {
  return (
    <div className="max-w-[1024px]">
      <div className="rounded-xl bg-white border border-hairline shadow-sm p-12 flex flex-col items-center justify-center gap-6">
        <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center">
          <FileText className="size-8 text-primary" />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-ink">Generate Your PDF</p>
          <p className="text-sm text-muted-text mt-1 max-w-md">
            Click below to generate a professional PDF of your proposal with
            full branding, pricing tables, and timeline.
          </p>
        </div>
        <DemoActionGuard label="Generate PDF">
          <button
            type="button"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
          >
            <Eye className="size-4" />
            Generate PDF
          </button>
        </DemoActionGuard>
      </div>

      {/* Branding Settings */}
      <div className="mt-6 rounded-xl bg-white border border-hairline shadow-sm p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-normal text-ink">Branding Settings</h3>
          <button
            type="button"
            className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Reset
          </button>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-text">
              BRAND COLORS
            </label>
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-primary" />
              <div className="size-8 rounded-lg bg-[#1a1a2e]" />
              <div className="size-8 rounded-lg bg-[#e2e8f0]" />
              <div className="size-8 rounded-lg bg-white border border-hairline" />
              <div className="size-8 rounded-lg bg-[#f8fafc] border border-hairline" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-text">
              HEADER STYLE
            </label>
            <div className="w-full flex items-center gap-2 px-5 py-3 rounded-lg bg-surface-soft border border-hairline text-sm text-ink">
              <span className="text-muted-text">☀</span>
              Professional Minimalist
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-muted-text">🎨</span>
              <span className="text-sm text-ink">Include Watermark</span>
            </div>
            <div className="size-10 rounded-full bg-primary flex items-center justify-center px-1">
              <div className="size-4 rounded-full bg-white ml-4" />
            </div>
          </div>
          <DemoActionGuard label="Edit Theme Assets">
            <button
              type="button"
              className="w-full py-3 rounded-full bg-surface-strong text-sm font-normal text-ink hover:bg-surface-soft transition-colors"
            >
              Edit Theme Assets
            </button>
          </DemoActionGuard>
        </div>
      </div>
    </div>
  );
}