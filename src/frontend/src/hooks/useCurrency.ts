import type { Currency, CurrencyInfo } from "@/types";
import { useCallback, useState } from "react";

export const CURRENCIES: CurrencyInfo[] = [
  { code: "USD", symbol: "$", name: "US Dollar", rate: 1.0 },
  { code: "EUR", symbol: "€", name: "Euro", rate: 0.92 },
  { code: "GBP", symbol: "£", name: "British Pound", rate: 0.79 },
  { code: "AUD", symbol: "A$", name: "Australian Dollar", rate: 1.53 },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham", rate: 3.67 },
];

export function useCurrency() {
  const [currency, setCurrency] = useState<Currency>("USD");

  const currencyInfo =
    CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];

  const convert = useCallback(
    (amountUsd: number): number => {
      return Math.round(amountUsd * currencyInfo.rate);
    },
    [currencyInfo.rate],
  );

  const format = useCallback(
    (amountUsd: number): string => {
      const converted = convert(amountUsd);
      return `${currencyInfo.symbol}${converted.toLocaleString()}`;
    },
    [convert, currencyInfo.symbol],
  );

  return {
    currency,
    setCurrency,
    currencyInfo,
    convert,
    format,
    currencies: CURRENCIES,
  };
}
