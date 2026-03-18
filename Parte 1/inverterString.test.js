// inverterString.test.js
const inverterString = require('./inverterString.js');

test('deve inverter a string "abc" para "cba"', () => {
  expect(inverterString('abc')).toBe('cba');
});

test('deve inverter "Jest" para "tseJ"', () => {
  expect(inverterString('Jest')).toBe('tseJ');
});

test('deve manter uma string vazia como vazia', () => {
  expect(inverterString('')).toBe('');
});

test('deve inverter frases com espaços', () => {
  expect(inverterString('ola mundo')).toBe('odnum alo');
});