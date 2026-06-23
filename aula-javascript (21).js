let temperaturas = [];
let maior;
let indiceMaior = 0;

for (let i = 0; i < 10; i++) {
    temperaturas[i] = parseFloat(prompt(`Temperatura do dia ${i + 1}:`));

    if (i === 0 || temperaturas[i] > maior) {
        maior = temperaturas[i];
        indiceMaior = i;
    }
}

console.log(`Maior temperatura: ${maior}°C`);
console.log(`Índice: ${indiceMaior}`);