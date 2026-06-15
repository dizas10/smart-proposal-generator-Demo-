import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: "sm" | "default" | "lg";
  className?: string;
  text?: string;
}

const sizeMap = {
  sm: "size-4",
  default: "size-6",
  lg: "size-8",
};

export function LoadingSpinner({
  size = "default",
  className,
  text,
}: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <Loader2
        className={cn("animate-spin text-primary", sizeMap[size], className)}
      />
      {text && (
        <p className="text-sm text-body">{text}</p>
      )}
    </div>
  );
}