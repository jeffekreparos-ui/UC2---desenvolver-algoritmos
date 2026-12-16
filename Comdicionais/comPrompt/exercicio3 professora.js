
const prompt =require("prompt-sync")()

// Recebendo as três pontuações 

let coragem = Number (prompt("digite sua pontuações de coragem"))
let inteligencia= Number(prompt("digite sua pontuação de inteligencia:"))
let lealdade.log = Number(prompt("digite sua pontuação de lealdade:"))

console.log ("\n o chapeu esta pensando...")
//Grifinoria 
// acoragem precisa;
// 1 ser maior que 80
// 2 ser maior que inteligencia 
// 3 ser maior que lealdade 
if (coragem>80 && coragem > inteligencia && coragem> lealdade){
    console. log ("GRIFINORIA")

}
//  CORVINAL
//A inteligencia precisa ser maior que 80
// e tambem ser a maior doas tres pontuação 
else if( inteligencia > 80 && inteligencia > coragem && inteligencia > lealdade){
    console.log ("CORVINAL!!!")
}
// LUFA- LUFA 
// a lealdade precisa ser maior 80 
// e tambem ser a maior das trespontuações 
else if (lealdade > 80 && lealdade > coragem && lealdade> inteligencia){
    console.log
}
//Sanserina 
// se vai para samserina  nenhuma das condiçoes anteriores fr verdadeira , estudante

else {
    console.log (" sonserina ")
}