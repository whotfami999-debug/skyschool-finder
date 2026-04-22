import { CurrencySelector } from "@/components/CurrencySelector";
import { EmptyState } from "@/components/EmptyState";
import { FinancingBadge } from "@/components/FinancingBadge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ProgramTypeBadge } from "@/components/ProgramTypeBadge";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCurrency } from "@/hooks/useCurrency";
import { useSchool } from "@/hooks/useSchools";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BadgeDollarSign,
  BookOpen,
  Calendar,
  CheckCircle,
  CreditCard,
  Globe,
  Landmark,
  Mail,
  Phone,
  Plane,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

export default function SchoolDetailPage() {
  const { id } = useParams({ from: "/schools/$id" });
  const schoolId = Number(id ?? "0");
  const { data: school, isLoading } = useSchool(schoolId);
  const { currency, setCurrency, format } = useCurrency();

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center py-24">
        <LoadingSpinner size="lg" label="Loading school details..." />
      </div>
    );
  }

  if (!school) {
    return (
      <div className="flex-1 flex items-center justify-center py-24">
        <EmptyState
          icon="empty"
          title="School not found"
          description="This school may have been removed or the link is incorrect."
          action={{
            label: "Back to schools",
            onClick: () => window.history.back(),
          }}
        />
      </div>
    );
  }

  const lowestCost = Math.min(...school.programs.map((p) => p.costUsd));
  const highestCost = Math.max(...school.programs.map((p) => p.costUsd));
  const isTopRated = school.efficiencyRating >= 4;

  return (
    <div className="flex flex-col" data-ocid="school_detail.page">
      {/* Nav bar */}
      <div className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="shrink-0"
            data-ocid="school_detail.back_button"
          >
            <Link to="/schools">
              <ArrowLeft size={15} className="mr-1.5" />
              Back to Schools
            </Link>
          </Button>
          <CurrencySelector value={currency} onChange={setCurrency} />
        </div>
      </div>

      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* ── Hero card ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Card className="card-elevated overflow-hidden">
            <div className="h-1.5 sky-gradient" />
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Left: identity */}
                <div className="flex-1 min-w-0 space-y-5">
                  {/* Badges row */}
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="outline"
                      className="text-xs font-semibold tracking-wide uppercase"
                    >
                      {school.certification}
                    </Badge>
                    {school.financing.available && (
                      <span
                        className="financing-pill"
                        data-ocid="school_detail.financing_hero_badge"
                      >
                        <BadgeDollarSign size={12} />
                        Financing Available
                      </span>
                    )}
                  </div>

                  {/* Name + meta */}
                  <div>
                    <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground leading-tight">
                      {school.name}
                    </h1>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-2.5 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Globe size={14} className="text-primary/70" />
                        {school.country}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-primary/70" />
                        Est. {school.foundedYear}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Plane size={14} className="text-primary/70" />
                        {school.fleetSize} aircraft
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users size={14} className="text-primary/70" />
                        {school.programs.length} programs
                      </span>
                    </div>
                  </div>

                  {/* Efficiency rating — prominent */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
                        School Efficiency
                      </p>
                      <StarRating
                        rating={school.efficiencyRating}
                        size="lg"
                        showLabel
                      />
                    </div>
                    {isTopRated && (
                      <span className="rating-badge mt-4">
                        <Star size={12} />
                        Top-Rated School
                      </span>
                    )}
                  </div>

                  {/* Fleet */}
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Fleet Includes
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {school.aircraftTypes.map((a) => (
                        <Badge key={a} variant="secondary" className="text-xs">
                          {a}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: cost snapshot */}
                <div className="md:w-52 shrink-0 rounded-xl border border-border bg-muted/40 p-5 space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Starting from
                    </p>
                    <p className="font-display font-bold text-3xl text-foreground tabular-nums">
                      {format(lowestCost)}
                    </p>
                    {lowestCost !== highestCost && (
                      <p className="text-xs text-muted-foreground">
                        up to {format(highestCost)}
                      </p>
                    )}
                  </div>

                  <Separator />

                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Certification
                    </p>
                    <div className="flex items-center gap-1.5">
                      <Shield size={14} className="text-primary shrink-0" />
                      <span className="text-sm font-semibold text-foreground">
                        {school.certification}
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Financing
                    </p>
                    <FinancingBadge financing={school.financing} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Financing section (priority — full card when available) ── */}
        {school.financing.available && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.45 }}
          >
            <Card
              className="card-elevated overflow-hidden border-success/30"
              data-ocid="school_detail.financing_section"
              style={{ borderColor: "oklch(var(--success) / 0.4)" }}
            >
              <div
                className="h-1"
                style={{ background: "oklch(var(--success))" }}
              />
              <CardHeader className="pb-3 pt-5">
                <CardTitle className="font-display text-lg flex items-center gap-2.5">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "oklch(var(--success) / 0.15)" }}
                  >
                    <Landmark
                      size={16}
                      style={{ color: "oklch(var(--success))" }}
                    />
                  </span>
                  <span>Financing & Loan Options</span>
                  <span
                    className="ml-auto text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{
                      background: "oklch(var(--success) / 0.15)",
                      color: "oklch(var(--success))",
                    }}
                    data-ocid="school_detail.financing_available_tag"
                  >
                    Available
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <p className="text-sm text-foreground leading-relaxed mb-4">
                  {school.financing.description}
                </p>
                <FinancingBadge
                  financing={school.financing}
                  data-ocid="school_detail.financing_type_badges"
                />
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ── Programs + Contact (side-by-side) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Programs table */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.45 }}
          >
            <Card className="card-elevated h-full">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-lg flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <BookOpen size={15} className="text-primary" />
                  </span>
                  Training Programs
                </CardTitle>
              </CardHeader>
              <CardContent
                className="space-y-2.5"
                data-ocid="school_detail.programs_list"
              >
                {school.programs.map((program, i) => (
                  <div
                    key={`${program.programType}-${i}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/40 border border-border hover:bg-muted/70 transition-colors"
                    data-ocid={`school_detail.program.item.${i + 1}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ProgramTypeBadge type={program.programType} />
                      <span className="text-sm text-muted-foreground tabular-nums shrink-0">
                        {program.durationWeeks}w
                      </span>
                    </div>
                    <span className="font-display font-bold text-foreground tabular-nums text-sm">
                      {format(program.costUsd)}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact card */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
          >
            <Card className="card-elevated h-full">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-lg">Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail size={14} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${school.contactEmail}`}
                      className="text-sm text-primary hover:underline break-all"
                      data-ocid="school_detail.contact.email_link"
                    >
                      {school.contactEmail}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone size={14} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Phone
                    </p>
                    <a
                      href={`tel:${school.contactPhone}`}
                      className="text-sm text-foreground hover:text-primary transition-colors"
                      data-ocid="school_detail.contact.phone_link"
                    >
                      {school.contactPhone}
                    </a>
                  </div>
                </div>

                <Separator />

                {/* Fleet + Cert */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <Plane size={14} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Fleet Size
                    </p>
                    <p className="text-sm text-foreground">
                      {school.fleetSize} aircraft
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <Shield size={14} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Certification Body
                    </p>
                    <p className="text-sm text-foreground font-semibold">
                      {school.certification}
                    </p>
                  </div>
                </div>

                {/* Financing quick-view */}
                {!school.financing.available && (
                  <>
                    <Separator />
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <CreditCard
                          size={14}
                          className="text-muted-foreground"
                        />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-0.5">
                          Financing
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {school.financing.description}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* ── Student review highlights ── */}
        {school.reviewHighlights.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
          >
            <Card
              className="card-elevated"
              data-ocid="school_detail.reviews_section"
            >
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-lg flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Star size={15} className="text-accent" />
                  </span>
                  Why Students Choose This School
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {school.reviewHighlights.map((highlight, i) => (
                    <div
                      key={`highlight-${i + 1}`}
                      className="flex items-start gap-3 p-3.5 rounded-lg bg-muted/30 border border-border/60"
                      data-ocid={`school_detail.highlight.item.${i + 1}`}
                    >
                      <CheckCircle
                        size={16}
                        className="shrink-0 mt-0.5"
                        style={{ color: "oklch(var(--success))" }}
                      />
                      <p className="text-sm text-foreground leading-relaxed">
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* ── Bottom CTA ── */}
        <motion.div
          className="pb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.4 }}
        >
          <div className="flex items-center justify-between flex-wrap gap-3">
            <Button
              asChild
              variant="outline"
              data-ocid="school_detail.back_bottom_button"
            >
              <Link to="/schools">
                <ArrowLeft size={15} className="mr-1.5" />
                Back to Schools
              </Link>
            </Button>
            <Button asChild data-ocid="school_detail.contact_cta_button">
              <a href={`mailto:${school.contactEmail}`}>
                <Mail size={15} className="mr-1.5" />
                Contact School
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
