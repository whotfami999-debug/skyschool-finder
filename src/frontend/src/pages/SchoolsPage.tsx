import { CurrencySelector } from "@/components/CurrencySelector";
import { EmptyState } from "@/components/EmptyState";
import { FinancingBadge } from "@/components/FinancingBadge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ProgramTypeBadge } from "@/components/ProgramTypeBadge";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CURRENCIES, useCurrency } from "@/hooks/useCurrency";
import { useFilters } from "@/hooks/useFilters";
import {
  ALL_COUNTRIES,
  ALL_PROGRAM_TYPES,
  useSchools,
} from "@/hooks/useSchools";
import type { CurrencyInfo, ProgramType, School, SearchFilter } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  DollarSign,
  Filter,
  Globe,
  Plane,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const PAGE_SIZE = 9;

/* ─── helpers ────────────────────────────────────────────────────────────── */

function cheapestProgram(school: School) {
  return school.programs.reduce((min, p) =>
    p.costUsd < min.costUsd ? p : min,
  );
}

/* ─── SchoolCard ─────────────────────────────────────────────────────────── */

interface SchoolCardProps {
  school: School;
  index: number;
  format: (usd: number) => string;
  currencyInfo: CurrencyInfo;
}

function SchoolCard({ school, index, format, currencyInfo }: SchoolCardProps) {
  const cheapest = cheapestProgram(school);
  const isTopRated = school.efficiencyRating === 5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      data-ocid={`schools.item.${index + 1}`}
    >
      <Link
        to="/schools/$id"
        params={{ id: String(school.id) }}
        className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
        data-ocid={`schools.card_link.${index + 1}`}
      >
        <Card className="card-elevated hover:shadow-lg transition-smooth h-full group cursor-pointer relative overflow-hidden">
          {/* Top-rated accent line */}
          {isTopRated && (
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: "oklch(var(--accent))" }}
            />
          )}

          <CardContent className="p-5 flex flex-col gap-3 h-full">
            {/* ── Header row ── */}
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="font-display font-semibold text-foreground text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {school.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <Globe size={11} />
                  {school.country}
                  <span className="text-border">·</span>
                  Est. {school.foundedYear}
                </p>
              </div>
              {/* Efficiency rating badge — first-class priority */}
              <div
                className="rating-badge shrink-0 text-xs"
                aria-label={`Efficiency: ${school.efficiencyRating} out of 5`}
              >
                <Star size={11} fill="currentColor" />
                {school.efficiencyRating}/5
              </div>
            </div>

            {/* ── Star rating — prominent ── */}
            <div className="flex items-center gap-2">
              <StarRating
                rating={school.efficiencyRating}
                size="sm"
                showLabel={false}
              />
              <span className="text-xs font-medium text-accent">
                {school.efficiencyRating === 5
                  ? "Exceptional"
                  : school.efficiencyRating === 4
                    ? "Very Good"
                    : school.efficiencyRating === 3
                      ? "Good"
                      : school.efficiencyRating === 2
                        ? "Fair"
                        : "Basic"}{" "}
                Efficiency
              </span>
            </div>

            {/* ── Programs ── */}
            <div className="flex flex-wrap gap-1">
              {school.programs.slice(0, 3).map((p) => (
                <ProgramTypeBadge key={p.programType} type={p.programType} />
              ))}
              {school.programs.length > 3 && (
                <span className="text-xs text-muted-foreground self-center">
                  +{school.programs.length - 3} more
                </span>
              )}
            </div>

            {/* ── Financing ── */}
            <div>
              <FinancingBadge financing={school.financing} />
            </div>

            {/* ── Top review snippet ── */}
            {school.reviewHighlights[0] && (
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1 italic">
                "{school.reviewHighlights[0]}"
              </p>
            )}

            {/* ── Footer: cert + fleet + cheapest program cost ── */}
            <div className="flex items-end justify-between pt-3 border-t border-border mt-auto">
              <div className="flex flex-col gap-1">
                <Badge variant="outline" className="text-xs py-0 w-fit">
                  {school.certification}
                </Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Plane size={10} />
                  {school.fleetSize} aircraft
                </span>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">
                  {cheapest.programType} from
                </p>
                <p className="font-display font-bold text-base text-foreground">
                  {format(cheapest.costUsd)}
                </p>
                {currencyInfo.code !== "USD" && (
                  <p className="text-xs text-muted-foreground">
                    ≈ ${cheapest.costUsd.toLocaleString()} USD
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

/* ─── FilterPanel ────────────────────────────────────────────────────────── */

interface FilterPanelProps {
  filters: SearchFilter;
  setFilter: (key: keyof SearchFilter, value: unknown) => void;
  clearFilters: () => void;
  activeFilterCount: number;
  currencyInfo: CurrencyInfo;
  /** Local cost inputs (in selected currency) */
  localMinCost: string;
  localMaxCost: string;
  onMinCostChange: (v: string) => void;
  onMaxCostChange: (v: string) => void;
  onMinCostBlur: () => void;
  onMaxCostBlur: () => void;
}

function FilterPanel({
  filters,
  setFilter,
  clearFilters,
  activeFilterCount,
  currencyInfo,
  localMinCost,
  localMaxCost,
  onMinCostChange,
  onMaxCostChange,
  onMinCostBlur,
  onMaxCostBlur,
}: FilterPanelProps) {
  const [costOpen, setCostOpen] = useState(true);
  const [ratingOpen, setRatingOpen] = useState(true);

  return (
    <aside className="space-y-5" data-ocid="schools.filter_panel">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display font-semibold text-foreground flex items-center gap-2">
          <Filter size={15} />
          Filters
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="text-xs px-1.5 py-0">
              {activeFilterCount}
            </Badge>
          )}
        </h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
            data-ocid="schools.filter.clear_button"
          >
            <X size={12} /> Clear all
          </button>
        )}
      </div>

      <Separator />

      {/* Country */}
      <div data-ocid="schools.filter.countries">
        <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-1.5">
          <Globe size={13} className="text-muted-foreground" />
          Country
        </p>
        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
          {ALL_COUNTRIES.map((country) => {
            const checked = filters.countries?.includes(country) ?? false;
            return (
              <div key={country} className="flex items-center gap-2.5">
                <Checkbox
                  id={`country-${country}`}
                  checked={checked}
                  onCheckedChange={(v) => {
                    const current = filters.countries ?? [];
                    setFilter(
                      "countries",
                      v
                        ? [...current, country]
                        : current.filter((c) => c !== country),
                    );
                  }}
                  data-ocid={`schools.filter.country.${country.toLowerCase().replace(/\s+/g, "_")}`}
                />
                <Label
                  htmlFor={`country-${country}`}
                  className="text-sm text-foreground cursor-pointer"
                >
                  {country}
                </Label>
              </div>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Program type */}
      <div data-ocid="schools.filter.program_types">
        <p className="text-sm font-semibold text-foreground mb-3">
          Program Type
        </p>
        <div className="flex flex-wrap gap-1.5">
          {ALL_PROGRAM_TYPES.map((pt) => {
            const selected = filters.programTypes?.includes(pt) ?? false;
            return (
              <button
                key={pt}
                type="button"
                onClick={() => {
                  const current = filters.programTypes ?? [];
                  setFilter(
                    "programTypes",
                    selected
                      ? current.filter((p) => p !== pt)
                      : [...current, pt],
                  );
                }}
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                data-ocid={`schools.filter.program.${pt.toLowerCase()}`}
              >
                <ProgramTypeBadge
                  type={pt as ProgramType}
                  className={
                    selected
                      ? "ring-2 ring-primary ring-offset-1 cursor-pointer"
                      : "cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                  }
                />
              </button>
            );
          })}
        </div>
      </div>

      <Separator />

      {/* Cost range with currency awareness */}
      <div data-ocid="schools.filter.cost">
        <button
          type="button"
          className="flex items-center justify-between w-full text-sm font-semibold text-foreground mb-3"
          onClick={() => setCostOpen((v) => !v)}
          aria-expanded={costOpen}
        >
          <span className="flex items-center gap-1.5">
            <DollarSign size={13} className="text-muted-foreground" />
            Cost Range ({currencyInfo.code})
          </span>
          {costOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        {costOpen && (
          <div className="space-y-2">
            <div className="flex gap-2 items-center">
              <div className="relative flex-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-medium pointer-events-none">
                  {currencyInfo.symbol}
                </span>
                <Input
                  type="number"
                  placeholder="Min"
                  value={localMinCost}
                  onChange={(e) => onMinCostChange(e.target.value)}
                  onBlur={onMinCostBlur}
                  className="h-8 text-sm pl-6"
                  data-ocid="schools.filter.min_cost_input"
                />
              </div>
              <span className="text-muted-foreground text-xs shrink-0">–</span>
              <div className="relative flex-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-medium pointer-events-none">
                  {currencyInfo.symbol}
                </span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={localMaxCost}
                  onChange={(e) => onMaxCostChange(e.target.value)}
                  onBlur={onMaxCostBlur}
                  className="h-8 text-sm pl-6"
                  data-ocid="schools.filter.max_cost_input"
                />
              </div>
            </div>
            {currencyInfo.code !== "USD" && (localMinCost || localMaxCost) && (
              <p className="text-xs text-muted-foreground">
                Converted from {currencyInfo.code} to USD for filtering
              </p>
            )}
          </div>
        )}
      </div>

      <Separator />

      {/* Efficiency rating */}
      <div data-ocid="schools.filter.rating">
        <button
          type="button"
          className="flex items-center justify-between w-full text-sm font-semibold text-foreground mb-3"
          onClick={() => setRatingOpen((v) => !v)}
          aria-expanded={ratingOpen}
        >
          <span className="flex items-center gap-1.5">
            <Star size={13} className="text-accent" />
            Min Efficiency Rating
          </span>
          {ratingOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        {ratingOpen && (
          <div className="space-y-1">
            {[5, 4, 3, 2, 1].map((r) => {
              const selected = (filters.minEfficiencyRating ?? 0) === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() =>
                    setFilter("minEfficiencyRating", selected ? undefined : r)
                  }
                  className={`flex items-center gap-2 w-full rounded-lg px-2.5 py-2 transition-smooth text-left ${
                    selected
                      ? "bg-accent/10 ring-1 ring-accent/30"
                      : "hover:bg-muted"
                  }`}
                  data-ocid={`schools.filter.min_rating.${r}`}
                  aria-pressed={selected}
                >
                  <StarRating rating={r} size="sm" />
                  <span className="text-xs text-muted-foreground flex-1">
                    & above
                  </span>
                  {selected && (
                    <Badge variant="secondary" className="text-xs py-0 px-1.5">
                      ✓
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <Separator />

      {/* Financing */}
      <div data-ocid="schools.filter.financing">
        <div
          className={`flex items-center gap-2.5 p-3 rounded-lg transition-colors ${
            filters.financingAvailable
              ? "bg-accent/5 ring-1 ring-accent/20"
              : "hover:bg-muted"
          }`}
        >
          <Checkbox
            id="financing-filter"
            checked={filters.financingAvailable ?? false}
            onCheckedChange={(v) =>
              setFilter("financingAvailable", v ? true : undefined)
            }
            data-ocid="schools.filter.financing_checkbox"
          />
          <Label
            htmlFor="financing-filter"
            className="text-sm text-foreground cursor-pointer flex items-center gap-1.5 select-none"
          >
            <DollarSign size={13} className="text-success" />
            Financing Available Only
          </Label>
        </div>
      </div>
    </aside>
  );
}

/* ─── Main page ───────────────────────────────────────────────────────────── */

export default function SchoolsPage() {
  const { filters, setFilter, clearFilters, page, setPage, activeFilterCount } =
    useFilters();
  const { currency, setCurrency, format, currencyInfo } = useCurrency();
  const { data, isLoading } = useSchools(filters, page, PAGE_SIZE);

  // Local cost inputs in selected currency (converted on blur)
  const [localMinCost, setLocalMinCost] = useState("");
  const [localMaxCost, setLocalMaxCost] = useState("");

  const rate = CURRENCIES.find((c) => c.code === currency)?.rate ?? 1;

  function toUsd(displayAmount: string): number | undefined {
    const n = Number.parseFloat(displayAmount);
    if (Number.isNaN(n) || displayAmount === "") return undefined;
    return Math.round(n / rate);
  }

  function handleMinCostBlur() {
    setFilter("minCostUsd", toUsd(localMinCost));
  }

  function handleMaxCostBlur() {
    setFilter("maxCostUsd", toUsd(localMaxCost));
  }

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1;

  return (
    <div className="flex flex-col min-h-full" data-ocid="schools.page">
      {/* Page header */}
      <div className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Top row: title + controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display font-bold text-2xl text-foreground flex items-center gap-2">
                <Plane size={22} className="text-primary" />
                Browse Flight Schools
              </h1>
              <AnimatePresence mode="wait">
                {data && (
                  <motion.p
                    key={data.total}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-muted-foreground mt-0.5"
                  >
                    {data.total === 0
                      ? "No schools match your filters"
                      : `${data.total} ${data.total === 1 ? "school" : "schools"} found`}
                    {activeFilterCount > 0 &&
                      ` · ${activeFilterCount} filter${activeFilterCount > 1 ? "s" : ""} active`}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Currency selector — always visible */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted-foreground hidden sm:inline">
                  Currency:
                </span>
                <CurrencySelector
                  value={currency}
                  onChange={(c) => {
                    setLocalMinCost("");
                    setLocalMaxCost("");
                    setFilter("minCostUsd", undefined);
                    setFilter("maxCostUsd", undefined);
                    setCurrency(c);
                  }}
                />
              </div>

              {/* Clear filters — visible when active */}
              {activeFilterCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="gap-1.5 text-muted-foreground hover:text-destructive h-8"
                  data-ocid="schools.header.clear_button"
                >
                  <X size={14} />
                  Clear filters
                  <Badge
                    variant="secondary"
                    className="text-xs px-1.5 py-0 ml-0.5"
                  >
                    {activeFilterCount}
                  </Badge>
                </Button>
              )}

              {/* Mobile filter trigger */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="lg:hidden gap-2 h-8"
                    data-ocid="schools.mobile_filter_button"
                  >
                    <SlidersHorizontal size={15} />
                    Filters
                    {activeFilterCount > 0 && (
                      <Badge
                        variant="secondary"
                        className="h-4 w-4 p-0 flex items-center justify-center text-xs"
                      >
                        {activeFilterCount}
                      </Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="overflow-y-auto w-80"
                  data-ocid="schools.filter_sheet"
                >
                  <SheetHeader className="mb-5">
                    <SheetTitle>Filter Schools</SheetTitle>
                  </SheetHeader>
                  <FilterPanel
                    filters={filters}
                    setFilter={setFilter}
                    clearFilters={clearFilters}
                    activeFilterCount={activeFilterCount}
                    currencyInfo={currencyInfo}
                    localMinCost={localMinCost}
                    localMaxCost={localMaxCost}
                    onMinCostChange={setLocalMinCost}
                    onMaxCostChange={setLocalMaxCost}
                    onMinCostBlur={handleMinCostBlur}
                    onMaxCostBlur={handleMaxCostBlur}
                  />
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative mt-4 max-w-lg">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <Input
              placeholder="Search by school name or country…"
              value={filters.nameSearch ?? ""}
              onChange={(e) =>
                setFilter("nameSearch", e.target.value || undefined)
              }
              className="pl-9 h-9"
              data-ocid="schools.search_input"
            />
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <div className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24 bg-card border border-border rounded-xl p-5 shadow-sm">
              <FilterPanel
                filters={filters}
                setFilter={setFilter}
                clearFilters={clearFilters}
                activeFilterCount={activeFilterCount}
                currencyInfo={currencyInfo}
                localMinCost={localMinCost}
                localMaxCost={localMaxCost}
                onMinCostChange={setLocalMinCost}
                onMaxCostChange={setLocalMaxCost}
                onMinCostBlur={handleMinCostBlur}
                onMaxCostBlur={handleMaxCostBlur}
              />
            </div>
          </div>

          {/* School grid */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-24 gap-3">
                <LoadingSpinner size="lg" />
                <p className="text-sm text-muted-foreground animate-pulse">
                  Finding the best schools for you…
                </p>
              </div>
            ) : !data?.schools.length ? (
              <EmptyState
                icon="search"
                title="No schools match your filters"
                description="Try adjusting or clearing some filters to see more results."
                action={{ label: "Clear all filters", onClick: clearFilters }}
              />
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  <AnimatePresence>
                    {data.schools.map((school, i) => (
                      <SchoolCard
                        key={school.id}
                        school={school}
                        index={i}
                        format={format}
                        currencyInfo={currencyInfo}
                      />
                    ))}
                  </AnimatePresence>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div
                    className="flex items-center justify-center gap-3 mt-10"
                    data-ocid="schools.pagination"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(page - 1)}
                      disabled={page <= 1}
                      data-ocid="schools.pagination_prev"
                    >
                      ← Previous
                    </Button>
                    <span className="text-sm text-muted-foreground tabular-nums px-2">
                      Page {page} of {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(page + 1)}
                      disabled={page >= totalPages}
                      data-ocid="schools.pagination_next"
                    >
                      Next →
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
