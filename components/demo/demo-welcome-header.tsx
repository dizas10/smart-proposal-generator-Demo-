"use client";

/**
 * Clerk-free welcome header for the demo dashboard.
 * Uses a static name instead of Clerk's currentUser().
 */
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function DemoWelcomeHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          {getGreeting()}, there
        </h1>
        <p className="text-sm text-body">
          Welcome back to your proposal dashboard. Here's what's
          happening today.
        </p>
      </div>
      <div className="hidden sm:block" />
    </div>
  );
}