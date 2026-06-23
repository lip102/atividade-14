let notas = [];
let soma = 0;

for (let i = 0; i < 5; i++) {
    notas[i] = parseFloat(prompt(`Nota do aluno ${i + 1}:`));
    soma += notas[i];
}

let media = soma / 5;
let acimaMedia = 0;

for (let i = 0; i < 5; i++) {
    if (notas[i] > media) {
        acimaMedia++;
    }
}

console.log("Média da turma:", media.toFixed(2));
console.log("Alunos acima da média:", acimaMedia);