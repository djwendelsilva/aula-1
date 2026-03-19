let number1 = Number(prompt("Digite o primeiro número:"));
let number2 = Number(prompt("Digite o segundo número:"));

let soma = number1 + number2;
let resultado;

if (soma >= 10) {
    resultado = soma + 5;
} else {
    resultado = soma - 7;
}

console.log("O resultado final é: " + resultado);