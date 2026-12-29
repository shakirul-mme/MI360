# MI 360 v111

## কী বদলেছে

- ৬৭টি HTML পাতায় বাংলা অক্ষরের জন্য স্থানীয় Noto Serif Bengali ব্যবহার করা হয়েছে। ইংরেজি ও কোডের অক্ষর আগের উপযোগী ফন্টে দেখা যায়।
- Home এবং Research Arena-তে বাংলা লেখা সংশোধন করা হয়েছে। গবেষণা অঙ্গন এখন সংরক্ষিত ভাষা নিয়েই শুরু হয়। পরিভাষা সংশোধনে শব্দতালিকা ব্যবহার করা হয়েছে। বিশেষায়িত গবেষণার প্রতিটি সম্ভাব্য উত্তর ও বাক্য আলাদাভাবে সম্পাদিত হয়নি।
- Computational Hub-এর প্রথম অংশে ৬৫টি টুলের তালিকা খুলুন। প্রতিটি পাঠের ওপরের তালিকা থেকেও টুল বদলানো যায়। প্রথমে প্রস্তুতি, এরপর প্রয়োজনীয় তথ্য, ছোট কাজ, ফল যাচাই ও কাজের ধাপ দেখুন।
- আগের দীর্ঘ কোডের পরিবর্তে ছোট উদাহরণ অথবা সংশ্লিষ্ট সফটওয়্যারের ভেতরে করার অনুশীলন রাখা হয়েছে। গ্রাফিক্যাল সফটওয়্যারের জন্য অপ্রয়োজনীয় স্ক্রিপ্ট নেই। কিছু পুরোনো বিস্তারিত পাঠ সংক্ষিপ্ত পাঠ দিয়ে প্রতিস্থাপিত হয়েছে।
- প্রধান পরিবর্তন computational.html, js/guide111.js, css/guide111.css, js/font111.js, js/app.js, js/research-arena-*.js এবং assets/lessons/lammps ফোল্ডারে।
- প্রতীকগুলোর উৎস assets/brands/sources.txt ফাইলে আছে। সব ছবি পণ্যের নিজস্ব লোগো নয়। কয়েকটি নির্মাতা, গবেষণা প্রতিষ্ঠান, প্রকল্প, কমিউনিটি বা ওয়েবসাইটের আইকন।

## কোড ও কমান্ড কোথায় বদলেছে

প্রতিটি সারিতে টুল, পাতা এবং কীভাবে ব্যবহার করবেন তা দেওয়া হয়েছে। কিছু উদাহরণে আলাদা প্যাকেজ, লাইসেন্স, ইনপুট ফাইল বা সার্ভার প্রয়োজন। সবগুলোই নিজস্ব পরিবেশে চালিয়ে যাচাই করা হয়নি।

- Quantum ESPRESSO | qe-academy.html?tool=quantum-espresso | Terminal · in the tutorial folder with si.scf.in and matching UPF files
- VASP | vasp-academy.html?tool=vasp | Linux · after a licensed run
- CASTEP | castep-academy.html?tool=castep | Terminal · silicon.cell + silicon.param and matching potentials
- LAMMPS | lammps-academy.html?tool=lammps | in.lj-first
- Atomic Simulation Environment (ASE) | ase-pymatgen-academy.html?tool=ase | Python + ASE
- pymatgen | ase-pymatgen-academy.html?tool=pymatgen | Python + pymatgen
- Atomsk | software.html?tool=atomsk | Terminal
- OVITO | scientific-visualization-academy.html?tool=ovito | Python + ovito · atoms.lammpstrj from LAMMPS
- Gmsh | gmsh-salome-academy.html?tool=gmsh | square.geo
- Python | python-jupyter-academy.html?tool=python | Python 3
- JupyterLab | python-jupyter-academy.html?tool=jupyterlab | Python 3
- NumPy | python-jupyter-academy.html?tool=numpy | Python + NumPy
- SciPy | python-jupyter-academy.html?tool=scipy | Python + SciPy
- pandas | python-jupyter-academy.html?tool=pandas | Python + pandas
- scikit-learn | materials-machine-learning-academy.html?tool=scikit-learn | Python + scikit-learn
- PyTorch | materials-machine-learning-academy.html?tool=pytorch | Python + PyTorch
- TensorFlow | materials-machine-learning-academy.html?tool=tensorflow | Python + TensorFlow
- matminer | materials-machine-learning-academy.html?tool=matminer | Python + matminer + pymatgen
- MATLAB | software.html?tool=matlab | Console
- GNU Octave | software.html?tool=gnu-octave | Console
- Julia | software.html?tool=julia | Julia
- MPI | hpc-academy.html?tool=mpi | Linux + MPICH
- OpenMP | hpc-academy.html?tool=openmp | hello.c
- Slurm | hpc-academy.html?tool=slurm | Slurm login shell
- NVIDIA CUDA | hpc-academy.html?tool=cuda | CUDA Toolkit
- Matplotlib | python-jupyter-academy.html?tool=matplotlib | Python + Matplotlib

## পরীক্ষার ফল

