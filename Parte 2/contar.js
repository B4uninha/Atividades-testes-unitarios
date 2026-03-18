function contar(texto, limite) {
  const comprimentoAtual = texto.length;
  return limite - comprimentoAtual;
}

module.exports = contar;