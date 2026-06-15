"use client";

import { cn } from "@/lib/utils";
import { Trash2 } from "lucide-react";

interface DocumentRow {
  id: string;
  type: "pdf" | "docx" | "txt";
  name: string;
  category: string;
  dateUploaded: string;
  size: string;
  categoryBadge: string;
  categoryLabel: string;
}

interface DocumentsTableProps {
  documents: DocumentRow[];
  onDelete: (id: string) => void;
}

function TypeIcon({ type }: { type: string }) {
  const colors: Record<string, string> = {
    pdf: "text-red-500",
    docx: "text-blue-500",
    txt: "text-gray-500",
  };

  return (
    <span className={cn("text-xs font-semibold uppercase", colors[type] || "text-gray-500")}>
      {type}
    </span>
  );
}

export function DocumentsTable({ documents, onDelete }: DocumentsTableProps) {
  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#dee1e6] bg-white py-16">
        <p className="text-sm text-[#7c828a]">No documents uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="overflow-auto rounded-xl border border-[#dee1e6] bg-white">
      {/* Table */}
      <table className="w-full">
        {/* Header */}
        <thead>
          <tr className="bg-[#f7f7f7]">
            <th className="px-6 py-7 text-left text-xs font-semibold uppercase tracking-wide text-[#7c828a]">
              Type
            </th>
            <th className="px-6 py-7 text-left text-xs font-semibold uppercase tracking-wide text-[#7c828a]">
              Document Name
            </th>
            <th className="px-6 py-7 text-left text-xs font-semibold uppercase tracking-wide text-[#7c828a]">
              Category
            </th>
            <th className="px-6 py-7 text-left text-xs font-semibold uppercase tracking-wide text-[#7c828a]">
              Date Uploaded
            </th>
            <th className="px-6 py-7 text-right text-xs font-semibold uppercase tracking-wide text-[#7c828a]">
              Size
            </th>
            <th className="px-6 py-7 text-right text-xs font-semibold uppercase tracking-wide text-[#7c828a]">
              Action
            </th>
          </tr>
        </thead>
        {/* Body */}
        <tbody>
          {documents.map((doc) => (
            <tr key={doc.id} className="border-t border-[#dee1e6]">
              <td className="px-6 py-5">
                <TypeIcon type={doc.type} />
              </td>
              <td className="px-6 py-5 text-sm text-[#0a0b0d]">{doc.name}</td>
              <td className="px-6 py-5">
                <span className="inline-flex items-center rounded-full bg-[#eef0f3] px-3 py-1 text-xs font-medium text-[#434656]">
                  {doc.categoryBadge}
                </span>
              </td>
              <td className="px-6 py-5 text-sm text-[#0a0b0d]">{doc.dateUploaded}</td>
              <td className="px-6 py-5 text-right text-sm text-[#0a0b0d]">{doc.size}</td>
              <td className="px-6 py-5 text-right">
                <button
                  onClick={() => onDelete(doc.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#7c828a] transition-colors hover:bg-[#eef0f3] hover:text-red-500"
                  aria-label="Delete document"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type { DocumentRow };