const prompt =require("prompt-sync")()
 
//perguntar ao usuario qual caracteristica mais combina com ele 
let traco =prompt("Escolha  um traço para (coragem, inteligencia ou lealdade")

// verificar a escolha
if ( traco=== "coragem"){
    console.log(" voce é a Eleven")}

else if( traco==="inteligencia"){
    console.log(" voce é o will")}

else if (traco==="lealdade"){
    console.log( " voce é Mike")}
 else {
    console.log("voce é o Demogrogorn! azuis amado")}
