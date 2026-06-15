"use client";
import { useRouter } from "next/navigation";
import {
  Eye,
  Sparkles,
  History,
  Download,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ProposalTab = "overview" | "generate-ai" | "versions" | "export";

interface DemoProposalTabsProps {
  proposalId: string;
  activeTab: ProposalTab;
}

const ALL_TABS: { id: ProposalTab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: Eye },
  { id: "generate-ai", label: "Generate AI", icon: Sparkles },
  { id: "versions", label: "Versions", icon: History },
  { id: "export", label: "Export", icon: Download },
];

export function DemoProposalTabs({ proposalId, activeTab }: DemoProposalTabsProps) {
  const router = useRouter();

  function handleTabClick(tab: ProposalTab) {
    router.push(`/demo/proposals/${proposalId}?tab=${tab}`, { scroll: false });
  }

  return (
    <div className="flex items-center gap-6 sm:gap-12 border-b border-hairline overflow-x-auto no-scrollbar">
      {ALL_TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabClick(tab.id)}
            className={cn(
              "relative flex items-center gap-2 pb-3 pt-1 text-base transition-colors cursor-pointer",
              isActive
                ? "text-primary font-bold"
                : "text-body font-normal hover:text-ink"
            )}
          >
            <Icon className="size-5" />
            <span>{tab.label}</span>
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-primary" />
            )}
          </button>
        );
      })}
    </div>
  );
}