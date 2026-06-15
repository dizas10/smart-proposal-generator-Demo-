"use client";

import { cn } from "@/lib/utils";
import type { AiProvider } from "@/types/settings";
import { PROVIDER_INFO } from "@/types/settings";

interface ProviderCardProps {
  provider: AiProvider;
  isSelected: boolean;
  onSelect: (provider: AiProvider) => void;
}

export function ProviderCard({ provider, isSelected, onSelect }: ProviderCardProps) {
  const info = PROVIDER_INFO[provider];

  return (
    <button
      type="button"
      onClick={() => onSelect(provider)}
      className={cn(
        "flex flex-col items-start gap-4 rounded-2xl border-2 p-6 text-left transition-all",
        isSelected
          ? "border-[#003ec7] bg-[#003ec7]/5"
          : "border-[#dee1e6] bg-white hover:border-[#003ec7]/30"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#dee1e6] bg-white">
          {isSelected && <div className="h-4 w-4 rounded-full bg-[#003ec7]" />}
        </div>
        <span className="text-base font-semibold text-[#0a0b0d]">{info.label}</span>
      </div>
      <p className="text-sm leading-5 text-[#434656] whitespace-pre-line">{info.description}</p>
      <span
        className={cn(
          "rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-[1px]",
          isSelected
            ? "bg-[#003ec7] text-white"
            : "bg-[#e1e1ef] text-[#7c828a]"
        )}
      >
        {info.badge}
      </span>
    </button>
  );
}