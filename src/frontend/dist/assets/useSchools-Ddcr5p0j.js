import { c as createLucideIcon, j as jsxRuntimeExports, B as Button, h as cn } from "./index-Ccq2Lbys.js";
import { u as useQuery } from "./useQuery-CruS7dgp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193", key: "yfwify" }],
  [
    "path",
    { d: "M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07", key: "jlfiyv" }
  ]
];
const CloudOff = createLucideIcon("cloud-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
function EmptyState({
  icon = "search",
  title,
  description,
  action,
  className
}) {
  const Icon = icon === "search" ? Search : CloudOff;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex flex-col items-center justify-center gap-4 py-16 text-center",
        className
      ),
      "data-ocid": "empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 28, className: "text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-foreground", children: title }),
          description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm", children: description })
        ] }),
        action && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: action.onClick,
            "data-ocid": "empty_state.primary_button",
            children: action.label
          }
        )
      ]
    }
  );
}
const SAMPLE_SCHOOLS = [
  {
    id: 1,
    name: "Embry-Riddle Aeronautical University",
    country: "United States",
    foundedYear: 1926,
    certification: "FAA",
    fleetSize: 120,
    aircraftTypes: ["Cessna 172", "Piper Archer", "Diamond DA42"],
    programs: [
      { programType: "PPL", durationWeeks: 12, costUsd: 9500 },
      { programType: "CPL", durationWeeks: 28, costUsd: 42e3 },
      { programType: "ATPL", durationWeeks: 52, costUsd: 85e3 },
      { programType: "IR", durationWeeks: 8, costUsd: 7500 }
    ],
    contactEmail: "admissions@erau.edu",
    contactPhone: "+1 (386) 226-6000",
    efficiencyRating: 5,
    reviewHighlights: [
      "World-renowned aviation faculty with airline connections",
      "Outstanding completion rates — 94% graduate on schedule",
      "Direct airline hiring partnerships with Delta, United, American"
    ],
    financing: {
      available: true,
      description: "Federal student loans, cadet programs with partner airlines, and in-house payment plans available."
    },
    createdAt: 17e8,
    updatedAt: 17e8
  },
  {
    id: 2,
    name: "Oxford Aviation Academy",
    country: "United Kingdom",
    foundedYear: 1961,
    certification: "EASA",
    fleetSize: 80,
    aircraftTypes: ["Piper PA-28", "Diamond DA40", "Beechcraft B58 Baron"],
    programs: [
      { programType: "CPL", durationWeeks: 36, costUsd: 98e3 },
      { programType: "ATPL", durationWeeks: 72, costUsd: 145e3 },
      { programType: "IR", durationWeeks: 10, costUsd: 15e3 },
      { programType: "ME", durationWeeks: 4, costUsd: 12e3 }
    ],
    contactEmail: "enquiries@oxford-aviation.com",
    contactPhone: "+44 1865 844234",
    efficiencyRating: 5,
    reviewHighlights: [
      "EASA-certified integrated ATPL programme",
      "Partnerships with Lufthansa, KLM, and easyJet",
      "State-of-the-art full-motion flight simulators"
    ],
    financing: {
      available: true,
      description: "HSBC aviation loan partnerships and UK student finance options available for eligible students."
    },
    createdAt: 17e8,
    updatedAt: 17e8
  },
  {
    id: 3,
    name: "CASA Flight Training Center",
    country: "Australia",
    foundedYear: 1998,
    certification: "CASA",
    fleetSize: 45,
    aircraftTypes: ["Cessna 152", "Cessna 172", "Piper Seminole"],
    programs: [
      { programType: "PPL", durationWeeks: 10, costUsd: 7200 },
      { programType: "CPL", durationWeeks: 24, costUsd: 38e3 },
      { programType: "CFI", durationWeeks: 12, costUsd: 14e3 }
    ],
    contactEmail: "info@casaftc.com.au",
    contactPhone: "+61 7 3000 1234",
    efficiencyRating: 4,
    reviewHighlights: [
      "Excellent year-round flying weather in Queensland",
      "Low student-to-aircraft ratio ensures fast progression",
      "Strong regional airline placement record"
    ],
    financing: {
      available: true,
      description: "Australian Government VET Student Loans and private financing through partner banks."
    },
    createdAt: 17e8,
    updatedAt: 17e8
  },
  {
    id: 4,
    name: "Emirates Aviation University",
    country: "United Arab Emirates",
    foundedYear: 1991,
    certification: "DGCA",
    fleetSize: 35,
    aircraftTypes: ["Diamond DA40", "Diamond DA42", "Beechcraft Bonanza"],
    programs: [
      { programType: "CPL", durationWeeks: 40, costUsd: 75e3 },
      { programType: "ATPL", durationWeeks: 80, costUsd: 13e4 },
      { programType: "ME", durationWeeks: 6, costUsd: 18e3 }
    ],
    contactEmail: "admissions@eau.ac.ae",
    contactPhone: "+971 4 708 0000",
    efficiencyRating: 4,
    reviewHighlights: [
      "Located at Dubai International Airport ecosystem",
      "Strong ties with Emirates and flydubai airlines",
      "Modern fleet with glass cockpit aircraft"
    ],
    financing: {
      available: false,
      description: "Currently self-funded only; payment in instalments accepted."
    },
    createdAt: 17e8,
    updatedAt: 17e8
  },
  {
    id: 5,
    name: "Aero Club de France Flight School",
    country: "France",
    foundedYear: 1898,
    certification: "EASA",
    fleetSize: 28,
    aircraftTypes: ["Robin DR-400", "Socata TB-10", "Piper PA-44"],
    programs: [
      { programType: "PPL", durationWeeks: 14, costUsd: 8800 },
      { programType: "CPL", durationWeeks: 30, costUsd: 52e3 },
      { programType: "Ultralight", durationWeeks: 6, costUsd: 3200 }
    ],
    contactEmail: "contact@aeroclub.fr",
    contactPhone: "+33 1 40 66 55 44",
    efficiencyRating: 3,
    reviewHighlights: [
      "Historic school with over a century of aviation heritage",
      "Central Paris location, excellent cultural experience",
      "Small class sizes with personal instructor attention"
    ],
    financing: {
      available: false,
      description: "No financing currently. Payment by instalments possible."
    },
    createdAt: 17e8,
    updatedAt: 17e8
  },
  {
    id: 6,
    name: "Skyline Aviation Institute",
    country: "Canada",
    foundedYear: 2005,
    certification: "ICAO",
    fleetSize: 22,
    aircraftTypes: ["Cessna 172", "Piper Arrow", "Beechcraft Duchess"],
    programs: [
      { programType: "PPL", durationWeeks: 11, costUsd: 8e3 },
      { programType: "CPL", durationWeeks: 26, costUsd: 41e3 },
      { programType: "IR", durationWeeks: 9, costUsd: 9e3 },
      { programType: "CFI", durationWeeks: 10, costUsd: 11500 }
    ],
    contactEmail: "info@skylineaviation.ca",
    contactPhone: "+1 416 555 0190",
    efficiencyRating: 4,
    reviewHighlights: [
      "Approachable instructors with major airline backgrounds",
      "Competitive pricing with zero compromise on safety standards",
      "Placement support with Air Canada and WestJet"
    ],
    financing: {
      available: true,
      description: "NSLSC government loans, RBC aviation financing, and institutional scholarship programs."
    },
    createdAt: 17e8,
    updatedAt: 17e8
  }
];
function filterSchools(schools, filter) {
  return schools.filter((s) => {
    var _a, _b;
    if (((_a = filter.countries) == null ? void 0 : _a.length) && !filter.countries.includes(s.country))
      return false;
    if ((_b = filter.programTypes) == null ? void 0 : _b.length) {
      const schoolTypes = s.programs.map((p) => p.programType);
      if (!filter.programTypes.some((pt) => schoolTypes.includes(pt)))
        return false;
    }
    if (filter.minCostUsd !== void 0) {
      const minCost = Math.min(...s.programs.map((p) => p.costUsd));
      if (minCost < filter.minCostUsd) return false;
    }
    if (filter.maxCostUsd !== void 0) {
      const minCost = Math.min(...s.programs.map((p) => p.costUsd));
      if (minCost > filter.maxCostUsd) return false;
    }
    if (filter.minEfficiencyRating !== void 0 && s.efficiencyRating < filter.minEfficiencyRating)
      return false;
    if (filter.financingAvailable === true && !s.financing.available)
      return false;
    if (filter.nameSearch) {
      const q = filter.nameSearch.toLowerCase();
      if (!s.name.toLowerCase().includes(q) && !s.country.toLowerCase().includes(q))
        return false;
    }
    return true;
  });
}
function useSchools(filter, page, pageSize = 9) {
  return useQuery({
    queryKey: ["schools", filter, page, pageSize],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      const filtered = filterSchools(SAMPLE_SCHOOLS, filter);
      const start = (page - 1) * pageSize;
      return {
        schools: filtered.slice(start, start + pageSize),
        total: filtered.length,
        page,
        pageSize
      };
    }
  });
}
function useSchool(id) {
  return useQuery({
    queryKey: ["school", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return SAMPLE_SCHOOLS.find((s) => s.id === id);
    },
    enabled: id > 0
  });
}
const ALL_COUNTRIES = [
  ...new Set(SAMPLE_SCHOOLS.map((s) => s.country))
].sort();
const ALL_PROGRAM_TYPES = [
  "PPL",
  "CPL",
  "ATPL",
  "IR",
  "ME",
  "CFI",
  "Helicopter",
  "Ultralight"
];
export {
  ALL_COUNTRIES as A,
  EmptyState as E,
  Search as S,
  ALL_PROGRAM_TYPES as a,
  useSchool as b,
  useSchools as u
};
