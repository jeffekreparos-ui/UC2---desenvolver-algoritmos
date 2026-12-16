// OPERADORES && - E 
// Usamos && qundo TODAS as condições precisam ser verdadeiras ao mesmo tempo.

/*const PromptSync = require("prompt-sync")

/* const prompt =require ("prompt-sync")()

//   para entrar em um evento, a pessoa precisa ;
//  1) ter 18 anos ou mais 
//    E 
//  2) possuir ingresso 

let idade = nember (prompt("digite sua idade"))
let temIngresso = prompt ("possui ingresso? responda sim ou não")

let podeEntrar = (idade >= 18 && temIngresso === "sim")

console.log("pode entrar no evento?", temIngresso) */

// segundo exercicios .

const prompt = require("prompt-sync")()

let idade = Number(prompt("digite sua idade"))
let assinatura =prompt("possui assinatura?"  )
 let podeAcessar = ( idade =18 && assinatura ==="sim")

 console.log("podeAcessar",  podeAcessar)