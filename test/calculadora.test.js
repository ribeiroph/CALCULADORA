const test = require('node:test');
const assert = require('node:assert/strict');
const { avaliar } = require('../calculadora');

test('faz as quatro operações', () => {
  assert.equal(avaliar('2+3'), 5);
  assert.equal(avaliar('2-3'), -1);
  assert.equal(avaliar('4*3'), 12);
  assert.equal(avaliar('9/2'), 4.5);
});

test('respeita a precedência e a ordem da esquerda para a direita', () => {
  assert.equal(avaliar('2+3*4'), 14);
  assert.equal(avaliar('10-2-3'), 5);
  assert.equal(avaliar('20/2/5'), 2);
});

test('aceita números negativos e decimais', () => {
  assert.equal(avaliar('-5+2'), -3);
  assert.equal(avaliar('0.1+0.2'), 0.3);
});

test('recusa divisão por zero', () => {
  assert.throws(() => avaliar('5/0'), /Divisão por zero/);
});

test('recusa expressões inválidas, inclusive código', () => {
  for (const entrada of ['', '2+', '1 2', '2**3', 'alert(1)']) {
    assert.throws(() => avaliar(entrada), /Expressão inválida/);
  }
});
