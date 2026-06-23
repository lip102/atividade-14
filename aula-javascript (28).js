let matriz = [];

for (let i = 0; i < 3; i++) {
    matriz[i] = [];

    for (let j = 0; j < 4; j++) {
        matriz[i][j] = parseFloat(
            prompt(`Equipe ${i + 1} - Trimestre ${j + 1}:`)
        );
    }
}

for (let i = 0; i < 3; i++) {
    let maior = matriz[i][0];

    for (let j = 1; j < 4; j++) {
        if (matriz[i][j] > maior) {
            maior = matriz[i][j];
        }
    }

    console.log(`Maior pontuação da equipe ${i + 1}: ${maior}`);
}