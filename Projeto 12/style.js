let idade = Number(prompt("Digite a sua idade:"));
let categoria;

if (idade < 18) {
    categoria = "Young";
} else if (idade < 60) {
   
    categoria = "Adulto";
} else {
 
    categoria = "Ancião";
}

console.log("Você é: " + categoria);
console.log("Idade: " + idade + " | Categoria: " + categoria);