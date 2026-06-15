"use client";

import { useState, useMemo, useRef } from "react";
import { Upload, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { KbCategory } from "@/components/kb/kb-filters";
import { KbFilters } from "@/components/kb/kb-filters";
import { UploadZone } from "@/components/kb/upload-zone";
import type { UploadZoneHandle } from "@/components/kb/upload-zone";
import { DocumentsTable } from "@/components/kb/documents-table";
import { demoDocuments } from "@/lib/demo/mock-data";

export default function DemoKnowledgeBasePage() {
  const uploadRef = useRef<UploadZoneHandle>(null);
  const [activeCategory, setActiveCategory] = useState<KbCategory>("all");
  const [uploading, setUploading] = useState(false);

  const filteredDocuments = useMemo(() => {
    if (activeCategory === "all") return demoDocuments;
    return demoDocuments.filter((d) => d.category === activeCategory);
  }, [activeCategory]);

  const handleFilesSelected = async (files: File[]) => {
    setUploading(true);
    // Simulate upload delay
    await new Promise((r) => setTimeout(r, 800));
    setUploading(false);
    toast.info(
      `"${files.length}" file(s) would be uploaded. Sign up to use this feature.`
    );
  };

  return (
    <div className="mx-auto max-w-375 lg:p-6 p-2 lg:py-0 py-18">
      {/* Section 1: Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-[44px] font-normal leading-[48px] tracking-tight text-[#0a0b0d]">
            Knowledge Base
          </h1>
          <p className="mt-2 max-w-[587px] text-base leading-6 text-[#7c828a]">
            Access institutional intelligence, previous proposal data, and brand guidelines
            to accelerate your workflow.
          </p>
        </div>

        <button
          type="button"
          onClick={() => uploadRef.current?.triggerFileInput()}
          disabled={uploading}
          className="inline-flex h-14 w-14 shrink-0 items-center justify-center gap-3 rounded-full bg-[#003ec7] px-0 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#0032a0] disabled:opacity-50 sm:w-auto sm:px-12"
        >
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Upload className="h-5 w-5" />
          )}
          <span className="hidden sm:inline">
            {uploading ? "Uploading..." : "Upload Documents"}
          </span>
        </button>
      </div>

      {/* Section 2: Upload Zone — file picker opens, submission handled */}
      <div className="mt-6">
        <UploadZone ref={uploadRef} onFilesSelected={handleFilesSelected} />
      </div>

      {/* Section 3: Document Filters */}
      <div className="mt-8">
        <KbFilters activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      </div>

      {/* Section 4: Documents Table */}
      <div className="mt-6">
        <DocumentsTable documents={filteredDocuments} onDelete={() => {}} />
      </div>

      {/* Section 5: Pagination */}
      <div className="flex items-center justify-between px-6 py-8">
        <p className="text-xs font-semibold text-[#7c828a]">
          Showing 1 to {filteredDocuments.length} of {filteredDocuments.length} documents
        </p>

        <div className="flex items-center gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dee1e6] text-[#7c828a] transition-colors hover:bg-[#eef0f3]">
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#003ec7] text-xs font-bold text-white">
            1
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dee1e6] text-[#7c828a] transition-colors hover:bg-[#eef0f3]">
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}