import { c as createLucideIcon, j as jsxRuntimeExports, P as Plane, B as Button, L as Link, G as Globe } from "./index-Ccq2Lbys.js";
import { S as StarRating, P as ProgramTypeBadge, F as FinancingBadge } from "./StarRating-BjB67K2k.js";
import { B as Badge, S as Star } from "./badge-DHEQVSP-.js";
import { m as motion, C as Card, a as CardContent } from "./proxy-DYLHHmGX.js";
import { A as ArrowRight } from "./arrow-right-CF-vU0k0.js";
import { B as BookOpen, C as CircleCheckBig } from "./circle-check-big-CDJcWSkJ.js";
import { D as DollarSign, F as Funnel } from "./funnel-ioxay9wL.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const STATS = [
  { icon: Globe, label: "Countries", value: "40+" },
  { icon: BookOpen, label: "Flight Schools", value: "200+" },
  { icon: Star, label: "Avg Rating", value: "4.2★" },
  { icon: DollarSign, label: "Financing Options", value: "60%" }
];
const FEATURES = [
  {
    icon: Funnel,
    title: "Precision Filtering",
    description: "Filter by country, program type, cost range, efficiency rating, and financing availability — all at once."
  },
  {
    icon: Star,
    title: "Efficiency Ratings",
    description: "Every school is rated 1–5 stars for training efficiency, pass rates, and graduate placement success."
  },
  {
    icon: DollarSign,
    title: "Financing Visibility",
    description: "See cadet programs, bank loan partnerships, and payment plans upfront — no need to dig through PDFs."
  },
  {
    icon: Globe,
    title: "Multi-Currency",
    description: "Compare costs in USD, EUR, GBP, AUD, or AED. Switch currencies instantly across the entire directory."
  },
  {
    icon: TrendingUp,
    title: "Career Outcomes",
    description: "Read review highlights and airline placement rates straight from the school cards."
  },
  {
    icon: CircleCheckBig,
    title: "Certification Standards",
    description: "Filter by FAA, EASA, CASA, ICAO, and other global regulatory bodies to match your career destination."
  }
];
const FEATURED_SCHOOLS = [
  {
    id: 1,
    name: "Embry-Riddle Aeronautical",
    country: "United States",
    rating: 5,
    programs: ["CPL", "ATPL"],
    minCost: 42e3,
    financing: {
      available: true,
      description: "Cadet programs with partner airlines and payment plans."
    },
    highlight: "Direct airline hiring partnerships with Delta, United & American"
  },
  {
    id: 2,
    name: "Oxford Aviation Academy",
    country: "United Kingdom",
    rating: 5,
    programs: ["ATPL", "IR"],
    minCost: 98e3,
    financing: {
      available: true,
      description: "HSBC bank loans and student finance available."
    },
    highlight: "EASA-certified integrated ATPL — Lufthansa & KLM partnerships"
  },
  {
    id: 3,
    name: "CASA Flight Training Center",
    country: "Australia",
    rating: 4,
    programs: ["PPL", "CPL"],
    minCost: 7200,
    financing: {
      available: true,
      description: "Australian Government VET Student Loans available."
    },
    highlight: "Year-round Queensland flying weather, 94% completion rate"
  }
];
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden bg-primary text-primary-foreground",
        "data-ocid": "home.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center opacity-20",
              style: {
                backgroundImage: "url(/assets/generated/hero-aviation.dim_1200x600.jpg)"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 sky-gradient opacity-80",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6, ease: "easeOut" },
              className: "max-w-3xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "secondary",
                    className: "mb-4 bg-white/20 text-white border-white/30 hover:bg-white/20",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { size: 12, className: "mr-1.5 rotate-45" }),
                      "The Global Flight School Directory"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 text-white", children: [
                  "Find Your Perfect",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative inline-block", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10", children: "Flying School" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "absolute bottom-1 left-0 right-0 h-3 bg-accent/40 rounded",
                        "aria-hidden": "true"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl", children: "Compare flight schools worldwide by cost, programs, efficiency ratings, and financing options. Filter by country, certification, and more — all in your preferred currency." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      size: "lg",
                      className: "bg-white text-primary hover:bg-white/90 font-semibold shadow-lg",
                      "data-ocid": "home.hero.browse_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/schools", children: [
                        "Browse Flight Schools",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18, className: "ml-2" })
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      size: "lg",
                      variant: "outline",
                      className: "border-white/40 text-white hover:bg-white/10",
                      "data-ocid": "home.hero.learn_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", children: "How It Works" })
                    }
                  )
                ] })
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-card border-b border-border",
        "data-ocid": "home.stats_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: STATS.map(({ icon: Icon, label, value }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.1, duration: 0.4 },
            className: "flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground", children: value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
              ] })
            ]
          },
          label
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-background py-16",
        "data-ocid": "home.featured_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "flex items-end justify-between mb-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary uppercase tracking-wider mb-1", children: "Top Rated" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground", children: "Featured Schools" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    variant: "ghost",
                    size: "sm",
                    "data-ocid": "home.featured.view_all_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/schools", children: [
                      "View all ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14, className: "ml-1" })
                    ] })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: FEATURED_SCHOOLS.map((school, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.12, duration: 0.5 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/schools/$id",
                  params: { id: String(school.id) },
                  "data-ocid": `home.featured.item.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated hover:shadow-md transition-smooth h-full group cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex flex-col gap-4 h-full", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-tight group-hover:text-primary transition-colors line-clamp-2", children: school.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 11 }),
                          school.country
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rating-badge shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 12 }),
                        school.rating,
                        "/5"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: school.rating, size: "sm" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: school.programs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProgramTypeBadge, { type: p }, p)) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FinancingBadge, { financing: school.financing }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-2", children: school.highlight }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-border", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Programs from" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-foreground", children: [
                        "$",
                        school.minCost.toLocaleString()
                      ] })
                    ] })
                  ] }) })
                }
              )
            },
            school.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/30 py-16 border-t border-border",
        "data-ocid": "home.features_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary uppercase tracking-wider mb-2", children: "Why SkySchool Finder" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground mb-3", children: "Everything You Need to Decide" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "We built the tool we wish we had when starting our aviation journey — comprehensive, honest, and fast." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: FEATURES.map(({ icon: Icon, title, description }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: i % 2 === 0 ? -16 : 16 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.08, duration: 0.45 },
              className: "bg-card border border-border rounded-xl p-5 flex gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: "text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: description })
                ] })
              ]
            },
            title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary py-16", "data-ocid": "home.cta_section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        className: "space-y-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-primary-foreground", children: "Your Aviation Career Starts Here" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 max-w-lg mx-auto", children: "Join thousands of aspiring pilots who found their perfect school using SkySchool Finder." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "lg",
              className: "bg-white text-primary hover:bg-white/90 font-semibold",
              "data-ocid": "home.cta.browse_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/schools", children: [
                "Start Exploring Schools",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18, className: "ml-2" })
              ] })
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  HomePage as default
};
