let tipo = prompt("Tipo de veículo (carro ou moto):");
let horas = parseInt(prompt("Quantidade de horas estacionadas:"));
let mensalista = prompt("O cliente é mensalista? (sim ou nao):");

if (horas <= 0) {
    alert("A quantidade de horas deve ser maior que zero!");
} 
else {

    let valor = 0;

    if (tipo == "carro") {

        if (horas <= 2) {
            valor = 10;
        } else {
            valor = 10 + (horas - 2) * 3;
        }

    }
    else if (tipo == "moto") {

        if (horas <= 2) {
            valor = 8;
        } else {
            valor = 8 + (horas - 2) * 2;
        }

    }
    else {
        alert("Tipo de veículo inválido!");
    }

    if (mensalista == "sim") {
        valor = valor - (valor * 0.10);
    }

    alert("Valor total a pagar: R$ " + valor.toFixed(2));
}