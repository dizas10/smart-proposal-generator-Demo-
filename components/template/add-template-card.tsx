"use client";

import { Plus } from "lucide-react";

interface AddTemplateCardProps {
  variant?: "grid" | "list";
  onClick?: () => void;
}

export function AddTemplateCard({ variant = "grid", onClick }: AddTemplateCardProps) {
  if (variant === "list") {
    return (
      <div
        className="flex items-center gap-6 rounded-2xl border-2 border-dashed border-[#dee1e6] bg-white p-4 transition-colors hover:border-[#003ec7] hover:bg-[#f8f9ff] cursor-pointer"
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick?.(); } }}
      >
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#eef0f3]">
          <Plus className="h-5 w-5 text-[#5b616e]" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-[#0a0b0d]">New Template</h3>
          <p className="text-sm text-[#7c828a]">Start from a blank canvas</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#dee1e6] bg-white px-4 py-[147px] transition-colors hover:border-[#003ec7] hover:bg-[#f8f9ff]"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick?.(); } }}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eef0f3]">
        <Plus className="h-5 w-5 text-[#5b616e]" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-[#0a0b0d]">New Template</h3>
      <p className="text-sm text-[#7c828a]">Start from a blank canvas</p>
    </div>
  );
}
