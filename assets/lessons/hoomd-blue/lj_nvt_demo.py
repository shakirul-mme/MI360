#!/usr/bin/env python3
"""MI 360 C3 Batch 2: HOOMD-blue 7.x reduced-unit Lennard-Jones demo.

Pedagogical model only. The parameters are not calibrated for a real material.
"""

import numpy as np
import hoomd


def main() -> None:
    n_side = 6
    spacing = 0.94  # rho is approximately 1.2 in reduced units
    particle_count = n_side ** 3
    box_length = n_side * spacing

    positions = np.array(
        [
            (i * spacing, j * spacing, k * spacing)
            for i in range(n_side)
            for j in range(n_side)
            for k in range(n_side)
        ],
        dtype=float,
    )
    positions -= box_length / 2.0
    positions += spacing / 2.0

    snapshot = hoomd.Snapshot()
    snapshot.configuration.box = [box_length, box_length, box_length, 0, 0, 0]
    snapshot.particles.N = particle_count
    snapshot.particles.types = ["A"]
    snapshot.particles.typeid = np.zeros(particle_count, dtype=np.uint32)
    snapshot.particles.position = positions

    simulation = hoomd.Simulation(device=hoomd.device.auto_select(), seed=42)
    simulation.create_state_from_snapshot(snapshot)

    neighbor_list = hoomd.md.nlist.Cell(buffer=0.4)
    lj = hoomd.md.pair.LJ(nlist=neighbor_list)
    lj.params[("A", "A")] = {"epsilon": 1.0, "sigma": 1.0}
    lj.r_cut[("A", "A")] = 2.5

    integrator = hoomd.md.Integrator(dt=0.005)
    integrator.forces.append(lj)

    nvt = hoomd.md.methods.ConstantVolume(
        filter=hoomd.filter.All(),
        thermostat=hoomd.md.methods.thermostats.Bussi(kT=1.5),
    )
    integrator.methods.append(nvt)
    simulation.operations.integrator = integrator

    trajectory = hoomd.write.GSD(
        filename="lj-nvt-trajectory.gsd",
        trigger=hoomd.trigger.Periodic(1000),
        mode="wb",
    )
    simulation.operations.writers.append(trajectory)

    simulation.run(10000)


if __name__ == "__main__":
    main()
