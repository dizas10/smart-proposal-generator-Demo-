"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";

/**
 * Persistent purple gradient banner at the top of every demo page.
 * Prompts buyers to sign up.
 */
export function DemoModeBanner() {
  return (
    <div className="relative z-50 flex items-center justify-between gap-4 bg-gradient-to-r from-[#7c3aed] via-[#6366f1] to-[#4f46e5] px-4 py-2.5 sm:px-6">
      <div className="flex items-center gap-2 text-sm font-medium text-white">
        <Sparkles className="h-4 w-4 shrink-0" />
        <span>
          You're viewing the <strong>demo</strong> —{" "}
          <span className="hidden sm:inline">
            sign up to unlock all features
          </span>
          <span className="sm:hidden">sign up for full access</span>
        </span>
      </div>
      <Link
        href="/sign-up"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#4f46e5] transition-colors hover:bg-[#f0f0ff]"
      >
        Sign Up →
      </Link>
    </div>
  );
}