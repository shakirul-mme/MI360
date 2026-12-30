import matplotlib.pyplot as plt
import numpy as np
x, y = np.loadtxt("curve.csv", delimiter=",", skiprows=1, unpack=True)
plt.plot(x, y, "o-")
plt.xlabel("Strain (%)"); plt.ylabel("Stress (LJ)")
plt.show()
