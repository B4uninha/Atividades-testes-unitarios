// calcularIR.js
function calcularIR(salarioAnual) {
  if (salarioAnual <= 22847.76) {
    return 0; // Isento
  } else if (salarioAnual <= 33919.80) {
    return salarioAnual * 0.075;
  } else if (salarioAnual <= 45012.60) {
    return salarioAnual * 0.15;
  } else if (salarioAnual <= 55976.16) {
    return salarioAnual * 0.225;
  } else {
    return salarioAnual * 0.275;
  }
}

module.exports = calcularIR;