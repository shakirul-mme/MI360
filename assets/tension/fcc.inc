units lj
lattice fcc 1.075
region cell block 0 5 0 4 0 4
create_box 1 cell
create_atoms 1 box
mass 1 1
pair_style lj/cut 2.5
pair_coeff 1 1 1 1
fix integrate all nve
thermo 100
thermo_style custom step lx pxx
dump frames all custom 100 pull.lammpstrj id type x y z
dump_modify frames sort id
