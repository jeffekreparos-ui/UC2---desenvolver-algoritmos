const prompt=require("prompt-sync")()

let nota = Number(prompt("Digite sua nota"))

//Primeira  decisão 
if( nota >= 7){
    console.log("Aprovado")
}else if(nota >= 5){
    //se não passou na primeira condição, verificamos uma SEGUNDA   condição 
    console.log("Recuperação!")
}else{
    //se nenhuma condição anterior for verdadeira ...
    console.log("reprovado!")
}