"use client";

import { useRef, useState, useCallback, useImperativeHandle, forwardRef } from "react";
import { FileText, File, FileArchive } from "lucide-react";

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
}

export interface UploadZoneHandle {
  triggerFileInput: () => void;
}

export const UploadZone = forwardRef<UploadZoneHandle, UploadZoneProps>(
  function UploadZone({ onFilesSelected }: UploadZoneProps, ref) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    useImperativeHandle(ref, () => ({
      triggerFileInput: () => inputRef.current?.click(),
    }));

    const handleFiles = useCallback(
      (files: FileList | File[]) => {
        const validFiles = Array.from(files).filter((f) => {
          const ext = f.name.split(".").pop()?.toLowerCase();
          return ["pdf", "docx", "txt"].includes(ext || "");
        });
        if (validFiles.length > 0) {
          onFilesSelected(validFiles);
        }
      },
      [onFilesSelected]
    );

    const handleDrop = useCallback(
      (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files.length > 0) {
          handleFiles(e.dataTransfer.files);
        }
      },
      [handleFiles]
    );

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
    };

    return (
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 py-8 transition-colors ${
          isDragging
            ? "border-[#003ec7] bg-[#eef0f3]"
            : "border-[#dee1e6] bg-[#f7f7f7]"
        }`}
      >
        {/* File type icons */}
        <div className="flex items-center gap-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#dee1e6] bg-white">
            <FileText className="h-[26px] w-[26px] text-[#434656]" />
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#dee1e6] bg-white">
            <File className="h-[21px] w-[21px] text-[#434656]" />
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#dee1e6] bg-white">
            <FileArchive className="h-6 w-6 text-[#434656]" />
          </div>
        </div>

        {/* Instruction text */}
        <div className="text-center">
          <p className="text-base text-[#434656]">
            Drag & drop your documents here or{" "}
            <span className="font-bold text-[#003ec7]">Browse files</span>
          </p>
          <p className="mt-1 text-xs font-semibold text-[#7c828a]">
            Supports PDF, DOCX, and TXT (Max 50MB)
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.docx,.txt"
          className="hidden"
          onChange={(e) => {
            if (e.target.files) handleFiles(e.target.files);
          }}
        />
      </div>
    );
  }
);