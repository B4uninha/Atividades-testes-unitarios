const dividir = require('./dividir.js');

test('deve retornar 5 ao dividir 10 por 2', () => {
  expect(dividir(10, 2)).toBe(5);
});

test('deve retornar 2.5 ao dividir 5 por 2', () => {
  expect(dividir(5, 2)).toBe(2.5);
});

test('deve retornar null ao tentar dividir por zero', () => {
  expect(dividir(10, 0)).toBeNull();
});

test('deve retornar 0 ao dividir 0 por qualquer número diferente de zero', () => {
  expect(dividir(0, 5)).toBe(0);
});