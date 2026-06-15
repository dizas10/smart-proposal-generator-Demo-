"use client";

import { useState } from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { demoTemplates } from "@/lib/demo/mock-data";

interface DemoTemplatePreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  templateId: string;
}

const SECTION_PREVIEWS: Record<string, string[]> = {
  "demo-tpl-001": ["Executive Summary", "Market Analysis", "Strategy Overview", "Channel Plan", "Budget Allocation", "Timeline", "KPIs & Metrics", "Terms"],
  "demo-tpl-002": ["Introduction", "About Us", "Scope of Work", "Portfolio", "Pricing", "Timeline"],
  "demo-tpl-003": ["Executive Summary", "Technical Architecture", "Development Phases", "Deployment Roadmap", "Milestones", "Testing Strategy", "Security", "Support Plan", "Budget", "Timeline", "Team", "Terms"],
  "demo-tpl-004": ["Engagement Terms", "Scope of Services", "Fee Structure", "Confidentiality", "Termination", "Limitations", "Governing Law", "Signatures", "Schedules", "Amendments"],
  "demo-tpl-005": ["Executive Summary", "Market Analysis", "SWOT Analysis", "Strategic Recommendations", "Implementation Plan", "Financial Projections", "Risk Assessment", "Timeline", "Conclusion"],
};

export function DemoTemplatePreviewDialog({
  open,
  onOpenChange,
  templateId,
}: DemoTemplatePreviewDialogProps) {
  const template = demoTemplates.find((t) => t.id === templateId);
  const sections = SECTION_PREVIEWS[templateId] || [];

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-4">
          <div>
            <DialogTitle className="text-xl font-semibold text-ink">
              {template?.title || "Template Preview"}
            </DialogTitle>
            <DialogDescription className="text-sm text-body mt-1">
              {template?.description || ""} · {sections.length} sections
            </DialogDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="size-8 rounded-full shrink-0"
            onClick={() => onOpenChange(false)}
          >
            <X className="size-4 text-body" />
          </Button>
        </div>

        {/* Sections List */}
        <div className="space-y-2 mt-4">
          <h3 className="text-sm font-semibold text-ink uppercase tracking-wider">Sections</h3>
          {sections.map((section, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-lg border border-hairline bg-surface-soft px-4 py-3"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                {i + 1}
              </span>
              <span className="text-sm text-ink">{section}</span>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}