const calcular = require('./calcular.js');

test('deve retornar 1 ao calcular o fatorial de 0', () => {
  expect(calcular(0)).toBe(1);
});

test('deve retornar 1 ao calcular o fatorial de 1', () => {
  expect(calcular(1)).toBe(1);
});

test('deve retornar 120 ao calcular o fatorial de 5', () => {
  // 5! = 5 * 4 * 3 * 2 * 1 = 120
  expect(calcular(5)).toBe(120);
});

test('deve retornar 720 ao calcular o fatorial de 6', () => {
  expect(calcular(6)).toBe(720);
});