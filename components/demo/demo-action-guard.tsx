"use client";

import { toast } from "sonner";

/**
 * Wraps any clickable element and intercepts onClick — no actual action happens.
 * Shows a toast: "This is a demo. Sign up to use this feature."
 */
export function DemoActionGuard({
  children,
  label,
}: {
  children: React.ReactElement<{ onClick?: (...args: unknown[]) => void }>;
  label?: string;
}) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast.info(
      label
        ? `"${label}" is not available in demo mode.`
        : "This is a demo. Sign up to use this feature."
    );
  };

  return (
    <div onClick={handleClick} role="presentation" className="contents">
      {children}
    </div>
  );
}