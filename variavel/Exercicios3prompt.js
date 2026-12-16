//exercicio 3 - imigração intergalatica 
// inportando o prompt-sync

const prompt = require('prompt-sync')()

// Perguntando os dados de visitante

let Nome = prompt ("digite onome do alienigena")
let planeta = prompt ("digite o plneta de origem")
let olhos = prompt ("digite a quantidade de olhos ")
let comida = prompt ("Qual é a comida terrestre favorita ")
let motivo = prompt (" Qual eo motivo da visita a terra")

//exibindo a ficha do visitante 
console.log (" /===================================")
console.log ( " FICHA DE IMIGRAÇÃO INTERGALACTICA")
console.log ("====================================")

console.log ("Nome:" + Nome)
console.log ("planeta de origem:" + planeta)
console.log (" Quantidade de olhos " + olhos)
console.log ("comida terrestre favorita: " + comida )
console.log ("Motivo da visita:" + motivo)
console.log ("========================================")
console.log ("  Entrada na terra registrada")