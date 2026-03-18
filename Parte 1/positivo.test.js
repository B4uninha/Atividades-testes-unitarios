// positivo.test.js
const positivo = require('./positivo.js');

test('deve retornar true para o número 5 (positivo)', () => {
  expect(positivo(5)).toBe(true);
});

test('deve retornar false para o número -3 (negativo)', () => {
  expect(positivo(-3)).toBe(false);
});

test('deve retornar false para o número 0 (conforme regra)', () => {
  expect(positivo(0)).toBe(false);
});

test('deve retornar true para um número decimal positivo como 0.1', () => {
  expect(positivo(0.1)).toBe(true);
});