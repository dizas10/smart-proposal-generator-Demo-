"use client";

import { useState } from "react";
import { Sparkles, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DemoActionGuard } from "@/components/demo/demo-action-guard";

interface DemoGenerateAITabProps {
  proposalStatus: string;
  proposalId: string;
}

export function DemoGenerateAITab({ proposalStatus, proposalId }: DemoGenerateAITabProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const isIntake = proposalStatus === "intake_received" || proposalStatus === "draft";

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast.info("Generating responses is not available in demo mode. Sign up to use this feature.");
    }, 3500);
  };

  return (
    <div className="rounded-2xl border border-hairline bg-white/50 p-12">
      {/* Before generation — CTA */}
      <div className="flex flex-col items-center gap-3 text-center">
        <Sparkles className="size-10 text-muted-text" />
        <div>
          <p className="text-base font-medium text-ink">AI Proposal Generation</p>
          <p className="text-sm text-muted-text mt-1 max-w-md">
            {isIntake
              ? "Generate a complete proposal draft from intake data. The AI will use your template structure and any documents in your Knowledge Base."
              : proposalStatus === "generated"
                ? "A draft has already been generated. You can view and edit it in the editor."
                : "This proposal's status prevents generation."}
          </p>
        </div>

        {/* Template selector */}
        <div className="w-full mt-4">
          <div className="flex items-center justify-center gap-3 p-3 rounded-xl border border-hairline bg-white/80">
            <FileText className="size-4 text-muted-text shrink-0" />
            <div className="text-left min-w-0 flex-1">
              <p className="text-xs text-muted-text">Template</p>
              <p className="text-sm font-medium text-ink truncate">
                {selectedTemplate ? (
                  selectedTemplate
                ) : (
                  <span className="text-muted-text italic">No template selected — will use category defaults</span>
                )}
              </p>
            </div>
            <DemoActionGuard label="Select Template">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full shrink-0"
              >
                {selectedTemplate ? "Change" : "Select"}
              </Button>
            </DemoActionGuard>
          </div>
        </div>

        <Button
          className="rounded-[100px] gap-2 mt-2"
          disabled={isGenerating}
          onClick={handleGenerate}
        >
          {isGenerating ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isGenerating ? "Generating..." : proposalStatus === "generated" ? "Regenerate Proposal" : "Generate Proposal"}
        </Button>
      </div>

      {/* Generation info */}
      <div className="mt-6 pt-6 border-t border-hairline">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs text-muted-text">
          <div>
            <p className="font-medium text-ink text-sm">Template</p>
            <p className="mt-0.5">{selectedTemplate || "Category defaults"}</p>
          </div>
          <div>
            <p className="font-medium text-ink text-sm">AI Provider</p>
            <p className="mt-0.5">From Settings</p>
          </div>
          <div>
            <p className="font-medium text-ink text-sm">Knowledge Base</p>
            <p className="mt-0.5">Auto-retrieved via RAG</p>
          </div>
          <div>
            <p className="font-medium text-ink text-sm">Status</p>
            <p className="mt-0.5">{proposalStatus}</p>
          </div>
        </div>
      </div>
    </div>
  );
}