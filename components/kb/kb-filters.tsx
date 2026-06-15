"use client";

import { cn } from "@/lib/utils";

export type KbCategory = "all" | "past_proposals" | "case_studies" | "brand_guidelines" | "pricing" | "other";

export const KB_CATEGORIES: { value: KbCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "past_proposals", label: "Past Proposals" },
  { value: "case_studies", label: "Case Studies" },
  { value: "brand_guidelines", label: "Brand Guidelines" },
  { value: "pricing", label: "Pricing" },
  { value: "other", label: "Other" },
];

interface KbFiltersProps {
  activeCategory: KbCategory;
  onCategoryChange: (category: KbCategory) => void;
}

export function KbFilters({ activeCategory, onCategoryChange }: KbFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {KB_CATEGORIES.map((cat) => {
        const isActive = cat.value === activeCategory;
        return (
          <button
            key={cat.value}
            onClick={() => onCategoryChange(cat.value)}
            className={cn(
              "rounded-full px-8 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-[#003ec7] text-white"
                : "bg-[#eef0f3] text-[#434656] hover:bg-[#dee1e6]"
            )}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}