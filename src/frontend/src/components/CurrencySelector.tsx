import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CURRENCIES } from "@/hooks/useCurrency";
import { cn } from "@/lib/utils";
import type { Currency } from "@/types";

interface CurrencySelectorProps {
  value: Currency;
  onChange: (currency: Currency) => void;
  className?: string;
}

export function CurrencySelector({
  value,
  onChange,
  className,
}: CurrencySelectorProps) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as Currency)}>
      <SelectTrigger
        className={cn("w-[110px] h-8 text-sm", className)}
        data-ocid="currency.select"
        aria-label="Select display currency"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {CURRENCIES.map((c) => (
          <SelectItem
            key={c.code}
            value={c.code}
            data-ocid={`currency.option.${c.code.toLowerCase()}`}
          >
            <span className="font-medium">{c.symbol}</span>
            <span className="ml-1.5 text-muted-foreground">{c.code}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
