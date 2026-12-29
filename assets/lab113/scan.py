from ase.build import bulk
from ase.calculators.emt import EMT
for a in (3.9, 4.0, 4.1):
    atoms = bulk("Al", "fcc", a=a)
    atoms.calc = EMT()
    print(a, atoms.get_potential_energy() / len(atoms))
