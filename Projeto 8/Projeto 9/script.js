// let a = 5;
// let b = 10;
// let resultado = a + b;

// let nome = Gabriel Raimundo;
// console´localStorage("meu nome é :" + nome);


// let n1 = 7;
// let n2 = 5;

// let media = (n1 + n2) / 2;
// console.log("A média é: " + media);

// let numero = 7; 
// let resto = numero % 2;

// if (resto === 0) {
//    console.log(`${numero} é um número PAR.`);
//} else {
   // console.log(`${numero} é um número ÍMPAR.`);
}

let nome = prompt("Qual é o seu nome?");
let idade = prompt("Qual é a sua idade?");
let profissao = prompt("Qual é a sua profissão?");

let mensagem = `Seja muito bem vindo ${nome} de ${idade} anos de idade. 
Fiquei sabendo que você é ${profissao}.`;


let a = Number(prompt("Digite o valor do primeiro cateto (a):"));
let b = Number(prompt("Digite o valor do segundo cateto (b):"));

let hipotenusa = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));

console.log(`Para os catetos ${a} e ${b}, a hipotenusa é: ${hipotenusa.toFixed(2)}`);
alert(`A hipotenusa é: ${hipotenusa.toFixed(2)}`);