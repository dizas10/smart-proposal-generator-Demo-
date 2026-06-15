import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { ProposalStatus } from "@/types/proposal";

const statusConfig: Record<ProposalStatus, { label: string; className: string }> = {
  intake_received: {
    label: "Intake Received",
    className: "bg-accent-yellow/10 text-[#b8860b] border-accent-yellow/20",
  },
  draft: {
    label: "Draft",
    className: "bg-surface-strong text-body border-hairline",
  },
  generated: {
    label: "Generated",
    className: "bg-primary-active/10 text-primary-active border-primary-active/20",
  },
  edited: {
    label: "Edited",
    className: "bg-[#f3f2ff] text-[#5b21b6] border-[#5b21b6]/20",
  },
  sent: {
    label: "Sent",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  won: {
    label: "Won",
    className: "bg-semantic-up/10 text-semantic-up border-semantic-up/20",
  },
  lost: {
    label: "Lost",
    className: "bg-semantic-down/10 text-semantic-down border-semantic-down/20",
  },
};

interface StatusBadgeProps {
  status: ProposalStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-[100px] border px-2.5 py-0.5 text-xs font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </Badge>
  );
}