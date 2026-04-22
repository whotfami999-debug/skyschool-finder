import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number; // 1-5
  max?: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

const sizeMap = { sm: 12, md: 16, lg: 20 };

export function StarRating({
  rating,
  max = 5,
  size = "md",
  showLabel = false,
  className,
}: StarRatingProps) {
  const px = sizeMap[size];
  const stars = Array.from({ length: max }, (_, i) => i);

  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`Rating: ${rating} out of ${max}`}
    >
      {stars.map((i) => {
        const filled = i < rating;
        return (
          <Star
            key={`star-pos-${i + 1}`}
            width={px}
            height={px}
            className={cn(
              filled
                ? "fill-accent text-accent"
                : "fill-muted text-muted-foreground/30",
              "transition-colors",
            )}
          />
        );
      })}
      {showLabel && (
        <span
          className={cn(
            "ml-1 font-semibold tabular-nums",
            size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm",
            "text-accent",
          )}
        >
          {rating}/{max}
        </span>
      )}
    </span>
  );
}
