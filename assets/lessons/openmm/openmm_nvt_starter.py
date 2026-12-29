#!/usr/bin/env python3
"""MI 360 C3 Batch 2: illustrative OpenMM NVT starter.

Requires a user-supplied, chemically complete PDB compatible with Amber14.
This is an educational demonstration, not a production-ready protocol.
"""

from pathlib import Path
import argparse

from openmm import LangevinMiddleIntegrator, Platform, unit
from openmm.app import (
    DCDReporter,
    ForceField,
    HBonds,
    Modeller,
    PME,
    PDBFile,
    Simulation,
    StateDataReporter,
)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Run a short illustrative solvated biomolecular NVT simulation."
    )
    parser.add_argument("pdb", type=Path, help="Input PDB supported by Amber14")
    parser.add_argument("--steps", type=int, default=10000)
    parser.add_argument("--platform", default="CPU", choices=("CPU", "Reference"))
    args = parser.parse_args()

    if not args.pdb.is_file():
        raise FileNotFoundError(f"Input structure not found: {args.pdb}")

    pdb = PDBFile(str(args.pdb))
    forcefield = ForceField("amber14-all.xml", "amber14/tip3p.xml")

    modeller = Modeller(pdb.topology, pdb.positions)
    modeller.addHydrogens(forcefield)
    modeller.addSolvent(
        forcefield,
        model="tip3p",
        padding=1.0 * unit.nanometer,
    )

    system = forcefield.createSystem(
        modeller.topology,
        nonbondedMethod=PME,
        nonbondedCutoff=1.0 * unit.nanometer,
        constraints=HBonds,
    )

    integrator = LangevinMiddleIntegrator(
        300 * unit.kelvin,
        1.0 / unit.picosecond,
        0.002 * unit.picoseconds,
    )

    platform = Platform.getPlatformByName(args.platform)
    simulation = Simulation(modeller.topology, system, integrator, platform)
    simulation.context.setPositions(modeller.positions)

    simulation.minimizeEnergy()
    simulation.context.setVelocitiesToTemperature(300 * unit.kelvin)

    simulation.reporters.append(
        StateDataReporter(
            "openmm-nvt.log",
            1000,
            step=True,
            potentialEnergy=True,
            kineticEnergy=True,
            temperature=True,
            volume=True,
            separator="\t",
        )
    )
    simulation.reporters.append(DCDReporter("openmm-nvt.dcd", 1000))

    simulation.step(args.steps)
    state = simulation.context.getState(getPositions=True, getVelocities=True)
    with open("openmm-final-state.xml", "w", encoding="utf-8") as handle:
        from openmm import XmlSerializer
        handle.write(XmlSerializer.serialize(state))


if __name__ == "__main__":
    main()
