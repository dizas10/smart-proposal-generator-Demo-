"use client";

import { cn } from "@/lib/utils";
import { LayoutGrid, List } from "lucide-react";

interface ViewToggleProps {
  view: "grid" | "list";
  onViewChange: (view: "grid" | "list") => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center rounded-full border border-[#dee1e6] bg-white p-1">
      <button
        onClick={() => onViewChange("grid")}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
          view === "grid"
            ? "bg-[#ededfb] text-[#003ec7]"
            : "text-[#7c828a] hover:text-[#003ec7]"
        )}
        aria-label="Grid view"
      >
        <LayoutGrid className="h-4 w-4" />
      </button>
      <button
        onClick={() => onViewChange("list")}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
          view === "list"
            ? "bg-[#ededfb] text-[#003ec7]"
            : "text-[#7c828a] hover:text-[#003ec7]"
        )}
        aria-label="List view"
      >
        <List className="h-4 w-4" />
      </button>
    </div>
  );
}