import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import SchoolsMixin "mixins/schools-api";
import SchoolTypes "types/schools";

actor {
  // ── Access control state ───────────────────────────────────────────────────
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── School state ───────────────────────────────────────────────────────────
  let schools = Map.empty<Nat, SchoolTypes.SchoolInternal>();
  let nextSchoolId = { var value : Nat = 1 };

  include SchoolsMixin(accessControlState, schools, nextSchoolId);
};
