let matriz = [];

for (let i = 0; i < 3; i++) {
    matriz[i] = [];

    for (let j = 0; j < 3; j++) {
        matriz[i][j] = parseInt(prompt(`Digite o valor [${i}][${j}]:`));
    }
}

console.log("Matriz:");

for (let i = 0; i < 3; i++) {
    console.log(matriz[i].join(" "));
}