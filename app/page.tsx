"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DEMO_EMAIL = "demoAdmin@org.com";
const DEMO_PASSWORD = "admin@1234";

export default function MockLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const autoFill = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter email and password");
      return;
    }

    setIsLoading(true);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      toast.success("Welcome to Smart Proposal Generator!");
      router.push("/demo");
    } else {
      toast.error("Invalid credentials. Use the demo credentials below.");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fbf8ff] p-4">
      <div className="w-full max-w-[420px]">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2">
            <span className="text-3xl font-light text-primary">n</span>
            <span className="text-3xl font-normal text-primary">eo</span>
            <span className="text-3xl font-semibold text-ink">AI</span>
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
          </div>
          <p className="mt-2 text-base text-muted-text">
            Smart Proposal Generator
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-hairline bg-white p-8 shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
          <h1 className="text-xl font-semibold text-ink">Sign in</h1>
          <p className="mt-1 text-sm text-muted-text">
            Use the demo credentials below to explore.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-ink">Email</label>
              <Input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-lg border-hairline bg-white px-4 text-sm"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-ink">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 rounded-lg border-hairline bg-white px-4 pr-10 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-text hover:text-ink"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-active transition-colors disabled:opacity-50 gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-hairline" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs text-muted-text">or</span>
            </div>
          </div>

          {/* Auto-fill */}
          <button
            type="button"
            onClick={autoFill}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-surface-strong"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            Use Demo Credentials
          </button>

          {/* Credential hint */}
          <div className="mt-4 rounded-xl bg-surface-soft p-3 text-xs text-muted-text">
            <p className="font-medium text-ink">Demo credentials:</p>
            <p className="mt-1 font-mono">{DEMO_EMAIL}</p>
            <p className="font-mono">{DEMO_PASSWORD}</p>
          </div>
        </div>
      </div>
    </div>
  );
}