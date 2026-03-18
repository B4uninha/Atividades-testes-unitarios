// math.test.js
const somar = require('./somar.js');

test('deve retornar 5 ao somar 2 e 3', () => {
  expect(somar(2, 3)).toBe(5);
});

test('deve retornar um número negativo ao somar -1 e -1', () => {
  expect(somar(-1, -1)).toBe(-2);
});

test('deve retornar 0 ao somar 0 e 0', () => {
  expect(somar(0, 0)).toBe(0);
});