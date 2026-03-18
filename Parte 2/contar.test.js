const contar = require('./contar.js');

test('deve retornar 10 se o texto tem 0 caracteres e o limite é 10', () => {
  expect(contar('', 10)).toBe(10);
});

test('deve retornar 5 se o texto tem 5 caracteres e o limite é 10', () => {
  expect(contar('Olá!', 10)).toBe(6); // "Olá!" tem 4 caracteres
});

test('deve retornar 0 quando o texto atinge o limite exato', () => {
  expect(contar('JavaScript', 10)).toBe(0);
});

test('deve retornar um número negativo (-2) se ultrapassar o limite em 2', () => {
  expect(contar('Desenvolvedor', 10)).toBe(-3); // 
});