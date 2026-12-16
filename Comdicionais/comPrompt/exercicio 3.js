const prompt = require("prompt-sync")()

//let chapeu = Number(prompt("casa do estudante"))
let pontuaçãoCoragem = Number(prompt("digite nivel coragem: "))
let pontuaçãoInteligecia = Number(prompt("nivel de Inteligencia"))
let pontuaçãoLealdade = Number(prompt("digite nivel lealdade"))

if (pontuaçãoCoragem>=80){
    console.log("grifinoria")    
}if(pontuaçãoInteligecia >=80){
    console.log("Corvinal")
}if(pontuaçãoLealdade>=80){
    console.log("lufa-lufa")
}else{
    console.log("sonserina")
}