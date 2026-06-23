let A = [];
let B = [];
let C = [];

console.log("Preenchendo Matriz A");

for (let i = 0; i < 2; i++) {
    A[i] = [];

    for (let j = 0; j < 3; j++) {
        A[i][j] = parseInt(prompt(`A[${i}][${j}]:`));
    }
}

console.log("Preenchendo Matriz B");

for (let i = 0; i < 2; i++) {
    B[i] = [];

    for (let j = 0; j < 3; j++) {
        B[i][j] = parseInt(prompt(`B[${i}][${j}]:`));
    }
}

for (let i = 0; i < 2; i++) {
    C[i] = [];

    for (let j = 0; j < 3; j++) {
        C[i][j] = A[i][j] + B[i][j];
    }
}

console.log("Matriz C:");

for (let i = 0; i < 2; i++) {
    console.log(C[i].join(" "));
}