"use client";

import { useState, useCallback } from "react";
import { Plus, GripVertical, ChevronDown, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface DemoCreateTemplateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface SectionRow {
  id: string;
  name: string;
  type: string;
  required: boolean;
}

const SECTION_TYPES = [
  "Executive Summary",
  "Scope of Work",
  "Pricing",
  "Timeline",
  "Terms & Conditions",
  "About Us",
  "Case Studies",
  "Testimonials",
];

export function DemoCreateTemplateDialog({
  open,
  onOpenChange,
}: DemoCreateTemplateDialogProps) {
  const [templateName, setTemplateName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [sections, setSections] = useState<SectionRow[]>([
    { id: "1", name: "Executive Summary", type: "Executive Summary", required: true },
    { id: "2", name: "Project Scope", type: "Scope of Work", required: true },
    { id: "3", name: "Pricing & Packages", type: "Pricing", required: true },
  ]);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const addSection = () => {
    const newId = String(Date.now());
    setSections([...sections, { id: newId, name: "", type: "Executive Summary", required: false }]);
  };

  const removeSection = (id: string) => {
    setSections(sections.filter((s) => s.id !== id));
  };

  const updateSection = (id: string, field: keyof SectionRow, value: string | boolean) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const handleDrop = useCallback(
    (fromIndex: number, toIndex: number) => {
      if (fromIndex === toIndex) return;
      const reordered = [...sections];
      const [moved] = reordered.splice(fromIndex, 1);
      reordered.splice(toIndex, 0, moved);
      setSections(reordered);
      setDragOverIndex(null);
    },
    [sections]
  );

  const handleClose = useCallback(() => {
    setTemplateName("");
    setCategory("");
    setDescription("");
    setSections([
      { id: "1", name: "Executive Summary", type: "Executive Summary", required: true },
      { id: "2", name: "Project Scope", type: "Scope of Work", required: true },
      { id: "3", name: "Pricing & Packages", type: "Pricing", required: true },
    ]);
    onOpenChange(false);
  }, [onOpenChange]);

  const handleCreate = () => {
    toast.info("Creating templates is not available in demo mode. Sign up to use this feature.");
    handleClose();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[700px] p-0 gap-0 rounded-2xl overflow-hidden shadow-2xl sm:max-w-[700px]" showCloseButton={false}>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#dee1e6] px-8 py-6">
          <div>
            <DialogTitle className="text-base font-normal text-[#0a0b0d]">
              Create New Template
            </DialogTitle>
            <DialogDescription className="text-base text-[#7c828a] mt-0">
              Define a reusable proposal structure
            </DialogDescription>
          </div>
          <button
            onClick={handleClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#7c828a] transition-colors hover:bg-[#eef0f3]"
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[70vh] overflow-y-auto px-8 py-8 space-y-8">
          {/* Primary Fields Grid */}
          <div className="grid grid-cols-2 gap-6">
            {/* Template Name */}
            <div className="space-y-2">
              <label className="block text-base text-[#0a0b0d]">
                Template Name <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Marketing - 6 Month Retainer"
                className="h-12 rounded-lg border border-[#dee1e6] bg-white px-4 text-sm text-[#0a0b0d] placeholder:text-[#6b7280]"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="block text-base text-[#0a0b0d]">
                Category <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-12 w-full appearance-none rounded-lg border border-[#dee1e6] bg-white px-4 pr-10 text-sm text-[#0a0b0d] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                >
                  <option value="" disabled>Select category...</option>
                  <option value="marketing">Marketing</option>
                  <option value="freelance">Freelance</option>
                  <option value="web_development">Web Development</option>
                  <option value="legal">Legal</option>
                  <option value="consulting">Consulting</option>
                  <option value="general">General</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5b616e]" />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="block text-base text-[#0a0b0d]">
              Description (Optional)
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Standard proposal for 6-month marketing retainers..."
              rows={3}
              className="w-full resize-none rounded-lg border border-[#dee1e6] bg-white px-4 py-4 text-sm text-[#0a0b0d] placeholder:text-[#6b7280]"
            />
          </div>

          {/* Sections Builder */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base text-[#0a0b0d]">Template Sections</h3>
              <span className="text-sm text-[#7c828a]">Drag to reorder</span>
            </div>

            <div className="space-y-3">
              {sections.map((section, index) => (
                <div
                  key={section.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", String(index));
                    e.currentTarget.classList.add("opacity-50");
                  }}
                  onDragEnd={(e) => {
                    e.currentTarget.classList.remove("opacity-50");
                    setDragOverIndex(null);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverIndex(index);
                  }}
                  onDragLeave={() => setDragOverIndex(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    const fromIndex = parseInt(e.dataTransfer.getData("text/plain"), 10);
                    handleDrop(fromIndex, index);
                  }}
                  className={`flex items-center gap-4 rounded-2xl border px-3 py-3 transition-all ${
                    dragOverIndex === index
                      ? "border-[#003ec7] bg-[#eef0f3] shadow-md scale-[1.02]"
                      : "border-[#dee1e6] bg-[#f7f7f7]"
                  }`}
                >
                  {/* Grip handle */}
                  <GripVertical className="h-4 w-4 shrink-0 text-[#7c828a] cursor-grab" />

                  {/* Section name input */}
                  <input
                    type="text"
                    value={section.name}
                    onChange={(e) => updateSection(section.id, "name", e.target.value)}
                    placeholder="Section name"
                    className="h-10 flex-1 rounded-lg border border-[#dee1e6] bg-white px-3 text-sm text-[#0a0b0d] placeholder:text-[#6b7280] outline-none focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                  />

                  {/* Type dropdown */}
                  <div className="relative w-48">
                    <select
                      value={section.type}
                      onChange={(e) => updateSection(section.id, "type", e.target.value)}
                      className="h-10 w-full appearance-none rounded-lg border border-[#dee1e6] bg-white px-3 pr-8 text-sm text-[#0a0b0d] outline-none focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                    >
                      {SECTION_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5b616e]" />
                  </div>

                  {/* Required toggle */}
                  <button
                    onClick={() => updateSection(section.id, "required", !section.required)}
                    className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      section.required
                        ? "bg-[#003ec7] text-white"
                        : "border border-[#dee1e6] bg-white text-[#5b616e]"
                    }`}
                  >
                    Req.
                  </button>

                  {/* Delete button */}
                  <button
                    onClick={() => removeSection(section.id)}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#7c828a] transition-colors hover:bg-[#eef0f3] hover:text-red-500"
                    aria-label="Remove section"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Section button */}
            <button
              onClick={addSection}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[#c3c5d9] py-3 text-sm text-[#5b616e] transition-colors hover:border-[#003ec7] hover:text-[#003ec7]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add New Section
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-4 border-t border-[#dee1e6] bg-[#f7f7f7] px-8 py-6">
          <button
            onClick={handleClose}
            className="rounded-full px-8 py-3 text-sm text-[#0a0b0d] transition-colors hover:bg-[#eef0f3]"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            className="rounded-full bg-[#a8b8cc] px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-[#003ec7]"
          >
            Create Template
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}