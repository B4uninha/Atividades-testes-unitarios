const nomeProprio = require('./nomeProprio.js');

test('deve capitalizar "joão silva" para "João Silva"', () => {
  expect(nomeProprio('joão silva')).toBe('João Silva');
});

test('deve tratar letras maiúsculas no meio da palavra (ex: "jOãO" -> "João")', () => {
  expect(nomeProprio('jOãO sILvA')).toBe('João Silva');
});

test('deve funcionar para nomes com mais de duas partes', () => {
  expect(nomeProprio('maria eduarda dos santos')).toBe('Maria Eduarda Dos Santos');
});

test('deve lidar com apenas um nome', () => {
  expect(nomeProprio('ana')).toBe('Ana');
});