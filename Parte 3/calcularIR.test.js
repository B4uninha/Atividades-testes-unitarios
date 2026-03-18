// calcularIR.test.js
const calcularIR = require('./calcularIR.js');

test('deve ser isento para salário de 20.000', () => {
  expect(calcularIR(20000)).toBe(0);
});

test('deve aplicar 7,5% para a primeira faixa (ex: 30.000)', () => {
  // 30000 * 0.075 = 2250
  expect(calcularIR(30000)).toBe(2250);
});

test('deve aplicar 15% para a segunda faixa (ex: 40.000)', () => {
  // 40000 * 0.15 = 6000
  expect(calcularIR(40000)).toBe(6000);
});

test('deve aplicar 27,5% para salários muito altos (ex: 100.000)', () => {
  // 100000 * 0.275 = 27500
  expect(calcularIR(100000)).toBe(27500);
});