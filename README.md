# Calculadora

Calculadora web em JavaScript puro, sem bibliotecas.

![Tela da calculadora](docs/preview.png)

## O que ela faz

- Soma, subtração, multiplicação e divisão, respeitando a precedência das operações
- Números decimais e negativos
- Uso pelo teclado: números, operadores, `Enter`, `Backspace` e `Esc`
- Aviso para divisão por zero e expressão incompleta
- Layout adaptado ao celular

## Decisão técnica

A primeira versão calculava com `eval()`, que executa qualquer código recebido. Agora a expressão é dividida em tokens e calculada por um analisador próprio, em `calculadora.js`. Ele aceita só números e operadores, e tem testes automatizados.

## Como rodar

Abra o `index.html` no navegador. Não precisa instalar nada.

Para rodar os testes (Node.js 20 ou superior):

```bash
npm test
```

## Tecnologias

HTML, CSS e JavaScript. Testes com o executor nativo do Node.js.
