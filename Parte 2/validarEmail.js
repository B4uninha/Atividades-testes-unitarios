function validarEmail(email) {
  // 1. Verifica se contém exatamente um símbolo @
  const partes = email.split('@');
  if (partes.length !== 2) return false;

  const usuario = partes[0];
  const dominio = partes[1];

  if (usuario.length === 0) return false;

  if (dominio.length === 0 || !dominio.includes('.')) return false;

  if (dominio.startsWith('.') || dominio.endsWith('.')) return false;

  return true;
}

module.exports = validarEmail;