// agruparPorCategoria.test.js
const agruparPorCategoria = require('./agruparPorCategoria.js');

test('deve agrupar produtos corretamente por suas categorias', () => {
  const produtos = [
    { nome: 'Maçã', categoria: 'Fruta' },
    { nome: 'Banana', categoria: 'Fruta' },
    { nome: 'Cenoura', categoria: 'Legume' }
  ];

  const resultadoEsperado = {
    Fruta: ['Maçã', 'Banana'],
    Legume: ['Cenoura']
  };

  expect(agruparPorCategoria(produtos)).toEqual(resultadoEsperado);
});

test('deve retornar um objeto vazio se a lista de produtos for vazia', () => {
  expect(agruparPorCategoria([])).toEqual({});
});

test('deve lidar com categorias que possuem apenas um produto', () => {
  const produtos = [{ nome: 'Carne', categoria: 'Açougue' }];
  expect(agruparPorCategoria(produtos)).toEqual({ Açougue: ['Carne'] });
});
