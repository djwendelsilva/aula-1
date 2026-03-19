let salario = Number(prompt("Digite o salário atual:"));
let reajuste;

if (salario < 500) {
    reajuste = 0.15; // 15%
} else if (salario <= 1000) {
    reajuste = 0.10; // 10%
} else {
    reajuste = 0.05; // 5%
}

let novoSalario = salario + (salario * reajuste);

alert("Novo salário: R$ " + novoSalario.toFixed(2));