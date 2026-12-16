const prompt=require("prompt-sync")()

let saldo=Number(prompt("DIGITE O SEU SALDO, CANSADO CLT:R$"))

PASSO 2 : SOLICITA O VALOR DA COMPRA 
let ValorCompra =Number(prompt("digite o valor da compra:r$"))

// passo 3 : verifica dr o saldo é  suficiente 
// se o saldo > = valorCompra -> compra aprovada
// caso contrario > passar vergonha na frente do (a)atendente
let resultado= saldo>= valorCompra 

"compra aprovada nossa como voce .e pobre ;"