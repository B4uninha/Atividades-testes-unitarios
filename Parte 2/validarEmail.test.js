// validarEmail.test.js
const validarEmail = require('./validarEmail.js');

test('deve retornar true para um e-mail válido (ex: teste@email.com)', () => {
  expect(validarEmail('teste@email.com')).toBe(true);
});

test('deve retornar false se não houver @', () => {
  expect(validarEmail('testeemail.com')).toBe(false);
});

test('deve retornar false se houver mais de um @', () => {
  expect(validarEmail('teste@@email.com')).toBe(false);
});

test('deve retornar false se a parte antes do @ for vazia', () => {
  expect(validarEmail('@email.com')).toBe(false);
});

test('deve retornar false se o domínio não tiver ponto', () => {
  expect(validarEmail('teste@email')).toBe(false);
});

test('deve retornar false se o domínio for vazio', () => {
  expect(validarEmail('teste@')).toBe(false);
});