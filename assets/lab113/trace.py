import matplotlib.pyplot as plt
steps, temps = [], []
with open("log.lammps") as log:
    for line in log:
        row = line.split()
        if len(row) == 6 and row[0].isdigit():
            steps.append(int(row[0]))
            temps.append(float(row[1]))
plt.plot(steps, temps, "o-")
plt.xlabel("Step")
plt.ylabel("Reduced temperature")
plt.savefig("temperature.png")
