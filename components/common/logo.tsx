import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  showDot?: boolean;
}

const sizeClasses = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-4xl",
};

export function Logo({ size = "md", className, showDot = true }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 font-sans tracking-tight",
        sizeClasses[size],
        className,
      )}
      aria-label="neoAI"
    >
      <span className="font-light text-primary">n</span>
      <span className="font-normal text-primary">eo</span>
      <span className="font-semibold text-ink">AI</span>
      {showDot && (
        <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
      )}
    </span>
  );
}