# MI 360 MOOSE teaching skeleton: 2D steady heat conduction
# Confirm the installed application includes HeatConduction and matches this syntax.
[Mesh]
  type = GeneratedMesh
  dim = 2
  nx = 10
  ny = 10
  xmin = 0
  xmax = 1
  ymin = 0
  ymax = 1
[]
[Variables]
  [T]
    initial_condition = 300
  []
[]
[Kernels]
  [heat]
    type = HeatConduction
    variable = T
  []
[]
[Materials]
  [thermal]
    type = GenericConstantMaterial
    prop_names = 'thermal_conductivity'
    prop_values = '10.0'
  []
[]
[BCs]
  [left]
    type = DirichletBC
    variable = T
    boundary = left
    value = 300
  []
  [right]
    type = DirichletBC
    variable = T
    boundary = right
    value = 400
  []
[]
[Executioner]
  type = Steady
  solve_type = NEWTON
[]
[Outputs]
  exodus = true
  csv = true
[]
