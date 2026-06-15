"use client";

import { Sparkles, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function AIBanner() {
  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl bg-surface-dark p-12 text-center overflow-hidden">
      {/* Decorative background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Icon */}
        <div className="flex size-16 items-center justify-center rounded-full bg-white/10">
          <Sparkles className="size-8 text-on-dark" />
        </div>

        {/* Text */}
        <div className="space-y-3 max-w-md">
          <h2 className="text-2xl font-semibold text-on-dark">
            Power up with Smart AI
          </h2>
          <p className="text-sm leading-relaxed text-on-dark-soft">
            Let our AI engine analyze your project description and generate a
            high-converting proposal structure in seconds.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <Button className="rounded-[100px] bg-white text-ink hover:bg-white/90 gap-2 h-10 px-5">
            Try AI Builder
            <Sparkles className="size-4" />
          </Button>
          <Button
            variant="ghost"
            className="rounded-[100px] text-on-dark-soft hover:text-on-dark hover:bg-white/10 gap-2 h-10 px-5"
          >
            Learn More
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}