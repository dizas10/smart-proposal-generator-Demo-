"use client";

import { cn } from "@/lib/utils";
import type { TemplateCategory } from "@/types/template";

interface CategoryFiltersProps {
  categories: readonly { readonly value: TemplateCategory; readonly label: string }[];
  activeCategory: TemplateCategory;
  onCategoryChange: (category: TemplateCategory) => void;
}

export function CategoryFilters({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {categories.map((cat) => {
        const isActive = cat.value === activeCategory;
        return (
          <button
            key={cat.value}
            onClick={() => onCategoryChange(cat.value)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-[#003ec7] text-white shadow-sm"
                : "bg-white text-[#5b616e] border border-[#dee1e6] hover:border-[#003ec7] hover:text-[#003ec7]"
            )}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}