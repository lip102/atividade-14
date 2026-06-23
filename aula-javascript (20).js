let estoque = [];
let soma = 0;

for (let i = 0; i < 8; i++) {
    estoque[i] = parseInt(prompt(`Digite a quantidade do produto ${i + 1}:`));
    soma += estoque[i];
}

console.log("Total de caixas em estoque:", soma);