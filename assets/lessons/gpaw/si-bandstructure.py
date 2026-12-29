# Educational bulk-Si band-structure starter adapted from the official GPAW tutorial.
# The cutoff and k-point mesh are tutorial starting values and must be converged.
from ase.build import bulk
from gpaw import GPAW, PW, FermiDirac

si = bulk('Si', 'diamond', 5.43)
calc = GPAW(
    mode=PW(200),
    xc='PBE',
    kpts=(8, 8, 8),
    random=True,
    occupations=FermiDirac(0.01),
    txt='Si_gs.txt',
)
si.calc = calc
si.get_potential_energy()
calc.write('Si_gs.gpw')

# Band path is a separate non-self-consistent calculation from the saved ground state.
calc = GPAW('Si_gs.gpw').fixed_density(
    nbands=16,
    symmetry='off',
    kpts={'path': 'GXWKL', 'npoints': 60},
    convergence={'bands': 8},
)
bs = calc.band_structure()
bs.plot(filename='bandstructure.png', show=False, emax=10.0)
