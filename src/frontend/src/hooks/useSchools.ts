import type {
  CertificationType,
  PaginatedResult,
  ProgramType,
  School,
  SearchFilter,
} from "@/types";
import { useQuery } from "@tanstack/react-query";

// --- Sample data (used as fallback while backend is empty) ---
const SAMPLE_SCHOOLS: School[] = [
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
      { programType: "CPL", durationWeeks: 28, costUsd: 42000 },
      { programType: "ATPL", durationWeeks: 52, costUsd: 85000 },
      { programType: "IR", durationWeeks: 8, costUsd: 7500 },
    ],
    contactEmail: "admissions@erau.edu",
    contactPhone: "+1 (386) 226-6000",
    efficiencyRating: 5,
    reviewHighlights: [
      "World-renowned aviation faculty with airline connections",
      "Outstanding completion rates — 94% graduate on schedule",
      "Direct airline hiring partnerships with Delta, United, American",
    ],
    financing: {
      available: true,
      description:
        "Federal student loans, cadet programs with partner airlines, and in-house payment plans available.",
    },
    createdAt: 1700000000,
    updatedAt: 1700000000,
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
      { programType: "CPL", durationWeeks: 36, costUsd: 98000 },
      { programType: "ATPL", durationWeeks: 72, costUsd: 145000 },
      { programType: "IR", durationWeeks: 10, costUsd: 15000 },
      { programType: "ME", durationWeeks: 4, costUsd: 12000 },
    ],
    contactEmail: "enquiries@oxford-aviation.com",
    contactPhone: "+44 1865 844234",
    efficiencyRating: 5,
    reviewHighlights: [
      "EASA-certified integrated ATPL programme",
      "Partnerships with Lufthansa, KLM, and easyJet",
      "State-of-the-art full-motion flight simulators",
    ],
    financing: {
      available: true,
      description:
        "HSBC aviation loan partnerships and UK student finance options available for eligible students.",
    },
    createdAt: 1700000000,
    updatedAt: 1700000000,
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
      { programType: "CPL", durationWeeks: 24, costUsd: 38000 },
      { programType: "CFI", durationWeeks: 12, costUsd: 14000 },
    ],
    contactEmail: "info@casaftc.com.au",
    contactPhone: "+61 7 3000 1234",
    efficiencyRating: 4,
    reviewHighlights: [
      "Excellent year-round flying weather in Queensland",
      "Low student-to-aircraft ratio ensures fast progression",
      "Strong regional airline placement record",
    ],
    financing: {
      available: true,
      description:
        "Australian Government VET Student Loans and private financing through partner banks.",
    },
    createdAt: 1700000000,
    updatedAt: 1700000000,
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
      { programType: "CPL", durationWeeks: 40, costUsd: 75000 },
      { programType: "ATPL", durationWeeks: 80, costUsd: 130000 },
      { programType: "ME", durationWeeks: 6, costUsd: 18000 },
    ],
    contactEmail: "admissions@eau.ac.ae",
    contactPhone: "+971 4 708 0000",
    efficiencyRating: 4,
    reviewHighlights: [
      "Located at Dubai International Airport ecosystem",
      "Strong ties with Emirates and flydubai airlines",
      "Modern fleet with glass cockpit aircraft",
    ],
    financing: {
      available: false,
      description:
        "Currently self-funded only; payment in instalments accepted.",
    },
    createdAt: 1700000000,
    updatedAt: 1700000000,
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
      { programType: "CPL", durationWeeks: 30, costUsd: 52000 },
      { programType: "Ultralight", durationWeeks: 6, costUsd: 3200 },
    ],
    contactEmail: "contact@aeroclub.fr",
    contactPhone: "+33 1 40 66 55 44",
    efficiencyRating: 3,
    reviewHighlights: [
      "Historic school with over a century of aviation heritage",
      "Central Paris location, excellent cultural experience",
      "Small class sizes with personal instructor attention",
    ],
    financing: {
      available: false,
      description: "No financing currently. Payment by instalments possible.",
    },
    createdAt: 1700000000,
    updatedAt: 1700000000,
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
      { programType: "PPL", durationWeeks: 11, costUsd: 8000 },
      { programType: "CPL", durationWeeks: 26, costUsd: 41000 },
      { programType: "IR", durationWeeks: 9, costUsd: 9000 },
      { programType: "CFI", durationWeeks: 10, costUsd: 11500 },
    ],
    contactEmail: "info@skylineaviation.ca",
    contactPhone: "+1 416 555 0190",
    efficiencyRating: 4,
    reviewHighlights: [
      "Approachable instructors with major airline backgrounds",
      "Competitive pricing with zero compromise on safety standards",
      "Placement support with Air Canada and WestJet",
    ],
    financing: {
      available: true,
      description:
        "NSLSC government loans, RBC aviation financing, and institutional scholarship programs.",
    },
    createdAt: 1700000000,
    updatedAt: 1700000000,
  },
];

function filterSchools(schools: School[], filter: SearchFilter): School[] {
  return schools.filter((s) => {
    if (filter.countries?.length && !filter.countries.includes(s.country))
      return false;
    if (filter.programTypes?.length) {
      const schoolTypes = s.programs.map((p) => p.programType);
      if (!filter.programTypes.some((pt) => schoolTypes.includes(pt)))
        return false;
    }
    if (filter.minCostUsd !== undefined) {
      const minCost = Math.min(...s.programs.map((p) => p.costUsd));
      if (minCost < filter.minCostUsd) return false;
    }
    if (filter.maxCostUsd !== undefined) {
      const minCost = Math.min(...s.programs.map((p) => p.costUsd));
      if (minCost > filter.maxCostUsd) return false;
    }
    if (
      filter.minEfficiencyRating !== undefined &&
      s.efficiencyRating < filter.minEfficiencyRating
    )
      return false;
    if (filter.financingAvailable === true && !s.financing.available)
      return false;
    if (filter.nameSearch) {
      const q = filter.nameSearch.toLowerCase();
      if (
        !s.name.toLowerCase().includes(q) &&
        !s.country.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });
}

export function useSchools(filter: SearchFilter, page: number, pageSize = 9) {
  return useQuery<PaginatedResult>({
    queryKey: ["schools", filter, page, pageSize],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      const filtered = filterSchools(SAMPLE_SCHOOLS, filter);
      const start = (page - 1) * pageSize;
      return {
        schools: filtered.slice(start, start + pageSize),
        total: filtered.length,
        page,
        pageSize,
      };
    },
  });
}

export function useSchool(id: number) {
  return useQuery<School | undefined>({
    queryKey: ["school", id],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 200));
      return SAMPLE_SCHOOLS.find((s) => s.id === id);
    },
    enabled: id > 0,
  });
}

export const ALL_COUNTRIES = [
  ...new Set(SAMPLE_SCHOOLS.map((s) => s.country)),
].sort();
export const ALL_PROGRAM_TYPES: ProgramType[] = [
  "PPL",
  "CPL",
  "ATPL",
  "IR",
  "ME",
  "CFI",
  "Helicopter",
  "Ultralight",
];
export const ALL_CERTIFICATIONS: CertificationType[] = [
  "FAA",
  "EASA",
  "CASA",
  "CAA",
  "DGCA",
  "ICAO",
  "Other",
];
