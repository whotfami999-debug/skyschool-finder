import type { ProgramType, SearchFilter } from "@/types";
import { useCallback, useSyncExternalStore } from "react";

function getSearch() {
  return typeof window !== "undefined" ? window.location.search : "";
}

function subscribeToPopState(cb: () => void) {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
}

function parseNum(val: string | null): number | undefined {
  if (!val) return undefined;
  const n = Number(val);
  return Number.isNaN(n) ? undefined : n;
}

function parseBool(val: string | null): boolean | undefined {
  if (val === null) return undefined;
  return val === "true";
}

function parseList(val: string | null): string[] | undefined {
  if (!val) return undefined;
  const arr = val.split(",").filter(Boolean);
  return arr.length > 0 ? arr : undefined;
}

export function useFilters() {
  const searchString = useSyncExternalStore(
    subscribeToPopState,
    getSearch,
    () => "",
  );
  const searchParams = new URLSearchParams(searchString);

  const filters: SearchFilter = {
    countries: parseList(searchParams.get("countries")),
    programTypes: parseList(searchParams.get("programTypes")) as
      | ProgramType[]
      | undefined,
    minCostUsd: parseNum(searchParams.get("minCost")),
    maxCostUsd: parseNum(searchParams.get("maxCost")),
    minEfficiencyRating: parseNum(searchParams.get("minRating")),
    financingAvailable: parseBool(searchParams.get("financing")),
    nameSearch: searchParams.get("q") ?? undefined,
  };

  const updateSearch = useCallback(
    (updater: (prev: URLSearchParams) => URLSearchParams) => {
      const current = new URLSearchParams(window.location.search);
      const next = updater(current);
      const newSearch = next.toString();
      const newUrl = `${window.location.pathname}${newSearch ? `?${newSearch}` : ""}`;
      window.history.pushState(null, "", newUrl);
      window.dispatchEvent(new PopStateEvent("popstate"));
    },
    [],
  );

  const setFilter = useCallback(
    (key: keyof SearchFilter, value: unknown) => {
      updateSearch((prev) => {
        const next = new URLSearchParams(prev);
        const paramMap: Record<keyof SearchFilter, string> = {
          countries: "countries",
          programTypes: "programTypes",
          minCostUsd: "minCost",
          maxCostUsd: "maxCost",
          minEfficiencyRating: "minRating",
          financingAvailable: "financing",
          nameSearch: "q",
        };
        const param = paramMap[key];
        if (value === undefined || value === null || value === "") {
          next.delete(param);
        } else if (Array.isArray(value)) {
          if (value.length === 0) next.delete(param);
          else next.set(param, (value as string[]).join(","));
        } else {
          next.set(param, String(value));
        }
        next.delete("page");
        return next;
      });
    },
    [updateSearch],
  );

  const clearFilters = useCallback(() => {
    window.history.pushState(null, "", window.location.pathname);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);

  const page = parseNum(searchParams.get("page")) ?? 1;
  const setPage = useCallback(
    (p: number) => {
      updateSearch((prev) => {
        const next = new URLSearchParams(prev);
        next.set("page", String(p));
        return next;
      });
    },
    [updateSearch],
  );

  const activeFilterCount = [
    filters.countries?.length,
    filters.programTypes?.length,
    filters.minCostUsd,
    filters.maxCostUsd,
    filters.minEfficiencyRating,
    filters.financingAvailable,
  ].filter((v) => v !== undefined && v !== null && v !== false).length;

  return { filters, setFilter, clearFilters, page, setPage, activeFilterCount };
}
