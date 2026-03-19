Algoritmo "Estoque."
var
   totalMercadorias, contador : inteiro
   valorMercadoria, somaTotal, media : real
inicio
   somaTotal <- 0
   contador <- 1

   escreva("Digite o número total de mercadorias no estoque: ")
   leia(totalMercadorias)

   se (totalMercadorias > 0) entao
      repita
         escreva("Digite o valor da ", contador, "ª mercadoria: R$ ")
         leia(valorMercadoria)

         somaTotal <- somaTotal + valorMercadoria
         contador <- contador + 1
      ate contador > totalMercadorias

      media <- somaTotal / totalMercadorias

      escreval("Valor total em estoque: R$ ", somaTotal:2:2)
      escreval("Média de valor das mercadorias: R$ ", media:2:2)
   senao
      escreval("Estoque vazio.")
   fimse
fimalgoritmo