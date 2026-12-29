% MI 360 educational GNU Octave starter: engineering stress-strain regression.
% Requires stress-strain-sample.csv in the current folder.
data = dlmread("stress-strain-sample.csv", ",", 1, 0);
strain = data(:, 1);               % dimensionless engineering strain
stress_MPa = data(:, 2);           % engineering stress in MPa
fitWindow = (strain >= 0.0005) & (strain <= 0.0020);
if sum(fitWindow) < 2
  error("The selected elastic fit window contains fewer than two points.");
endif
p = polyfit(strain(fitWindow), stress_MPa(fitWindow), 1);
E_GPa = p(1) / 1000;
fitStress = polyval(p, strain(fitWindow));
residual = stress_MPa(fitWindow) - fitStress;
fprintf("Estimated slope: %.3f GPa\n", E_GPa);
fprintf("Fit-window RMSE: %.4f MPa\n", sqrt(mean(residual .^ 2)));
plot(strain, stress_MPa, "o", strain(fitWindow), fitStress, "-");
xlabel("Engineering strain (dimensionless)"); ylabel("Engineering stress (MPa)");
title("Illustrative elastic-region regression"); grid on;
legend("Sample data", "Linear fit", "location", "northwest");
