// agruparPorCategoria.js
function agruparPorCategoria(produtos) {
  return produtos.reduce((acumulador, produto) => {
    const { nome, categoria } = produto;

    // Se a categoria ainda não existe no objeto, inicializamos ela com um array vazio
    if (!acumulador[categoria]) {
      acumulador[categoria] = [];
    }

    // Adicionamos o nome do produto ao array da categoria
    acumulador[categoria].push(nome);

    return acumulador;
  }, {}); // Iniciamos com um objeto vazio {}
}

module.exports = agruparPorCategoria;