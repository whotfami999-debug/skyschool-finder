import { FinancingBadge } from "@/components/FinancingBadge";
import { ProgramTypeBadge } from "@/components/ProgramTypeBadge";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  DollarSign,
  Filter,
  Globe,
  Plane,
  Star,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";

const STATS = [
  { icon: Globe, label: "Countries", value: "40+" },
  { icon: BookOpen, label: "Flight Schools", value: "200+" },
  { icon: Star, label: "Avg Rating", value: "4.2★" },
  { icon: DollarSign, label: "Financing Options", value: "60%" },
];

const FEATURES = [
  {
    icon: Filter,
    title: "Precision Filtering",
    description:
      "Filter by country, program type, cost range, efficiency rating, and financing availability — all at once.",
  },
  {
    icon: Star,
    title: "Efficiency Ratings",
    description:
      "Every school is rated 1–5 stars for training efficiency, pass rates, and graduate placement success.",
  },
  {
    icon: DollarSign,
    title: "Financing Visibility",
    description:
      "See cadet programs, bank loan partnerships, and payment plans upfront — no need to dig through PDFs.",
  },
  {
    icon: Globe,
    title: "Multi-Currency",
    description:
      "Compare costs in USD, EUR, GBP, AUD, or AED. Switch currencies instantly across the entire directory.",
  },
  {
    icon: TrendingUp,
    title: "Career Outcomes",
    description:
      "Read review highlights and airline placement rates straight from the school cards.",
  },
  {
    icon: CheckCircle,
    title: "Certification Standards",
    description:
      "Filter by FAA, EASA, CASA, ICAO, and other global regulatory bodies to match your career destination.",
  },
];

const FEATURED_SCHOOLS = [
  {
    id: 1,
    name: "Embry-Riddle Aeronautical",
    country: "United States",
    rating: 5,
    programs: ["CPL", "ATPL"] as const,
    minCost: 42000,
    financing: {
      available: true,
      description: "Cadet programs with partner airlines and payment plans.",
    },
    highlight:
      "Direct airline hiring partnerships with Delta, United & American",
  },
  {
    id: 2,
    name: "Oxford Aviation Academy",
    country: "United Kingdom",
    rating: 5,
    programs: ["ATPL", "IR"] as const,
    minCost: 98000,
    financing: {
      available: true,
      description: "HSBC bank loans and student finance available.",
    },
    highlight: "EASA-certified integrated ATPL — Lufthansa & KLM partnerships",
  },
  {
    id: 3,
    name: "CASA Flight Training Center",
    country: "Australia",
    rating: 4,
    programs: ["PPL", "CPL"] as const,
    minCost: 7200,
    financing: {
      available: true,
      description: "Australian Government VET Student Loans available.",
    },
    highlight: "Year-round Queensland flying weather, 94% completion rate",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-primary text-primary-foreground"
        data-ocid="home.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url(/assets/generated/hero-aviation.dim_1200x600.jpg)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 sky-gradient opacity-80"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <Badge
              variant="secondary"
              className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/20"
            >
              <Plane size={12} className="mr-1.5 rotate-45" />
              The Global Flight School Directory
            </Badge>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 text-white">
              Find Your Perfect{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Flying School</span>
                <span
                  className="absolute bottom-1 left-0 right-0 h-3 bg-accent/40 rounded"
                  aria-hidden="true"
                />
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl">
              Compare flight schools worldwide by cost, programs, efficiency
              ratings, and financing options. Filter by country, certification,
              and more — all in your preferred currency.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold shadow-lg"
                data-ocid="home.hero.browse_button"
              >
                <Link to="/schools">
                  Browse Flight Schools
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10"
                data-ocid="home.hero.learn_button"
              >
                <Link to="/about">How It Works</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section
        className="bg-card border-b border-border"
        data-ocid="home.stats_section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-primary" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-foreground">
                    {value}
                  </p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured schools */}
      <section
        className="bg-background py-16"
        data-ocid="home.featured_section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-end justify-between mb-8"
          >
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-1">
                Top Rated
              </p>
              <h2 className="font-display font-bold text-3xl text-foreground">
                Featured Schools
              </h2>
            </div>
            <Button
              asChild
              variant="ghost"
              size="sm"
              data-ocid="home.featured.view_all_button"
            >
              <Link to="/schools">
                View all <ArrowRight size={14} className="ml-1" />
              </Link>
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_SCHOOLS.map((school, i) => (
              <motion.div
                key={school.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                <Link
                  to="/schools/$id"
                  params={{ id: String(school.id) }}
                  data-ocid={`home.featured.item.${i + 1}`}
                >
                  <Card className="card-elevated hover:shadow-md transition-smooth h-full group cursor-pointer">
                    <CardContent className="p-5 flex flex-col gap-4 h-full">
                      {/* Header row */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-display font-semibold text-foreground text-base leading-tight group-hover:text-primary transition-colors line-clamp-2">
                            {school.name}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                            <Globe size={11} />
                            {school.country}
                          </p>
                        </div>
                        <div className="rating-badge shrink-0">
                          <Star size={12} />
                          {school.rating}/5
                        </div>
                      </div>

                      {/* Stars */}
                      <StarRating rating={school.rating} size="sm" />

                      {/* Programs */}
                      <div className="flex flex-wrap gap-1.5">
                        {school.programs.map((p) => (
                          <ProgramTypeBadge key={p} type={p} />
                        ))}
                      </div>

                      {/* Financing */}
                      <FinancingBadge financing={school.financing} />

                      {/* Highlight */}
                      <p className="text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-2">
                        {school.highlight}
                      </p>

                      {/* Cost */}
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <span className="text-xs text-muted-foreground">
                          Programs from
                        </span>
                        <span className="font-display font-bold text-foreground">
                          ${school.minCost.toLocaleString()}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className="bg-muted/30 py-16 border-t border-border"
        data-ocid="home.features_section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
              Why SkySchool Finder
            </p>
            <h2 className="font-display font-bold text-3xl text-foreground mb-3">
              Everything You Need to Decide
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We built the tool we wish we had when starting our aviation
              journey — comprehensive, honest, and fast.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                className="bg-card border border-border rounded-xl p-5 flex gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16" data-ocid="home.cta_section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-display font-bold text-3xl text-primary-foreground">
              Your Aviation Career Starts Here
            </h2>
            <p className="text-primary-foreground/80 max-w-lg mx-auto">
              Join thousands of aspiring pilots who found their perfect school
              using SkySchool Finder.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold"
              data-ocid="home.cta.browse_button"
            >
              <Link to="/schools">
                Start Exploring Schools
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
