set -eu
cat > water.top <<'TOP'
#include "oplsaa.ff/forcefield.itp"
#include "oplsaa.ff/spce.itp"
[ system ]
Water
[ molecules ]
TOP
gmx solvate -cs spc216.gro -box 2.4 2.4 2.4 -o water.gro -p water.top
cat > em.mdp <<'EM'
integrator = steep
emtol = 500
nsteps = 2000
coulombtype = PME
rcoulomb = 1.0
rvdw = 1.0
EM
gmx grompp -f em.mdp -c water.gro -p water.top -o em.tpr
gmx mdrun -deffnm em -nt 1
cat > nvt.mdp <<'NVT'
integrator = md
dt = 0.002
nsteps = 1000
coulombtype = PME
rcoulomb = 1.0
rvdw = 1.0
tcoupl = v-rescale
tc-grps = System
tau_t = 0.5
ref_t = 300
gen_vel = yes
gen_temp = 300
gen_seed = 1234
nstxout-compressed = 100
nstenergy = 100
NVT
gmx grompp -f nvt.mdp -c em.gro -p water.top -o nvt.tpr
gmx mdrun -deffnm nvt -nt 1
sed 's/gen_vel = yes/gen_vel = no/' nvt.mdp > md.mdp
echo 'continuation = yes' >> md.mdp
gmx grompp -f md.mdp -c nvt.gro -t nvt.cpt -p water.top -o md.tpr
gmx mdrun -deffnm md -nt 1
printf 'Temperature\n0\n' | gmx energy -f md.edr -o temperature.xvg
