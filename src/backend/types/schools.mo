import CommonTypes "common";

module {
  public type SchoolId = CommonTypes.SchoolId;
  public type ProgramType = CommonTypes.ProgramType;
  public type CertificationType = CommonTypes.CertificationType;
  public type Timestamp = CommonTypes.Timestamp;

  public type Program = {
    programType : ProgramType;
    durationWeeks : Nat;
    costUsd : Nat;
  };

  public type FinancingOption = {
    available : Bool;
    description : Text;
  };

  // Mutable internal type used for storage
  public type SchoolInternal = {
    id : SchoolId;
    var name : Text;
    var country : Text;
    var foundedYear : Nat;
    var certification : CertificationType;
    var fleetSize : Nat;
    var aircraftTypes : [Text];
    var programs : [Program];
    var contactEmail : Text;
    var contactPhone : Text;
    var efficiencyRating : Nat; // 1-5
    var reviewHighlights : [Text];
    var financing : FinancingOption;
    var createdAt : Timestamp;
    var updatedAt : Timestamp;
  };

  // Immutable shared type for the public API boundary
  public type School = {
    id : SchoolId;
    name : Text;
    country : Text;
    foundedYear : Nat;
    certification : CertificationType;
    fleetSize : Nat;
    aircraftTypes : [Text];
    programs : [Program];
    contactEmail : Text;
    contactPhone : Text;
    efficiencyRating : Nat;
    reviewHighlights : [Text];
    financing : FinancingOption;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type CreateSchoolInput = {
    name : Text;
    country : Text;
    foundedYear : Nat;
    certification : CertificationType;
    fleetSize : Nat;
    aircraftTypes : [Text];
    programs : [Program];
    contactEmail : Text;
    contactPhone : Text;
    efficiencyRating : Nat;
    reviewHighlights : [Text];
    financing : FinancingOption;
  };

  public type UpdateSchoolInput = {
    name : ?Text;
    country : ?Text;
    foundedYear : ?Nat;
    certification : ?CertificationType;
    fleetSize : ?Nat;
    aircraftTypes : ?[Text];
    programs : ?[Program];
    contactEmail : ?Text;
    contactPhone : ?Text;
    efficiencyRating : ?Nat;
    reviewHighlights : ?[Text];
    financing : ?FinancingOption;
  };

  public type SearchFilter = {
    countries : ?[Text];
    programTypes : ?[ProgramType];
    minCostUsd : ?Nat;
    maxCostUsd : ?Nat;
    minEfficiencyRating : ?Nat;
    financingAvailable : ?Bool;
    nameSearch : ?Text;
  };

  public type PaginatedResult = {
    schools : [School];
    total : Nat;
    page : Nat;
    pageSize : Nat;
  };
};
