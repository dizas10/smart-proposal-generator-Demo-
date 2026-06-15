"use client";

import { useState, useCallback } from "react";
import { X, Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface DemoCreateProposalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STEPS = [
  "Basic Info",
  "Project Details",
  "Budget & Timeline",
  "Review & Create",
] as const;

export function DemoCreateProposalDialog({
  open,
  onOpenChange,
}: DemoCreateProposalDialogProps) {
  const [step, setStep] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  const handleClose = useCallback(() => {
    setStep(0);
    onOpenChange(false);
  }, [onOpenChange]);

  return (
    <Dialog open={open}>
      <DialogContent
        className="sm:max-w-[760px] p-0 gap-0 overflow-hidden"
        showCloseButton={false}
      >
        {/* Header — matches real dialog exactly */}
        <div className="flex items-start justify-between px-8 pt-8 pb-6">
          <div>
            <DialogTitle className="text-3xl font-normal tracking-tight text-ink">
              Create New Proposal
            </DialogTitle>
            <DialogDescription className="text-base text-muted-text mt-1">
              Fill in the details below to start generating a proposal
            </DialogDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="size-8 rounded-full"
            onClick={handleClose}
          >
            <X className="size-4 text-body" />
          </Button>
        </div>

        {/* Tab Navigation — Figma-style text tabs with bottom border */}
        <div className="px-8 border-b border-hairline">
          <div className="flex gap-8">
            {STEPS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (i <= step) setStep(i);
                }}
                className={`relative pb-4 text-base font-medium transition-colors ${
                  i === step
                    ? "text-primary-active"
                    : i < step
                      ? "text-body hover:text-ink"
                      : "text-muted-text"
                }`}
              >
                {label}
                {i === step && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-active rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="px-8 py-8 max-h-[60vh] overflow-y-auto">
          {step === 0 && (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Client Name</label>
                <Input placeholder="e.g. John Smith" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Company Name</label>
                <Input placeholder="e.g. Acme Corp" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Email</label>
                <Input type="email" placeholder="john@acme.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Phone</label>
                <Input placeholder="+1 (555) 000-0000" />
              </div>
              <div className="pt-4">
                <Button onClick={() => setStep(1)} className="rounded-full">
                  Next Step
                </Button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Service Category</label>
                <Input placeholder="e.g. Web Development" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Service Type</label>
                <Input placeholder="e.g. Full-Stack Development" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Project Description</label>
                <Textarea placeholder="Describe the project scope and objectives..." rows={4} />
              </div>
              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={() => setStep(0)} className="rounded-full">
                  Back
                </Button>
                <Button onClick={() => setStep(2)} className="rounded-full">
                  Next Step
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Budget Range</label>
                <Input placeholder="e.g. $10,000 - $25,000" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Start Date</label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Duration</label>
                <Input placeholder="e.g. 3 months" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink">Budget Notes</label>
                <Textarea placeholder="Additional budget details..." rows={3} />
              </div>
              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={() => setStep(1)} className="rounded-full">
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="rounded-full">
                  Next Step
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 text-center py-8">
              <p className="text-lg font-medium text-ink">Review & Create</p>
              <p className="text-sm text-body max-w-md mx-auto">
                Review the information above and create your proposal.
                This feature is available in the full version.
              </p>
              <div className="flex gap-3 justify-center pt-4">
                <Button variant="outline" onClick={() => setStep(2)} className="rounded-full">
                  Back
                </Button>
                <Button
                  onClick={handleCreate}
                  disabled={isSaving}
                  className="rounded-full gap-2"
                >
                  {isSaving && <Loader2 className="size-4 animate-spin" />}
                  {isSaving ? "Creating..." : "Create Proposal"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );

  function handleCreate() {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.info("Creating proposals is not available in demo mode. Sign up to use this feature.");
      handleClose();
    }, 800);
  }
}