- LAMMPS 22 Jul 2025 Update 4 দিয়ে in.lj-first ফাইল এক প্রসেসে এবং MPICH দিয়ে দুই প্রসেসে চালানো হয়েছে। এই পরীক্ষার পরিবেশে MPIR_CVAR_CH4_CMA_ENABLE=0 প্রয়োজন হয়েছিল। নিজের কম্পিউটারে সাধারণত প্রথমেই এটি দিতে হবে না।
- দুই রানেই ৮৬৪টি পরমাণু ও ২০০০ ধাপ। সংরক্ষিত MPI আউটপুটে ২১টি ফ্রেম ও CSV-তে ২১টি উপাত্তের সারি। ব্যবহৃত মডেলটি শিক্ষার জন্য, নির্দিষ্ট বাস্তব ধাতুর পূর্বাভাস নয়।
- LAMMPS-এর bench/in.lj থেকে ধারণা নিয়ে ছোট FCC বাক্স, NVT, লগ ও ডাম্প যুক্ত করা হয়েছে। উৎস https://github.com/lammps/lammps/blob/develop/bench/in.lj
- Python, NumPy, SciPy, pandas, Matplotlib, scikit-learn, লগ থেকে CSV তৈরি এবং GCC-তে OpenMP উদাহরণ চালিয়ে দেখা হয়েছে। অন্য নমুনা ও লিংকের ক্ষেত্রে নিজস্ব সংস্করণের নির্দেশিকা দেখুন। সব উদাহরণ সরাসরি রিপোজিটরি থেকে নেওয়া নয়।
- প্রতিটি টুলের পাতা ৩৯০ পিক্সেল প্রস্থে পরীক্ষা করা হয়েছে। বাংলা ও ইংরেজি বদল, সঠিক শিরোনাম, ছবির উপস্থিতি এবং পাতা পর্দার চেয়ে চওড়া হচ্ছে কি না দেখা হয়েছে।

## সব পাঠের ঠিকানা

- Quantum ESPRESSO | qe-academy.html?tool=quantum-espresso
- VASP | vasp-academy.html?tool=vasp
- ABINIT | software.html?tool=abinit
- CP2K | software.html?tool=cp2k
- GPAW | software.html?tool=gpaw
- SIESTA | software.html?tool=siesta
- CASTEP | castep-academy.html?tool=castep
- WIEN2k | software.html?tool=wien2k
- LAMMPS | lammps-academy.html?tool=lammps
- GROMACS | software.html?tool=gromacs
- OpenMM | software.html?tool=openmm
- HOOMD-blue | software.html?tool=hoomd-blue
- DL_POLY | software.html?tool=dl-poly
- ANSYS Mechanical | ansys-mechanical-academy.html?tool=ansys-mechanical
- Abaqus | abaqus-academy.html?tool=abaqus
- CalculiX | software.html?tool=calculix
- Code_Aster | software.html?tool=code-aster
- ANSYS Fluent | ansys-fluent-academy.html?tool=ansys-fluent
- ANSYS CFX | ansys-cfx-academy.html?tool=ansys-cfx
- OpenFOAM | openfoam-academy.html?tool=openfoam
- SU2 | software.html?tool=su2
- Simcenter STAR-CCM+ | software.html?tool=star-ccm-plus
- COMSOL Multiphysics | comsol-academy.html?tool=comsol
- MOOSE Framework | software.html?tool=moose
- Ansys Multiphysics | software.html?tool=ansys-multiphysics
- Elmer | software.html?tool=elmer
- Thermo-Calc | thermo-calc-academy.html?tool=thermo-calc
- Pandat | pandat-academy.html?tool=pandat
- JMatPro | jmatpro-academy.html?tool=jmatpro
- pycalphad | pycalphad-academy.html?tool=pycalphad
- SCAPS-1D | scaps-1d-academy.html?tool=scaps-1d
- wxAMPS | wxamps-academy.html?tool=wxamps
- AFORS-HET | afors-het-academy.html?tool=afors-het
- Silvaco ATLAS | silvaco-atlas-academy.html?tool=silvaco-atlas
- Synopsys Sentaurus TCAD | sentaurus-tcad-academy.html?tool=sentaurus-tcad
- BIOVIA Materials Studio | software.html?tool=materials-studio
- MedeA | software.html?tool=medea
- Atomic Simulation Environment (ASE) | ase-pymatgen-academy.html?tool=ase
- pymatgen | ase-pymatgen-academy.html?tool=pymatgen
- Atomsk | software.html?tool=atomsk
- OVITO | scientific-visualization-academy.html?tool=ovito
- VESTA | scientific-visualization-academy.html?tool=vesta
- VMD | software.html?tool=vmd
- Avogadro | software.html?tool=avogadro
- ParaView | scientific-visualization-academy.html?tool=paraview
- Gmsh | gmsh-salome-academy.html?tool=gmsh
- SALOME | gmsh-salome-academy.html?tool=salome
- Python | python-jupyter-academy.html?tool=python
- JupyterLab | python-jupyter-academy.html?tool=jupyterlab
- NumPy | python-jupyter-academy.html?tool=numpy
- SciPy | python-jupyter-academy.html?tool=scipy
- pandas | python-jupyter-academy.html?tool=pandas
- scikit-learn | materials-machine-learning-academy.html?tool=scikit-learn
- PyTorch | materials-machine-learning-academy.html?tool=pytorch
- TensorFlow | materials-machine-learning-academy.html?tool=tensorflow
- matminer | materials-machine-learning-academy.html?tool=matminer
- MatGL | materials-machine-learning-academy.html?tool=matgl
- MATLAB | software.html?tool=matlab
- GNU Octave | software.html?tool=gnu-octave
- Julia | software.html?tool=julia
- MPI | hpc-academy.html?tool=mpi
- OpenMP | hpc-academy.html?tool=openmp
- Slurm | hpc-academy.html?tool=slurm
- NVIDIA CUDA | hpc-academy.html?tool=cuda
- Matplotlib | python-jupyter-academy.html?tool=matplotlib
