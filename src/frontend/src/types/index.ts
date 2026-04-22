export type ProgramType =
  | "PPL" // Private Pilot License
  | "CPL" // Commercial Pilot License
  | "ATPL" // Airline Transport Pilot License
  | "IR" // Instrument Rating
  | "ME" // Multi-Engine Rating
  | "CFI" // Certified Flight Instructor
  | "Helicopter"
  | "Ultralight";

export type CertificationType =
  | "FAA"
  | "EASA"
  | "CASA"
  | "CAA"
  | "DGCA"
  | "ICAO"
  | "Other";

export interface Program {
  programType: ProgramType;
  durationWeeks: number;
  costUsd: number;
}

export interface FinancingOption {
  available: boolean;
  description: string;
}

export interface School {
  id: number;
  name: string;
  country: string;
  foundedYear: number;
  certification: CertificationType;
  fleetSize: number;
  aircraftTypes: string[];
  programs: Program[];
  contactEmail: string;
  contactPhone: string;
  efficiencyRating: number; // 1-5
  reviewHighlights: string[];
  financing: FinancingOption;
  createdAt: number;
  updatedAt: number;
}

export interface SearchFilter {
  countries?: string[];
  programTypes?: ProgramType[];
  minCostUsd?: number;
  maxCostUsd?: number;
  minEfficiencyRating?: number;
  financingAvailable?: boolean;
  nameSearch?: string;
}

export interface PaginatedResult {
  schools: School[];
  total: number;
  page: number;
  pageSize: number;
}

export type Currency = "USD" | "EUR" | "GBP" | "AUD" | "AED";

export interface CurrencyInfo {
  code: Currency;
  symbol: string;
  name: string;
  rate: number; // relative to USD
}
