let codigos = [];

for (let i = 0; i < 10; i++) {
    codigos[i] = parseInt(prompt(`Digite o código ${i + 1}:`));
}

let busca = parseInt(prompt("Qual código você deseja rastrear?"));

let encontrado = false;

for (let i = 0; i < codigos.length; i++) {
    if (codigos[i] === busca) {
        console.log(`Código encontrado no índice ${i}`);
        encontrado = true;
        break;
    }
}

if (!encontrado) {
    console.log("Código não cadastrado");
}