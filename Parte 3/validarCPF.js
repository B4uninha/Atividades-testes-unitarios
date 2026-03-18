function validarCPF(cpf) {
  // Remove caracteres não numéricos (garantindo que trabalhamos só com dígitos)
  const num = cpf.replace(/\D/g, '');

  // 1. Verifica se tem exatamente 11 dígitos
  if (num.length !== 11) return false;

  // 2. Verifica se é uma sequência repetida (ex: 11111111111)
  if (/^(\d)\1{10}$/.test(num)) return false;

  // 3. Cálculo do primeiro dígito verificador
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(num.charAt(i)) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(num.charAt(9))) return false;

  // 4. Cálculo do segundo dígito verificador
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(num.charAt(i)) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(num.charAt(10))) return false;

  return true;
}

module.exports = validarCPF;