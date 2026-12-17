// Avalia expressões aritméticas sem usar eval().
// Precedência: * e / antes de + e -. Aceita decimais e sinal negativo.

function tokenizar(expressao) {
  const tokens = [];
  const padrao = /\s*(\d+\.?\d*|\.\d+|[+\-*/])/y;
  let posicao = 0;

  while (posicao < expressao.length) {
    padrao.lastIndex = posicao;
    const resultado = padrao.exec(expressao);
    if (!resultado) throw new Error('Expressão inválida');
    tokens.push(resultado[1]);
    posicao = padrao.lastIndex;
  }

  return tokens;
}

function avaliar(expressao) {
  const tokens = tokenizar(expressao.trim());
  let i = 0;

  function fator() {
    const token = tokens[i++];
    if (token === '-') return -fator();
    if (token === '+') return fator();

    const numero = Number(token);
    if (token === undefined || Number.isNaN(numero)) throw new Error('Expressão inválida');
    return numero;
  }

  function termo() {
    let valor = fator();
    while (tokens[i] === '*' || tokens[i] === '/') {
      const operador = tokens[i++];
      const direita = fator();
      if (operador === '/' && direita === 0) throw new Error('Divisão por zero');
      valor = operador === '*' ? valor * direita : valor / direita;
    }
    return valor;
  }

  let total = termo();
  while (tokens[i] === '+' || tokens[i] === '-') {
    const operador = tokens[i++];
    const direita = termo();
    total = operador === '+' ? total + direita : total - direita;
  }

  if (i < tokens.length) throw new Error('Expressão inválida');

  // Evita resultados como 0.1 + 0.2 = 0.30000000000000004
  return Number(total.toPrecision(12));
}

// Permite usar a mesma função no navegador e nos testes com Node.js
if (typeof module !== 'undefined') module.exports = { avaliar };
