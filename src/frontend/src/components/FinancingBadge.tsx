import { cn } from "@/lib/utils";
import type { FinancingOption } from "@/types";
import { BadgeDollarSign, CreditCard, Landmark } from "lucide-react";

interface FinancingBadgeProps {
  financing: FinancingOption;
  className?: string;
}

function detectTypes(description: string) {
  const desc = description.toLowerCase();
  return {
    cadet: desc.includes("cadet"),
    bank:
      desc.includes("bank") ||
      desc.includes("loan") ||
      desc.includes("hsbc") ||
      desc.includes("rbc"),
    plan:
      desc.includes("payment plan") ||
      desc.includes("instalment") ||
      desc.includes("installment"),
  };
}

export function FinancingBadge({ financing, className }: FinancingBadgeProps) {
  if (!financing.available) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-border text-muted-foreground text-xs font-medium",
          className,
        )}
        data-ocid="financing.unavailable_badge"
      >
        No Financing
      </span>
    );
  }

  const types = detectTypes(financing.description);

  return (
    <span
      className={cn("inline-flex flex-wrap items-center gap-1", className)}
      data-ocid="financing.available_badges"
    >
      {types.cadet && (
        <span className="financing-pill">
          <BadgeDollarSign size={12} />
          Cadet Program
        </span>
      )}
      {types.bank && (
        <span className="financing-pill">
          <Landmark size={12} />
          Bank Loans
        </span>
      )}
      {types.plan && (
        <span className="financing-pill">
          <CreditCard size={12} />
          Payment Plans
        </span>
      )}
      {!types.cadet && !types.bank && !types.plan && (
        <span className="financing-pill">
          <BadgeDollarSign size={12} />
          Financing Available
        </span>
      )}
    </span>
  );
}
