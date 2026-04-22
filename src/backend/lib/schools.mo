import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Types "../types/schools";

module {

  public func toPublic(school : Types.SchoolInternal) : Types.School {
    {
      id = school.id;
      name = school.name;
      country = school.country;
      foundedYear = school.foundedYear;
      certification = school.certification;
      fleetSize = school.fleetSize;
      aircraftTypes = school.aircraftTypes;
      programs = school.programs;
      contactEmail = school.contactEmail;
      contactPhone = school.contactPhone;
      efficiencyRating = school.efficiencyRating;
      reviewHighlights = school.reviewHighlights;
      financing = school.financing;
      createdAt = school.createdAt;
      updatedAt = school.updatedAt;
    };
  };

  public func create(
    schools : Map.Map<Nat, Types.SchoolInternal>,
    nextId : Nat,
    input : Types.CreateSchoolInput,
  ) : Types.SchoolInternal {
    let now = Time.now();
    let school : Types.SchoolInternal = {
      id = nextId;
      var name = input.name;
      var country = input.country;
      var foundedYear = input.foundedYear;
      var certification = input.certification;
      var fleetSize = input.fleetSize;
      var aircraftTypes = input.aircraftTypes;
      var programs = input.programs;
      var contactEmail = input.contactEmail;
      var contactPhone = input.contactPhone;
      var efficiencyRating = input.efficiencyRating;
      var reviewHighlights = input.reviewHighlights;
      var financing = input.financing;
      var createdAt = now;
      var updatedAt = now;
    };
    schools.add(nextId, school);
    school;
  };

  public func update(
    school : Types.SchoolInternal,
    input : Types.UpdateSchoolInput,
  ) {
    let now = Time.now();
    switch (input.name) { case (?v) { school.name := v }; case null {} };
    switch (input.country) { case (?v) { school.country := v }; case null {} };
    switch (input.foundedYear) { case (?v) { school.foundedYear := v }; case null {} };
    switch (input.certification) { case (?v) { school.certification := v }; case null {} };
    switch (input.fleetSize) { case (?v) { school.fleetSize := v }; case null {} };
    switch (input.aircraftTypes) { case (?v) { school.aircraftTypes := v }; case null {} };
    switch (input.programs) { case (?v) { school.programs := v }; case null {} };
    switch (input.contactEmail) { case (?v) { school.contactEmail := v }; case null {} };
    switch (input.contactPhone) { case (?v) { school.contactPhone := v }; case null {} };
    switch (input.efficiencyRating) { case (?v) { school.efficiencyRating := v }; case null {} };
    switch (input.reviewHighlights) { case (?v) { school.reviewHighlights := v }; case null {} };
    switch (input.financing) { case (?v) { school.financing := v }; case null {} };
    school.updatedAt := now;
  };

  public func programMatchesCostRange(program : Types.Program, minCost : ?Nat, maxCost : ?Nat) : Bool {
    let aboveMin = switch (minCost) {
      case (?min) { program.costUsd >= min };
      case null { true };
    };
    let belowMax = switch (maxCost) {
      case (?max) { program.costUsd <= max };
      case null { true };
    };
    aboveMin and belowMax;
  };

  public func matchesFilter(school : Types.SchoolInternal, filter : Types.SearchFilter) : Bool {
    // Country filter
    let countryMatch = switch (filter.countries) {
      case (?countries) {
        countries.size() == 0 or countries.find<Text>(func(c) { Text.equal(c, school.country) }) != null;
      };
      case null { true };
    };
    if (not countryMatch) return false;

    // Efficiency rating filter
    let ratingMatch = switch (filter.minEfficiencyRating) {
      case (?minRating) { school.efficiencyRating >= minRating };
      case null { true };
    };
    if (not ratingMatch) return false;

    // Financing filter
    let financingMatch = switch (filter.financingAvailable) {
      case (?required) {
        if (required) school.financing.available else true;
      };
      case null { true };
    };
    if (not financingMatch) return false;

    // Name search (case-insensitive)
    let nameMatch = switch (filter.nameSearch) {
      case (?searchTerm) {
        let lower = school.name.toLower();
        let term = searchTerm.toLower();
        lower.contains(#text term);
      };
      case null { true };
    };
    if (not nameMatch) return false;

    // Program type + cost range filter — at least one program must match
    let programFilterNeeded = filter.programTypes != null or filter.minCostUsd != null or filter.maxCostUsd != null;
    if (programFilterNeeded) {
      let hasMatchingProgram = school.programs.find(
        func(p) {
          let typeMatch = switch (filter.programTypes) {
            case (?types) {
              types.size() == 0 or types.find<Types.ProgramType>(func(t) { t == p.programType }) != null;
            };
            case null { true };
          };
          typeMatch and programMatchesCostRange(p, filter.minCostUsd, filter.maxCostUsd);
        },
      );
      if (hasMatchingProgram == null) return false;
    };

    true;
  };

  public func listPaginated(
    schools : Map.Map<Nat, Types.SchoolInternal>,
    filter : Types.SearchFilter,
    page : Nat,
    pageSize : Nat,
  ) : Types.PaginatedResult {
    let safePage = if (page == 0) 1 else page;
    let safePageSize = if (pageSize == 0) 10 else pageSize;

    let filtered = schools.values().filter(func(s) { matchesFilter(s, filter) }).toArray(
      
    );
    let total = filtered.size();
    let offset = (safePage - 1) * safePageSize;

    let end = if (offset + safePageSize > total) total else offset + safePageSize;
    let pageItems = if (offset >= total) [] else filtered.sliceToArray(offset, end);
    let publicItems = pageItems.map(toPublic);

    {
      schools = publicItems;
      total = total;
      page = safePage;
      pageSize = safePageSize;
    };
  };

  public func getById(
    schools : Map.Map<Nat, Types.SchoolInternal>,
    id : Types.SchoolId,
  ) : ?Types.School {
    switch (schools.get(id)) {
      case (?school) { ?toPublic(school) };
      case null { null };
    };
  };

  public func seedSampleData(
    schools : Map.Map<Nat, Types.SchoolInternal>,
    nextIdRef : { var value : Nat },
  ) {
    let now = Time.now();

    let seedData : [Types.CreateSchoolInput] = [
      // 1. ATP Flight School — USA
      {
        name = "ATP Flight School";
        country = "USA";
        foundedYear = 1984;
        certification = #FAA;
        fleetSize = 500;
        aircraftTypes = ["Cessna 172", "Piper Arrow", "Cirrus SR20"];
        programs = [
          { programType = #PPL; durationWeeks = 12; costUsd = 9995 },
          { programType = #CPL; durationWeeks = 40; costUsd = 49995 },
          { programType = #ATPL; durationWeeks = 96; costUsd = 89995 },
          { programType = #InstrumentRating; durationWeeks = 8; costUsd = 8500 },
          { programType = #MultiEngine; durationWeeks = 4; costUsd = 5500 },
        ];
        contactEmail = "admissions@atpflightschool.com";
        contactPhone = "+1-800-255-6039";
        efficiencyRating = 5;
        reviewHighlights = [
          "Fastest route to airline career",
          "Excellent fleet availability",
          "Strong airline placement record",
        ];
        financing = {
          available = true;
          description = "Sallie Mae student loans, ATP financing up to $100,000, payment plans available";
        };
      },
      // 2. Oxford Aviation Academy — UK
      {
        name = "Oxford Aviation Academy";
        country = "UK";
        foundedYear = 1938;
        certification = #EASA;
        fleetSize = 80;
        aircraftTypes = ["Diamond DA40", "Diamond DA42", "Piper PA-34"];
        programs = [
          { programType = #Integrated; durationWeeks = 82; costUsd = 102000 },
          { programType = #Modular; durationWeeks = 104; costUsd = 68000 },
          { programType = #ATPL; durationWeeks = 82; costUsd = 95000 },
          { programType = #InstrumentRating; durationWeeks = 10; costUsd = 12000 },
        ];
        contactEmail = "info@oxford-aviation.com";
        contactPhone = "+44-1865-844-234";
        efficiencyRating = 5;
        reviewHighlights = [
          "World-class reputation with major airlines",
          "Modern simulator facilities",
          "Comprehensive career support",
        ];
        financing = {
          available = true;
          description = "UK government-backed Career Development Loans, Oxford partner bank financing";
        };
      },
      // 3. Airline Academy Australia — Australia
      {
        name = "Airline Academy Australia";
        country = "Australia";
        foundedYear = 1999;
        certification = #Both;
        fleetSize = 45;
        aircraftTypes = ["Cessna 172", "Piper Seminole", "Diamond DA42"];
        programs = [
          { programType = #PPL; durationWeeks = 14; costUsd = 11500 },
          { programType = #CPL; durationWeeks = 52; costUsd = 55000 },
          { programType = #ATPL; durationWeeks = 100; costUsd = 88000 },
          { programType = #InstrumentRating; durationWeeks = 8; costUsd = 9800 },
          { programType = #NightRating; durationWeeks = 3; costUsd = 3200 },
        ];
        contactEmail = "enrol@airlineacademyaustralia.com.au";
        contactPhone = "+61-7-5570-3655";
        efficiencyRating = 4;
        reviewHighlights = [
          "CASA and FAA dual certification",
          "Ideal flying weather year-round",
          "Strong Pacific airline connections",
        ];
        financing = {
          available = true;
          description = "VET Student Loans, Commonwealth Bank aviation finance, flexible instalment plans";
        };
      },
      // 4. 43 Air School — South Africa
      {
        name = "43 Air School";
        country = "South Africa";
        foundedYear = 1942;
        certification = #Both;
        fleetSize = 60;
        aircraftTypes = ["Cessna 172", "Piper Archer", "Diamond DA42 Twin Star"];
        programs = [
          { programType = #PPL; durationWeeks = 16; costUsd = 7800 },
          { programType = #CPL; durationWeeks = 52; costUsd = 38000 },
          { programType = #ATPL; durationWeeks = 88; costUsd = 65000 },
          { programType = #InstrumentRating; durationWeeks = 10; costUsd = 7500 },
          { programType = #MultiEngine; durationWeeks = 4; costUsd = 4200 },
          { programType = #NightRating; durationWeeks = 3; costUsd = 2800 },
        ];
        contactEmail = "info@43airschool.com";
        contactPhone = "+27-44-878-1172";
        efficiencyRating = 4;
        reviewHighlights = [
          "One of the world's oldest flying schools",
          "Outstanding weather with 300+ flyable days",
          "Very competitive pricing for top-quality training",
        ];
        financing = {
          available = true;
          description = "NSFAS bursaries, Standard Bank aviation loans, in-house payment plans";
        };
      },
      // 5. Madrid Air Academy — Spain
      {
        name = "Madrid Air Academy";
        country = "Spain";
        foundedYear = 2005;
        certification = #EASA;
        fleetSize = 35;
        aircraftTypes = ["Cessna 172S", "Tecnam P2006T", "Beechcraft BE76"];
        programs = [
          { programType = #PPL; durationWeeks = 12; costUsd = 8900 },
          { programType = #CPL; durationWeeks = 48; costUsd = 42000 },
          { programType = #ATPL; durationWeeks = 84; costUsd = 72000 },
          { programType = #Modular; durationWeeks = 96; costUsd = 58000 },
          { programType = #InstrumentRating; durationWeeks = 8; costUsd = 9500 },
        ];
        contactEmail = "info@madridairacademy.es";
        contactPhone = "+34-91-205-8800";
        efficiencyRating = 4;
        reviewHighlights = [
          "EASA-approved training in sunny Spain",
          "English and Spanish instruction available",
          "Excellent Mediterranean flying conditions",
        ];
        financing = {
          available = true;
          description = "Spanish government education grants, Santander aviation loan programme";
        };
      },
      // 6. Airways Aviation New Zealand — New Zealand
      {
        name = "Airways Aviation New Zealand";
        country = "New Zealand";
        foundedYear = 1996;
        certification = #Both;
        fleetSize = 28;
        aircraftTypes = ["Cessna 172", "Piper PA-44 Seminole", "Beechcraft Duchess"];
        programs = [
          { programType = #PPL; durationWeeks = 16; costUsd = 12200 },
          { programType = #CPL; durationWeeks = 56; costUsd = 50000 },
          { programType = #Integrated; durationWeeks = 80; costUsd = 79000 },
          { programType = #InstrumentRating; durationWeeks = 10; costUsd = 10500 },
          { programType = #MultiEngine; durationWeeks = 4; costUsd = 5800 },
        ];
        contactEmail = "nz@airwaysaviation.com";
        contactPhone = "+64-3-358-9360";
        efficiencyRating = 4;
        reviewHighlights = [
          "Scenic New Zealand training environment",
          "CAA NZ and FAA dual licensing pathway",
          "Personalised training with small class sizes",
        ];
        financing = {
          available = false;
          description = "No in-house financing; government StudyLink loans may apply for NZ residents";
        };
      },
      // 7. Waterloo Wellington Flight Centre — Canada
      {
        name = "Waterloo Wellington Flight Centre";
        country = "Canada";
        foundedYear = 1961;
        certification = #FAA;
        fleetSize = 22;
        aircraftTypes = ["Cessna 172", "Piper Warrior", "Piper Seminole"];
        programs = [
          { programType = #PPL; durationWeeks = 14; costUsd = 10800 },
          { programType = #CPL; durationWeeks = 44; costUsd = 42000 },
          { programType = #InstrumentRating; durationWeeks = 10; costUsd = 9200 },
          { programType = #MultiEngine; durationWeeks = 5; costUsd = 6200 },
          { programType = #NightRating; durationWeeks = 3; costUsd = 2900 },
        ];
        contactEmail = "info@wwfc.ca";
        contactPhone = "+1-519-648-2133";
        efficiencyRating = 3;
        reviewHighlights = [
          "Longest-running flight school in Ontario",
          "Affordable Canadian training",
          "Experienced instructors with airline backgrounds",
        ];
        financing = {
          available = true;
          description = "Canada Student Loans, Ontario Student Assistance Programme (OSAP), RBC aviation financing";
        };
      },
      // 8. Emirates Aviation University — UAE
      {
        name = "Emirates Aviation University";
        country = "UAE";
        foundedYear = 1991;
        certification = #Both;
        fleetSize = 18;
        aircraftTypes = ["Diamond DA40", "Diamond DA42", "Airbus A320 FFS"];
        programs = [
          { programType = #Integrated; durationWeeks = 96; costUsd = 115000 },
          { programType = #ATPL; durationWeeks = 96; costUsd = 108000 },
          { programType = #CPL; durationWeeks = 52; costUsd = 68000 },
          { programType = #InstrumentRating; durationWeeks = 10; costUsd = 14000 },
          { programType = #MultiEngine; durationWeeks = 6; costUsd = 9500 },
        ];
        contactEmail = "admissions@eau.ac.ae";
        contactPhone = "+971-4-706-4000";
        efficiencyRating = 5;
        reviewHighlights = [
          "Direct pathway to Emirates Group careers",
          "State-of-the-art Airbus A320 full flight simulators",
          "Internationally recognised GCAA and EASA approvals",
        ];
        financing = {
          available = true;
          description = "UAE national scholarships, ADCB aviation loan, Emirates Group sponsorship programme";
        };
      },
    ];

    for (input in seedData.vals()) {
      let id = nextIdRef.value;
      nextIdRef.value += 1;
      let school : Types.SchoolInternal = {
        id = id;
        var name = input.name;
        var country = input.country;
        var foundedYear = input.foundedYear;
        var certification = input.certification;
        var fleetSize = input.fleetSize;
        var aircraftTypes = input.aircraftTypes;
        var programs = input.programs;
        var contactEmail = input.contactEmail;
        var contactPhone = input.contactPhone;
        var efficiencyRating = input.efficiencyRating;
        var reviewHighlights = input.reviewHighlights;
        var financing = input.financing;
        var createdAt = now;
        var updatedAt = now;
      };
      schools.add(id, school);
    };
  };
};
