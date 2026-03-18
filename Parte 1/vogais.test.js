// Contar Vogais.test.js
const vogais = require('./vogais.js');

test('deve contar 3 vogais em "banana"', () => {
  expect(vogais('banana')).toBe(3);
});

test('deve funcionar com letras maiúsculas (contar 5 vogais em "ABACATE")', () => {
  expect(vogais('ABACATE')).toBe(4);
});

test('deve retornar 0 para uma string sem vogais como "hmmm"', () => {
  expect(vogais('hmmm')).toBe(0);
});

test('deve contar vogais em frases com espaços', () => {
  expect(vogais('Ola Mundo')).toBe(4); // O, a, u, o
});