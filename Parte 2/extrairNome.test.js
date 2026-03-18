const extrairNome = require('./extrairNome.js');

test('deve extrair "joao" de "joao@email.com"', () => {
  expect(extrairNome('joao@email.com')).toBe('joao');
});

test('deve retornar a string original se não houver @', () => {
  expect(extrairNome('usuario_sem_arroba')).toBe('usuario_sem_arroba');
});

test('deve considerar apenas o primeiro @ se houver múltiplos', () => {
  expect(extrairNome('primeiro@segundo@provedor.com')).toBe('primeiro');
});

test('deve retornar uma string vazia se o e-mail começar com @', () => {
  expect(extrairNome('@dominio.com')).toBe('');
});