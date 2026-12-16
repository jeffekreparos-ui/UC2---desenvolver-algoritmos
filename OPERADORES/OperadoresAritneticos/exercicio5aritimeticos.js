 /*const prompt = require("prompt-sync")()
 tenho = Number(prompt("tenho ?"))
 Ganho = Number(prompt("ganho"))
 compra = Number(prompt("compra"))
 divide = Number(prompt("divide")) 
 //sobra = Number (prompt("sobra "))
  sobra = ganho - compra /divide
   console.log (sobra )
*/
   // importar a biblioteca prompt-sync
   const prompt = require("prompt-sync")()

   //pergunta quantas moedas o jogador possui 
   let moedasIniciais = Number (prompt("Quantas moedas iniciais o mario tem?"))

   // pergunta quantas missoes foram concluidas 
   let quantidademissoes = Number (prompt("Quantas missões você completou"))
   // pergunta quantas moedas cada missão oferece 
   let moedasPorMissao = Number(prompt("quantas moedas cada missão fornece?")) 
   // calcule o total de moedas ganhas 
   let moedasganhas = quantidademissoes * moedasPorMissao 

   // soma as moedas iniciais 
   let totalMoedas = moedasIniciais + moedasganhas 



   console.log("\n apos as missãos você possui" + totalMoedas + "moedas")
// pergunte opreço do ite comprado 
let preçoItem = Number(prompt('Qual o preço do item ?'))
// subtrai o preço do item
let moedasRestantes = totalMoedas - preçoItem 
// perguntar quantos upgrades
let quantidadeup = Number(prompt("qntde de up? "))
total = moedasRestantes / quantidadeup

//resultado 
console.log("cada up recebe:",total)





