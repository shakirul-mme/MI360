from pycalphad import Database, equilibrium, variables as v
db = Database("teaching.tdb")
eq = equilibrium(db, ["AL", "NI"], ["MIX"], {
    v.P: 101325, v.T: 1000, v.N: 1, v.X("NI"): 0.5})
print(eq.GM.values.item(), "J/mol")
