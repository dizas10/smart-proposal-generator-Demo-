"use client";

import { ChevronDown } from "lucide-react";
import { PROPOSAL_STATUSES, DATE_RANGES } from "@/types/proposal";
import type { ProposalStatus } from "@/types/proposal";
import { cn } from "@/lib/utils";

interface ProposalFiltersProps {
  activeStatus: ProposalStatus | "all";
  onStatusChange: (status: ProposalStatus | "all") => void;
  dateRange: string;
  onDateRangeChange: (range: string) => void;
}

export function ProposalFilters({
  activeStatus,
  onStatusChange,
  dateRange,
  onDateRangeChange,
}: ProposalFiltersProps) {
  const activeDateLabel =
    DATE_RANGES.find((r) => r.value === dateRange)?.label ?? "Last 30 Days";

  return (
    <div className="flex items-center justify-between gap-4 pt-2">
      {/* Status filter tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {PROPOSAL_STATUSES.map((s) => (
          <button
            key={s.value}
            type="button"
            onClick={() => onStatusChange(s.value)}
            className={cn(
              "shrink-0 rounded-[100px] px-4 py-2 text-sm font-medium transition-colors",
              activeStatus === s.value
                ? "bg-primary-active text-white"
                : "bg-white border border-hairline text-body hover:text-ink hover:border-muted-text"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Date range dropdown */}
      <div className="relative shrink-0">
        <select
          value={dateRange}
          onChange={(e) => onDateRangeChange(e.target.value)}
          className="h-10 appearance-none rounded-[100px] border border-hairline bg-white pl-4 pr-9 text-sm text-body cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-active/20 focus:border-primary-active"
        >
          {DATE_RANGES.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-text pointer-events-none" />
      </div>
    </div>
  );
}