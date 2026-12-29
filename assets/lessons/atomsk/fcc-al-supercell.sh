#!/usr/bin/env bash
# Educational Atomsk example: create an FCC Al cell and a 4x4x4 supercell.
# Verify command syntax against the Atomsk version installed on your system.
set -euo pipefail
atomsk --create fcc 4.05 Al Al-conventional.xsf
atomsk Al-conventional.xsf -duplicate 4 4 4 Al-fcc-4x4x4.cfg
echo "Geometric starting structures created; no relaxation or energy calculation was performed."
