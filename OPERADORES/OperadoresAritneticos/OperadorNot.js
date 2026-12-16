//operador ! - NÃO | NOT 

// operador | signiffica NÃO .Ele INVERTE um valor logico 

// !true -> false
// ! false -> true 

// Imagine uma porta. se aporta. se aporta NÃO estiver trancada, podemos entrar.

const prompt = require("prompt-sync")()

let resposta = prompt("A porta está trancada? (sim/não):")

// Trasformamos a resposta em true ou false 
let portaTrancada = resposta === "sim"

console.log("\n porta esta trancada/")
console.log(portaTrancada)
/** 
 * Agora usamos |
 * Se portalTranca = false -> !portaTranca
 */
 let podeEtrar = !portaTrancada
 console.log("\n NÃO esta trancada ?")
 console.log(!portaTrancada)

 console.log("\n pode entrar?")
 console.log(podeEtrar)
 