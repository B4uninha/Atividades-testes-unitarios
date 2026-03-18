// multiplicar.test.js
const multiplicar = require('./multiplicar.js');

test('deve retornar 6 ao multiplicar 2 e 3', () => {
  expect(multiplicar(2, 3)).toBe(6);
});

test('deve retornar 0 ao multiplicar qualquer número por zero', () => {
  expect(multiplicar(10, 0)).toBe(0);
});

test('deve retornar um número negativo ao multiplicar um positivo por um negativo', () => {
  expect(multiplicar(5, -2)).toBe(-10);
});

test('deve retornar um número positivo ao multiplicar dois negativos', () => {
  expect(multiplicar(-4, -2)).toBe(8);
});