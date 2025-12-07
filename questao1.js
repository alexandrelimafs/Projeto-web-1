let valor = parseFloat(prompt("Digite o valor:"));
let origem = prompt("Moeda de origem (BRL, USD ou EUR):");
let destino = prompt("Moeda de destino (BRL, USD ou EUR):");

if (valor <= 0) {
    alert("O valor deve ser maior que zero!");
}
else if (origem == destino) {
    alert("A moeda de origem deve ser diferente da moeda de destino!");
}
else {

    let taxa = 0;

    if (origem == "BRL" && destino == "USD") {
        taxa = 0.18;
    }
    else if (origem == "BRL" && destino == "EUR") {
        taxa = 0.16;
    }

    else if (origem == "USD" && destino == "BRL") {
        taxa = 5.50;
    }
    else if (origem == "USD" && destino == "EUR") {
        taxa = 0.90;
    }

    else if (origem == "EUR" && destino == "BRL") {
        taxa = 6.10;
    }
    else if (origem == "EUR" && destino == "USD") {
        taxa = 1.12;
    }

    let convertido = valor * taxa;

    alert(valor + " " + origem + " = " + convertido.toFixed(2) + " " + destino);

    let lista = "Conversões de 1 a 10:\n\n";

    for (let i = 1; i <= 10; i++) {
        lista += i + " " + origem + " = " + (i * taxa).toFixed(2) + " " + destino + "\n";
    }

    alert(lista);
}