const prompt = require("prompt-sync")()

let bateria = Number (prompt("digite a porcentagem da bateria"))

if(bateria >= 30 ){
    console.log(" Bateria suficiente para iniciar a viagem!")
}else{
    console.log("Recaregue o veiculo antes de viajar")
}