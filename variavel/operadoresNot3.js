const prompt = require("prompt-sync")()

let cuponDesconto =nunber( prompt(" digite valor da compra :r$ "))
let clientevip= prompt("o cliente é vip? (sim/não)")

// verifico as duascondições com ou (\\)
let podeUsarCupom = valorCompra > 100 || clienteVip === "sim"
// Mostra o result 
console.log("pode usar o cupom? ", podeUsarcupom)
