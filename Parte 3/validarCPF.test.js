// validarCPF.test.js
const validarCPF = require('./validarCPF.js');

test('deve retornar true para um CPF válido real', () => {
  // Exemplo de CPF válido (algoritmo passa)
  expect(validarCPF('52998224725')).toBe(true);
});

test('deve retornar false para CPFs com todos os números iguais', () => {
  expect(validarCPF('11111111111')).toBe(false);
  expect(validarCPF('00000000000')).toBe(false);
});

test('deve retornar false para CPF com menos de 11 dígitos', () => {
  expect(validarCPF('123456789')).toBe(false);
});

test('deve retornar false para CPF com dígitos verificadores errados', () => {
  expect(validarCPF('12345678901')).toBe(false);
});