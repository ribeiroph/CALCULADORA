const visor = document.getElementById('visor');
const mensagem = document.getElementById('mensagem');
const OPERADORES = ['+', '-', '*', '/'];

let expressao = '';
let mostrandoResultado = false;

function atualizarVisor() {
  visor.textContent = expressao.replace(/\*/g, '×').replace(/\//g, '÷') || '0';
}

function inserir(caractere) {
  mensagem.textContent = '';
  const ultimo = expressao.slice(-1);

  if (OPERADORES.includes(caractere)) {
    if (!expressao && caractere !== '-') return;
    if (expressao === '-') return;
    // Trocar de operador substitui o anterior em vez de acumular
    if (OPERADORES.includes(ultimo)) expressao = expressao.slice(0, -1);
  } else if (mostrandoResultado) {
    expressao = '';
  }

  if (caractere === '.') {
    const numeroAtual = expressao.split(/[+\-*/]/).pop();
    if (numeroAtual.includes('.')) return;
    if (!numeroAtual) expressao += '0';
  }

  expressao += caractere;
  mostrandoResultado = false;
  atualizarVisor();
}

function limpar() {
  expressao = '';
  mostrandoResultado = false;
  mensagem.textContent = '';
  atualizarVisor();
}

function apagar() {
  expressao = mostrandoResultado ? '' : expressao.slice(0, -1);
  mostrandoResultado = false;
  mensagem.textContent = '';
  atualizarVisor();
}

function calcular() {
  if (!expressao) return;
  try {
    const resultado = String(avaliar(expressao));
    if (/[e]|Infinity/.test(resultado)) throw new Error('Número fora do limite');
    expressao = resultado;
    mostrandoResultado = true;
    mensagem.textContent = '';
    atualizarVisor();
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
}

const acoes = { limpar, apagar, calcular };

document.querySelector('.teclas').addEventListener('click', (evento) => {
  const botao = evento.target.closest('button');
  if (!botao) return;
  if (botao.dataset.acao) acoes[botao.dataset.acao]();
  else inserir(botao.dataset.valor);
});

document.addEventListener('keydown', (evento) => {
  if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
  const tecla = evento.key === ',' ? '.' : evento.key;

  if (/^[\d.+\-*/]$/.test(tecla)) inserir(tecla);
  else if (tecla === 'Enter' || tecla === '=') calcular();
  else if (tecla === 'Backspace') apagar();
  else if (tecla === 'Escape') limpar();
  else return;

  evento.preventDefault();
});
