// Número par.test.js
const par = require('./par.js');

test('deve retornar true para o número 4 (par)', () => {
  expect(par(4)).toBe(true);
});

test('deve retornar false para o número 7 (ímpar)', () => {
  expect(par(7)).toBe(false);
});

test('deve retornar true para o número 0 (par)', () => {
  expect(par(0)).toBe(true);
});

test('deve retornar true para números pares negativos como -2', () => {
  expect(par(-2)).toBe(true);
});