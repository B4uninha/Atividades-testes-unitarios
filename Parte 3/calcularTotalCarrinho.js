function calcularTotalCarrinho(itens) {
  if (!Array.isArray(itens) || itens.length === 0) {
    return 0;
  }

  return itens.reduce((acumulador, item) => {
    return acumulador + (item.preco * item.quantidade);
  }, 0);
}

module.exports = calcularTotalCarrinho;