from pymatgen.core import Structure
cell = Structure.from_file("Al.cif")
cell.make_supercell([2, 2, 2])
cell.remove_sites([0])
print(len(cell))
cell.to(filename="vacancy.cif")
