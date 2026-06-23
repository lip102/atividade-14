let matriz = [];
let somaDiagonal = 0;

for (let i = 0; i < 3; i++) {
    matriz[i] = [];

    for (let j = 0; j < 3; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor [${i}][${j}]:`));
    }
}

console.log("Elementos da diagonal principal:");

for (let i = 0; i < 3; i++) {
    console.log(matriz[i][i]);
    somaDiagonal += matriz[i][i];
}

console.log("Soma da diagonal principal:", somaDiagonal);