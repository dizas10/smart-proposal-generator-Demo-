"use client";

import { useState, useMemo } from "react";
import { Search, Plus } from "lucide-react";
import { demoTemplates } from "@/lib/demo/mock-data";
import { CATEGORY_OPTIONS } from "@/lib/mock-templates";
import type { TemplateCategory } from "@/types/template";
import { TemplateCard } from "@/components/template/template-card";
import { AddTemplateCard } from "@/components/template/add-template-card";
import { CategoryFilters } from "@/components/template/category-filters";
import { ViewToggle } from "@/components/template/view-toggle";
import { DemoActionGuard } from "@/components/demo/demo-action-guard";
import { DemoTemplatePreviewDialog } from "@/components/demo/demo-template-preview-dialog";
import { DemoCreateTemplateDialog } from "@/components/demo/demo-create-template-dialog";

export default function DemoTemplatesPage() {
  const [activeCategory, setActiveCategory] = useState<TemplateCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const filteredTemplates = useMemo(() => {
    return demoTemplates.filter((tpl) => {
      if (activeCategory !== "all" && tpl.category !== activeCategory)
        return false;

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (
          !tpl.title.toLowerCase().includes(q) &&
          !tpl.description.toLowerCase().includes(q)
        )
          return false;
      }

      return true;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-375 px-6 py-6">
      {/* Section 1: Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-[36px] font-bold leading-[40px] tracking-tight text-[#0a0b0d]">
          Templates
        </h1>

        <div className="flex w-full items-center gap-3 sm:w-auto sm:gap-5">
          {/* Search */}
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#7c828a]" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full rounded-full border border-[#dee1e6] bg-white pl-10 pr-4 text-sm text-[#0a0b0d] placeholder:text-[#7c828a] shadow-sm outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7] sm:w-[260px]"
            />
          </div>

          {/* Create button — opens dialog */}
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex h-12 lg:w-fit w-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#003ec7] px-0 lg:px-6 text-sm font-medium text-white shadow-[0_2px_4px_-2px_rgba(0,0,0,0.1),0_4px_6px_-1px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#0032a0]"
          >
            <Plus className="h-3.5 w-3.5 text-white" />
            <span className="lg:flex hidden">Create New Template</span>
          </button>
        </div>
      </div>

      {/* Section 2: Category Filters + View Toggle */}
      <div className="mt-6 flex items-center justify-between">
        <CategoryFilters
          categories={CATEGORY_OPTIONS}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <ViewToggle view={view} onViewChange={setView} />
      </div>

      {/* Section 3: Templates Grid / List */}
      <div className="mt-6">
        {filteredTemplates.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg font-medium text-[#5b616e]">
              No templates found
            </p>
            <p className="mt-1 text-sm text-[#7c828a]">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredTemplates.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                variant="grid"
                onPreview={() => {
                  setPreviewId(tpl.id);
                  setPreviewOpen(true);
                }}
                onDelete={() => {}}
              />
            ))}
            <DemoActionGuard label="Add New Template">
              <div>
                <AddTemplateCard
                  variant="grid"
                  onClick={() => {}}
                />
              </div>
            </DemoActionGuard>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTemplates.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                variant="list"
                onPreview={() => {
                  setPreviewId(tpl.id);
                  setPreviewOpen(true);
                }}
                onDelete={() => {}}
              />
            ))}
            <DemoActionGuard label="Add New Template">
              <div>
                <AddTemplateCard
                  variant="list"
                  onClick={() => {}}
                />
              </div>
            </DemoActionGuard>
          </div>
        )}
      </div>

      {/* Demo Template Preview Dialog */}
      <DemoTemplatePreviewDialog
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        templateId={previewId ?? ""}
      />

      {/* Demo Create Template Dialog */}
      <DemoCreateTemplateDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
