# Educational VMD Tcl starter for a topology + trajectory pair.
# Replace example filenames and confirm file plugins in the installed VMD release.
set molid [mol new structure.psf type psf waitfor all]
mol addfile trajectory.dcd type dcd waitfor all molid $molid
mol delrep 0 $molid
mol representation NewCartoon
mol selection "protein"
mol color Structure
mol material Opaque
mol addrep $molid
# Optional ligand representation; remove/change if no LIG residue exists.
mol representation Licorice 0.18 12.0 12.0
mol selection "resname LIG"
mol color Name
mol material Opaque
mol addrep $molid
set nframes [molinfo $molid get numframes]
puts "Loaded molecule $molid with $nframes frames"
puts "Check atom count, topology mapping, time step and periodic imaging before analysis."
