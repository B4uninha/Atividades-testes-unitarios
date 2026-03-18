const calcularPreco = require('./calcularPreco.js');

test('deve aplicar 10% de desconto em 100 reais e retornar 90', () => {
  expect(calcularPreco(100, 10)).toBe(90);
});

test('deve retornar o preço original se o desconto for 0%', () => {
  expect(calcularPreco(50, 0)).toBe(50);
});

test('deve retornar null se o percentual for maior que 100', () => {
  expect(calcularPreco(100, 105)).toBeNull();
});

test('deve retornar null se o percentual for maior que 100', () => {
  expect(calcularPreco(100, 105)).toBeNull();
});

test('deve retornar null se o percentual for negativo', () => {
  expect(calcularPreco(100, -5)).toBeNull();
});

test('deve funcionar com valores decimais', () => {
  expect(calcularPreco(100, 12.5)).toBe(87.5);
});