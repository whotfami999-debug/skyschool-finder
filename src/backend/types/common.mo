module {
  public type Timestamp = Int;
  public type SchoolId = Nat;

  public type ProgramType = {
    #PPL;
    #CPL;
    #ATPL;
    #InstrumentRating;
    #MultiEngine;
    #NightRating;
    #Modular;
    #Integrated;
  };

  public type CertificationType = {
    #EASA;
    #FAA;
    #Both;
  };
};
