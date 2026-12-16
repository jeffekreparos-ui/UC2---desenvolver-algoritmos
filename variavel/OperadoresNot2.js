const prompt = require("prompt-sync")()
// Pedimos a idade da pessoa 


let idade = Number(prompt("digite sua idade:"))
identidade é valido? (sin/não)


// transforma o texto digitado
documentoValido = prompt(" o documentode identidade é valido:")
//verificando a idade 
let maiorDeIdade= idade>= 18
//Para poder compar, AS DUAS condição precisao ser verdadeiras, então precisamos usar && (E)
let poderComprar = maiorDeIdade && documentoValido
// imprimo
console.log("\n pode compra bebida alcoólica/",poderComprar)
