import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface PaginatedResult {
    total: bigint;
    page: bigint;
    pageSize: bigint;
    schools: Array<School>;
}
export interface SearchFilter {
    maxCostUsd?: bigint;
    countries?: Array<string>;
    financingAvailable?: boolean;
    minEfficiencyRating?: bigint;
    minCostUsd?: bigint;
    programTypes?: Array<ProgramType>;
    nameSearch?: string;
}
export type SchoolId = bigint;
export interface School {
    id: SchoolId;
    reviewHighlights: Array<string>;
    country: string;
    foundedYear: bigint;
    name: string;
    createdAt: Timestamp;
    aircraftTypes: Array<string>;
    updatedAt: Timestamp;
    programs: Array<Program>;
    certification: CertificationType;
    efficiencyRating: bigint;
    contactEmail: string;
    financing: FinancingOption;
    fleetSize: bigint;
    contactPhone: string;
}
export interface Program {
    programType: ProgramType;
    durationWeeks: bigint;
    costUsd: bigint;
}
export interface UpdateSchoolInput {
    reviewHighlights?: Array<string>;
    country?: string;
    foundedYear?: bigint;
    name?: string;
    aircraftTypes?: Array<string>;
    programs?: Array<Program>;
    certification?: CertificationType;
    efficiencyRating?: bigint;
    contactEmail?: string;
    financing?: FinancingOption;
    fleetSize?: bigint;
    contactPhone?: string;
}
export interface CreateSchoolInput {
    reviewHighlights: Array<string>;
    country: string;
    foundedYear: bigint;
    name: string;
    aircraftTypes: Array<string>;
    programs: Array<Program>;
    certification: CertificationType;
    efficiencyRating: bigint;
    contactEmail: string;
    financing: FinancingOption;
    fleetSize: bigint;
    contactPhone: string;
}
export interface FinancingOption {
    description: string;
    available: boolean;
}
export enum CertificationType {
    FAA = "FAA",
    Both = "Both",
    EASA = "EASA"
}
export enum ProgramType {
    CPL = "CPL",
    PPL = "PPL",
    NightRating = "NightRating",
    ATPL = "ATPL",
    InstrumentRating = "InstrumentRating",
    Modular = "Modular",
    MultiEngine = "MultiEngine",
    Integrated = "Integrated"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addSchool(input: CreateSchoolInput): Promise<SchoolId>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteSchool(id: SchoolId): Promise<void>;
    getCallerUserRole(): Promise<UserRole>;
    getSchool(id: SchoolId): Promise<School | null>;
    isCallerAdmin(): Promise<boolean>;
    listSchools(filter: SearchFilter, page: bigint, pageSize: bigint): Promise<PaginatedResult>;
    seedSchools(): Promise<void>;
    updateSchool(id: SchoolId, input: UpdateSchoolInput): Promise<void>;
}
