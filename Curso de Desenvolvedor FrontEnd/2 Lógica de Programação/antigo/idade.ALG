Algoritmo "Algoritmo de Função"
   funcao idade(ano, nasc:inteiro):inteiro
var
   idadeAtual:inteiro
inicio
   idadeAtual <- ano - nasc
   retorne idadeAtual
fimfuncao
Var
   x,y : inteiro
Inicio
   escreva("Digite o ano atual:")
   leia(x)
   escreva("Digite o ano de nascimento:" )
   leia(y)

   escreva("Sua idade é: " , idade(x,y),"anoa")
fimfuncao

Fimalgoritmo