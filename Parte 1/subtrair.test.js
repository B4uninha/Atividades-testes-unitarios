// subtrair.test.js
const subtrair = require('./subtrair.js');

test('deve retornar 5 ao subtrair 10 de 15', () => {
  expect(subtrair(15, 10)).toBe(5);
});

test('deve retornar um número negativo se o segundo for maior', () => {
  expect(subtrair(5, 10)).toBe(-5);
});

test('deve retornar 0 ao subtrair números iguais', () => {
  expect(subtrair(7, 7)).toBe(0);
});