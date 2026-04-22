import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const sizeMap = { sm: 16, md: 24, lg: 40 };

export function LoadingSpinner({
  size = "md",
  className,
  label = "Loading...",
}: LoadingSpinnerProps) {
  const px = sizeMap[size];
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 text-muted-foreground",
        className,
      )}
      aria-live="polite"
      aria-label={label}
      data-ocid="loading_state"
    >
      <Loader2 width={px} height={px} className="animate-spin text-primary" />
      {size !== "sm" && <p className="text-sm font-medium">{label}</p>}
    </div>
  );
}
