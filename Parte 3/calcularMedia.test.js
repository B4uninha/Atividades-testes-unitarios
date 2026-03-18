const calcularMedia = require('./calcularMedia.js');

test('deve calcular a média correta de [7, 8, 9] como 8', () => {
  expect(calcularMedia([7, 8, 9])).toBe(8);
});

test('deve retornar 0 para um array de notas vazio', () => {
  expect(calcularMedia([])).toBe(0);
});

test('deve calcular a média com notas decimais [5.5, 6.5, 9.0]', () => {
  expect(calcularMedia([5.5, 6.5, 9.0])).toBe(7);
});

test('deve retornar a própria nota se houver apenas uma', () => {
  expect(calcularMedia([10])).toBe(10);
});