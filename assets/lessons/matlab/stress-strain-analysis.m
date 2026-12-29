% MI 360 educational MATLAB starter: engineering stress-strain regression.
% Requires stress-strain-sample.csv in the current folder.
% The fit window is illustrative; justify it for real experimental data.
T = readtable("stress-strain-sample.csv");
strain = T.strain;                 % dimensionless engineering strain
stress_MPa = T.stress_MPa;         % engineering stress in MPa
fitWindow = strain >= 0.0005 & strain <= 0.0020;
if nnz(fitWindow) < 2
    error("The selected elastic fit window contains fewer than two points.");
end
p = polyfit(strain(fitWindow), stress_MPa(fitWindow), 1);
E_GPa = p(1) / 1000;
fitStress = polyval(p, strain(fitWindow));
residual = stress_MPa(fitWindow) - fitStress;
fprintf("Estimated slope: %.3f GPa\n", E_GPa);
fprintf("Fit-window RMSE: %.4f MPa\n", sqrt(mean(residual.^2)));
figure; plot(strain, stress_MPa, "o", "DisplayName", "Sample data"); hold on;
plot(strain(fitWindow), fitStress, "-", "LineWidth", 1.5, "DisplayName", "Linear fit");
xlabel("Engineering strain (dimensionless)"); ylabel("Engineering stress (MPa)");
legend("Location", "best"); grid on; title("Illustrative elastic-region regression");
