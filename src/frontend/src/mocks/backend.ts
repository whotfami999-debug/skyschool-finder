import type { backendInterface } from "../backend";
import { CertificationType, ProgramType, UserRole } from "../backend";

export const mockBackend: backendInterface = {
  addSchool: async (_input) => BigInt(1),

  assignCallerUserRole: async (_user, _role) => undefined,

  deleteSchool: async (_id) => undefined,

  getCallerUserRole: async () => UserRole.guest,

  getSchool: async (id) => {
    const schools = [
      {
        id: BigInt(1),
        name: "Embry-Riddle Aeronautical University",
        country: "United States",
        foundedYear: BigInt(1926),
        certification: CertificationType.FAA,
        efficiencyRating: BigInt(5),
        fleetSize: BigInt(90),
        contactEmail: "admissions@erau.edu",
        contactPhone: "+1-386-226-6000",
        aircraftTypes: ["Cessna 172", "Piper Seminole", "Diamond DA42"],
        programs: [
          { programType: ProgramType.PPL, durationWeeks: BigInt(12), costUsd: BigInt(12000) },
          { programType: ProgramType.CPL, durationWeeks: BigInt(24), costUsd: BigInt(38000) },
          { programType: ProgramType.ATPL, durationWeeks: BigInt(52), costUsd: BigInt(85000) },
        ],
        financing: { available: true, description: "Federal student loans, scholarships, and payment plans available" },
        reviewHighlights: [
          "World-class instructors and facilities",
          "Excellent job placement rate",
          "Modern fleet of aircraft",
        ],
        createdAt: BigInt(Date.now()),
        updatedAt: BigInt(Date.now()),
      },
      {
        id: BigInt(2),
        name: "Oxford Aviation Academy",
        country: "United Kingdom",
        foundedYear: BigInt(1961),
        certification: CertificationType.EASA,
        efficiencyRating: BigInt(4),
        fleetSize: BigInt(60),
        contactEmail: "info@oxford-aviation.com",
        contactPhone: "+44-1865-290200",
        aircraftTypes: ["Piper PA-28", "Diamond DA40", "Beechcraft Baron"],
        programs: [
          { programType: ProgramType.PPL, durationWeeks: BigInt(14), costUsd: BigInt(15000) },
          { programType: ProgramType.Integrated, durationWeeks: BigInt(48), costUsd: BigInt(95000) },
          { programType: ProgramType.InstrumentRating, durationWeeks: BigInt(8), costUsd: BigInt(22000) },
        ],
        financing: { available: true, description: "Career Development Loans and sponsor partnerships available" },
        reviewHighlights: [
          "Prestigious EASA certification",
          "Strong airline partnerships",
          "Professional training environment",
        ],
        createdAt: BigInt(Date.now()),
        updatedAt: BigInt(Date.now()),
      },
    ];
    return schools.find((s) => s.id === id) ?? null;
  },

  isCallerAdmin: async () => false,

  listSchools: async (_filter, page, pageSize) => {
    const schools = [
      {
        id: BigInt(1),
        name: "Embry-Riddle Aeronautical University",
        country: "United States",
        foundedYear: BigInt(1926),
        certification: CertificationType.FAA,
        efficiencyRating: BigInt(5),
        fleetSize: BigInt(90),
        contactEmail: "admissions@erau.edu",
        contactPhone: "+1-386-226-6000",
        aircraftTypes: ["Cessna 172", "Piper Seminole", "Diamond DA42"],
        programs: [
          { programType: ProgramType.PPL, durationWeeks: BigInt(12), costUsd: BigInt(12000) },
          { programType: ProgramType.CPL, durationWeeks: BigInt(24), costUsd: BigInt(38000) },
          { programType: ProgramType.ATPL, durationWeeks: BigInt(52), costUsd: BigInt(85000) },
        ],
        financing: { available: true, description: "Federal student loans, scholarships, and payment plans available" },
        reviewHighlights: [
          "World-class instructors and facilities",
          "Excellent job placement rate",
          "Modern fleet of aircraft",
        ],
        createdAt: BigInt(Date.now()),
        updatedAt: BigInt(Date.now()),
      },
      {
        id: BigInt(2),
        name: "Oxford Aviation Academy",
        country: "United Kingdom",
        foundedYear: BigInt(1961),
        certification: CertificationType.EASA,
        efficiencyRating: BigInt(4),
        fleetSize: BigInt(60),
        contactEmail: "info@oxford-aviation.com",
        contactPhone: "+44-1865-290200",
        aircraftTypes: ["Piper PA-28", "Diamond DA40", "Beechcraft Baron"],
        programs: [
          { programType: ProgramType.PPL, durationWeeks: BigInt(14), costUsd: BigInt(15000) },
          { programType: ProgramType.Integrated, durationWeeks: BigInt(48), costUsd: BigInt(95000) },
          { programType: ProgramType.InstrumentRating, durationWeeks: BigInt(8), costUsd: BigInt(22000) },
        ],
        financing: { available: true, description: "Career Development Loans and sponsor partnerships available" },
        reviewHighlights: [
          "Prestigious EASA certification",
          "Strong airline partnerships",
          "Professional training environment",
        ],
        createdAt: BigInt(Date.now()),
        updatedAt: BigInt(Date.now()),
      },
      {
        id: BigInt(3),
        name: "CAE Melbourne Flight Training",
        country: "Australia",
        foundedYear: BigInt(1983),
        certification: CertificationType.Both,
        efficiencyRating: BigInt(5),
        fleetSize: BigInt(45),
        contactEmail: "info@caemft.com.au",
        contactPhone: "+61-3-9359-1000",
        aircraftTypes: ["Cessna 172", "Piper Arrow", "Beechcraft King Air"],
        programs: [
          { programType: ProgramType.PPL, durationWeeks: BigInt(10), costUsd: BigInt(11000) },
          { programType: ProgramType.CPL, durationWeeks: BigInt(20), costUsd: BigInt(32000) },
          { programType: ProgramType.MultiEngine, durationWeeks: BigInt(6), costUsd: BigInt(18000) },
        ],
        financing: { available: false, description: "No financing available — payment plans on request" },
        reviewHighlights: [
          "Dual FAA/EASA certification",
          "Excellent weather conditions year-round",
          "Strong international student community",
        ],
        createdAt: BigInt(Date.now()),
        updatedAt: BigInt(Date.now()),
      },
      {
        id: BigInt(4),
        name: "Lufthansa Aviation Training",
        country: "Germany",
        foundedYear: BigInt(1955),
        certification: CertificationType.EASA,
        efficiencyRating: BigInt(5),
        fleetSize: BigInt(75),
        contactEmail: "info@lat.de",
        contactPhone: "+49-89-97600",
        aircraftTypes: ["Diamond DA20", "Diamond DA42", "Cessna Citation"],
        programs: [
          { programType: ProgramType.Integrated, durationWeeks: BigInt(56), costUsd: BigInt(110000) },
          { programType: ProgramType.ATPL, durationWeeks: BigInt(60), costUsd: BigInt(120000) },
        ],
        financing: { available: true, description: "European training loans and Lufthansa sponsorship programs" },
        reviewHighlights: [
          "Directly linked to Lufthansa Group airlines",
          "State-of-the-art simulators",
          "High airline placement rate",
        ],
        createdAt: BigInt(Date.now()),
        updatedAt: BigInt(Date.now()),
      },
      {
        id: BigInt(5),
        name: "FlightSafety Academy",
        country: "United States",
        foundedYear: BigInt(1951),
        certification: CertificationType.FAA,
        efficiencyRating: BigInt(3),
        fleetSize: BigInt(120),
        contactEmail: "academy@flightsafety.com",
        contactPhone: "+1-918-259-4000",
        aircraftTypes: ["Cessna 172", "Piper Warrior", "Beechcraft Bonanza"],
        programs: [
          { programType: ProgramType.PPL, durationWeeks: BigInt(16), costUsd: BigInt(14000) },
          { programType: ProgramType.CPL, durationWeeks: BigInt(32), costUsd: BigInt(45000) },
          { programType: ProgramType.NightRating, durationWeeks: BigInt(4), costUsd: BigInt(6000) },
        ],
        financing: { available: true, description: "Federal and private student loan assistance" },
        reviewHighlights: [
          "Largest fleet in North America",
          "Flexible scheduling",
          "Strong safety record",
        ],
        createdAt: BigInt(Date.now()),
        updatedAt: BigInt(Date.now()),
      },
      {
        id: BigInt(6),
        name: "Singapore Flying College",
        country: "Singapore",
        foundedYear: BigInt(1993),
        certification: CertificationType.Both,
        efficiencyRating: BigInt(4),
        fleetSize: BigInt(35),
        contactEmail: "info@sfc.com.sg",
        contactPhone: "+65-6214-9600",
        aircraftTypes: ["Tecnam P2008", "Piper Seminole"],
        programs: [
          { programType: ProgramType.PPL, durationWeeks: BigInt(11), costUsd: BigInt(13000) },
          { programType: ProgramType.Modular, durationWeeks: BigInt(30), costUsd: BigInt(52000) },
          { programType: ProgramType.InstrumentRating, durationWeeks: BigInt(7), costUsd: BigInt(19000) },
        ],
        financing: { available: true, description: "Singapore government education loans available" },
        reviewHighlights: [
          "Strategic Asia-Pacific location",
          "Modern training fleet",
          "Excellent pass rates",
        ],
        createdAt: BigInt(Date.now()),
        updatedAt: BigInt(Date.now()),
      },
    ];

    const pageNum = Number(page);
    const size = Number(pageSize);
    const start = pageNum * size;
    const end = start + size;
    const paged = schools.slice(start, end);

    return {
      total: BigInt(schools.length),
      page,
      pageSize,
      schools: paged,
    };
  },

  seedSchools: async () => undefined,

  updateSchool: async (_id, _input) => undefined,

  _initializeAccessControl: async () => undefined,
};
