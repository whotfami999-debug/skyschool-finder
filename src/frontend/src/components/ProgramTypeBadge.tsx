import { cn } from "@/lib/utils";
import type { ProgramType } from "@/types";

interface ProgramTypeBadgeProps {
  type: ProgramType;
  className?: string;
}

const PROGRAM_LABELS: Record<ProgramType, string> = {
  PPL: "Private Pilot",
  CPL: "Commercial Pilot",
  ATPL: "Airline Transport",
  IR: "Instrument Rating",
  ME: "Multi-Engine",
  CFI: "Flight Instructor",
  Helicopter: "Helicopter",
  Ultralight: "Ultralight",
};

const PROGRAM_COLORS: Record<ProgramType, string> = {
  PPL: "bg-primary/10 text-primary border-primary/20",
  CPL: "bg-secondary/20 text-secondary-foreground border-secondary/30",
  ATPL: "bg-accent/10 text-accent border-accent/20",
  IR: "bg-muted text-muted-foreground border-border",
  ME: "bg-muted text-muted-foreground border-border",
  CFI: "bg-success/10 text-success border-success/20",
  Helicopter: "bg-muted text-muted-foreground border-border",
  Ultralight: "bg-muted text-muted-foreground border-border",
};

export function ProgramTypeBadge({ type, className }: ProgramTypeBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border",
        PROGRAM_COLORS[type],
        className,
      )}
    >
      {PROGRAM_LABELS[type]}
    </span>
  );
}
