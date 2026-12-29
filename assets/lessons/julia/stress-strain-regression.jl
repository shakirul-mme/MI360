# MI 360 educational Julia starter: dependency-free stress-strain regression.
# Values and fit window are illustrative; justify them for real data.
function fit_elastic_slope(strain::Vector{Float64}, stress_MPa::Vector{Float64})
    length(strain) == length(stress_MPa) || error("strain and stress lengths differ")
    mask = (strain .>= 0.0005) .& (strain .<= 0.0020)
    count(mask) >= 2 || error("fit window contains fewer than two points")
    A = hcat(strain[mask], ones(count(mask)))
    coeff = A \ stress_MPa[mask]
    fitted = A * coeff
    residual = stress_MPa[mask] - fitted
    modulus_GPa = coeff[1] / 1000.0
    rmse_MPa = sqrt(sum(abs2, residual) / length(residual))
    return modulus_GPa, rmse_MPa
end
strain = [0.0000, 0.0005, 0.0010, 0.0015, 0.0020, 0.0025, 0.0030, 0.0040]
stress_MPa = [0.0, 100.2, 200.1, 300.4, 400.0, 499.8, 600.6, 798.9]
E_GPa, rmse_MPa = fit_elastic_slope(strain, stress_MPa)
println("Estimated slope: $(round(E_GPa, digits=3)) GPa")
println("Fit-window RMSE: $(round(rmse_MPa, digits=4)) MPa")
