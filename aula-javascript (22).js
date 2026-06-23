let alunos = [];

for (let i = 0; i < 6; i++) {
    alunos[i] = prompt(`Digite o nome do aluno ${i + 1}:`);
}

console.log("Ordem inversa:");

for (let i = alunos.length - 1; i >= 0; i--) {
    console.log(alunos[i]);
}