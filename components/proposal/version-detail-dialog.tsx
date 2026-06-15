"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface VersionContentItem {
  id: string;
  title: string;
  content: string;
  order: number;
}

interface VersionDetailDialogProps {
  open: boolean;
  onClose: () => void;
  version: {
    versionNumber: number;
    isFinal: boolean;
    createdAt: string;
    content: VersionContentItem[];
  } | null;
}

export function VersionDetailDialog({ open, onClose, version }: VersionDetailDialogProps) {
  if (!version) return null;

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[800px] p-0" style={{ maxHeight: "85vh" }}>
        <div className="flex flex-col" style={{ maxHeight: "85vh" }}>
          <div className="shrink-0 px-6 pt-6 pb-4 border-b border-hairline">
            <div className="flex items-center gap-3">
              <DialogTitle className="text-xl">
                Version {version.versionNumber}
              </DialogTitle>
              <Badge
                variant={version.isFinal ? "default" : "secondary"}
                className="rounded-full text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5"
              >
                {version.isFinal ? "FINAL" : "DRAFT"}
              </Badge>
            </div>
            <p className="text-sm text-muted-text mt-1">
              {version.createdAt}
            </p>
          </div>

          <div className="flex-1 overflow-y-auto min-h-0 px-6 py-4">
            <div className="space-y-8">
              {version.content.map((section) => (
                <div key={section.id}>
                  <h3 className="text-lg font-semibold text-ink mb-3 pb-2 border-b border-hairline">
                    {section.title}
                  </h3>
                  {section.content ? (
                    <div
                      className="text-sm text-body leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_table]:w-full [&_table]:border-collapse [&_table]:border [&_table]:border-hairline [&_th]:border [&_th]:border-hairline [&_th]:bg-surface-strong [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-xs [&_th]:font-semibold [&_td]:border [&_td]:border-hairline [&_td]:px-3 [&_td]:py-2"
                      dangerouslySetInnerHTML={{ __html: section.content }}
                    />
                  ) : (
                    <span className="text-sm text-muted-text italic">
                      No content
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
