from pathlib import Path
log = Path("log.lammps").read_text()
dump = Path("atoms.lammpstrj").read_text()
frames = dump.split("ITEM: TIMESTEP\n")[1:]
if "Loop time" not in log or "ERROR:" in log:
    raise SystemExit("Check log.lammps for errors")
if [int(f.splitlines()[0]) for f in frames] != list(range(0, 2001, 100)):
    raise SystemExit("Expected 21 frames from step 0 to 2000")
if any(len(f.splitlines()[8:]) != 864 for f in frames):
    raise SystemExit("Expected 864 atoms in each frame")
print("21 frames, 864 atoms each")
