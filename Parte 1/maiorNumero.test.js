const maiorNumero = require('./maiorNumero.js');

test('deve retornar 10 como o maior número do array [1, 5, 10, 3]', () => {
  expect(maiorNumero([1, 5, 10, 3])).toBe(10);
});

test('deve retornar o número correto em um array com negativos [-5, -1, -10]', () => {
  expect(maiorNumero([-5, -1, -10])).toBe(-1);
});

test('deve retornar undefined para um array vazio []', () => {
  expect(maiorNumero([])).toBeUndefined();
});

test('deve retornar o próprio número se o array tiver apenas um elemento', () => {
  expect(maiorNumero([42])).toBe(42);
});