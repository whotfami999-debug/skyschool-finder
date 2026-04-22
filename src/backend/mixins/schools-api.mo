import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import SchoolLib "../lib/schools";
import Types "../types/schools";

mixin (
  accessControlState : AccessControl.AccessControlState,
  schools : Map.Map<Nat, Types.SchoolInternal>,
  nextSchoolId : { var value : Nat },
) {

  // ── Public read endpoints ──────────────────────────────────────────────────

  public query func listSchools(
    filter : Types.SearchFilter,
    page : Nat,
    pageSize : Nat,
  ) : async Types.PaginatedResult {
    SchoolLib.listPaginated(schools, filter, page, pageSize);
  };

  public query func getSchool(id : Types.SchoolId) : async ?Types.School {
    SchoolLib.getById(schools, id);
  };

  // ── Admin write endpoints ──────────────────────────────────────────────────

  public shared ({ caller }) func addSchool(input : Types.CreateSchoolInput) : async Types.SchoolId {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add schools");
    };
    let id = nextSchoolId.value;
    nextSchoolId.value += 1;
    let _ = SchoolLib.create(schools, id, input);
    id;
  };

  public shared ({ caller }) func updateSchool(
    id : Types.SchoolId,
    input : Types.UpdateSchoolInput,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update schools");
    };
    switch (schools.get(id)) {
      case (?school) { SchoolLib.update(school, input) };
      case null { Runtime.trap("School not found") };
    };
  };

  public shared ({ caller }) func deleteSchool(id : Types.SchoolId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete schools");
    };
    if (not schools.containsKey(id)) {
      Runtime.trap("School not found");
    };
    schools.remove(id);
  };

  public shared ({ caller }) func seedSchools() : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can seed schools");
    };
    if (schools.size() == 0) {
      SchoolLib.seedSampleData(schools, nextSchoolId);
    };
  };
};
