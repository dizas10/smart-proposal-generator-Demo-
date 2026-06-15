"use client";

import { cn } from "@/lib/utils";
import { FileText, Trash2, Eye } from "lucide-react";
import type { Template } from "@/types/template";

interface TemplateCardProps {
  template: Template;
  variant?: "grid" | "list";
  onPreview?: (templateId: string) => void;
  onDelete?: (templateId: string) => void;
}

/** Professional gradient placeholder for template previews */
function GradientPlaceholder({ seed }: { seed: string }) {
  // Deterministic gradient based on template id
  const gradients = [
    "from-blue-400 via-blue-500 to-indigo-600",
    "from-emerald-400 via-teal-500 to-cyan-600",
    "from-amber-400 via-orange-500 to-rose-600",
    "from-violet-400 via-purple-500 to-fuchsia-600",
    "from-pink-400 via-rose-500 to-red-600",
    "from-cyan-400 via-sky-500 to-blue-600",
  ];

  const idx = seed.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % gradients.length;

  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center bg-gradient-to-br",
        gradients[idx]
      )}
    >
      <FileText className="h-12 w-12 text-white/30" />
    </div>
  );
}

export function TemplateCard({ template, variant = "grid", onPreview, onDelete }: TemplateCardProps) {
  const { title, description, category, sectionCount, isDefault, usageLabel, id } = template;

  if (variant === "list") {
    return (
      <div className="flex items-center gap-6 rounded-2xl border border-[#dee1e6] bg-white p-4 transition-shadow hover:shadow-sm">
        {/* Preview thumbnail */}
        <div className="h-20 w-28 shrink-0 overflow-hidden rounded-lg">
          <GradientPlaceholder seed={template.id} />
        </div>

        {/* Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            {isDefault && (
              <span className="rounded-full bg-[#003ec7] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                Default
              </span>
            )}
            <span className="inline-flex items-center rounded-full bg-[#eef0f3] px-3 py-0.5 text-xs font-medium text-[#5b616e]">
              {sectionCount} sections
            </span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold text-[#0a0b0d]">{title}</h3>
          <p className="mt-0.5 text-sm text-[#5b616e] line-clamp-1">{description}</p>
        </div>

        {/* Meta + actions */}
        <div className="flex shrink-0 items-center gap-1">
          <p className="text-xs text-[#7c828a]">{usageLabel}</p>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#7c828a] transition-colors hover:bg-[#eef0f3] hover:text-[#0a0b0d]"
            aria-label="Preview template"
            onClick={(e) => {
              e.stopPropagation();
              onPreview?.(id);
            }}
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#7c828a] transition-colors hover:bg-[#eef0f3] hover:text-red-500"
            aria-label="Delete template"
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(id);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#dee1e6] bg-white transition-shadow hover:shadow-sm">
      {/* Preview image area */}
      <div className="relative h-[200px] w-full">
        <GradientPlaceholder seed={template.id} />
        {isDefault && (
          <span className="absolute left-3 top-3 rounded-full bg-[#003ec7] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
            Default
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="space-y-3 px-4 pb-4 pt-4">
        {/* Category badge + section count */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center rounded-full bg-[#eef0f3] px-3 py-1 text-xs font-medium text-[#5b616e] capitalize">
            {category.replace("_", " ")}
          </span>
          <span className="text-xs text-[#7c828a]">{sectionCount} sections</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-[#0a0b0d]">{title}</h3>

        {/* Description */}
        <p className="text-sm leading-[21px] text-[#5b616e] line-clamp-2">{description}</p>

        {/* Divider */}
        <div className="border-t border-[#eef0f3]" />

        {/* Footer: usage label + action icons */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#7c828a]">{usageLabel}</span>
          <div className="flex items-center gap-1">
            <button
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#7c828a] transition-colors hover:bg-[#eef0f3] hover:text-[#0a0b0d]"
              aria-label="Preview template"
              onClick={(e) => {
                e.stopPropagation();
                onPreview?.(id);
              }}
            >
              <Eye className="h-4 w-4" />
            </button>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#7c828a] transition-colors hover:bg-[#eef0f3] hover:text-red-500"
              aria-label="Delete template"
              onClick={(e) => {
                e.stopPropagation();
                onDelete?.(id);
              }}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}