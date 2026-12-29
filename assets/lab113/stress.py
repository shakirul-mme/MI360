import pandas as pd
import matplotlib.pyplot as plt
data = pd.read_csv("load.csv").dropna().sort_values("strain")
print(data.stress_MPa.iat[-1] / data.strain.iat[-1], "MPa")
data.plot(x="strain", y="stress_MPa", marker="o")
plt.ylabel("Stress (MPa)")
plt.savefig("stress.png")
