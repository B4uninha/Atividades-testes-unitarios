function calcularPreco(precoOriginal, percentualDesconto) {
  // Validação conforme regra de negócio
  if (percentualDesconto < 0 || percentualDesconto > 100) {
    return null;
  }

  const desconto = precoOriginal * (percentualDesconto / 100);
  return precoOriginal - desconto;
}

module.exports = calcularPreco;