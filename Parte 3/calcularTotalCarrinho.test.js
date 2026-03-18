const calcularTotalCarrinho = require('./calcularTotalCarrinho.js');

test('deve calcular o total de um carrinho com múltiplos itens', () => {
  const carrinho = [
    { preco: 10, quantidade: 2 }, // 20
    { preco: 50, quantidade: 1 }, // 50
    { preco: 5, quantidade: 4 }   // 20
  ];
  expect(calcularTotalCarrinho(carrinho)).toBe(90);
});

test('deve retornar 0 para um carrinho vazio', () => {
  expect(calcularTotalCarrinho([])).toBe(0);
});

test('deve funcionar com apenas um item', () => {
  const carrinho = [{ preco: 100, quantidade: 1 }];
  expect(calcularTotalCarrinho(carrinho)).toBe(100);
});

test('deve lidar com preços decimais corretamente', () => {
  const carrinho = [
    { preco: 1.5, quantidade: 2 },
    { preco: 2.25, quantidade: 4 }
  ];
  expect(calcularTotalCarrinho(carrinho)).toBe(12); // 3 + 9
});