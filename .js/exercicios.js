 // declarando uma função que recebe uma temperatura em fahreenheit.

 function converterParacelsius(fahreenheit){
    // Aplicando a formula de converção 
    let celsis=(fahreenheit - 32) * 5/9

    // Retornando o resultado de conversão 
     return celsis 

}

// chamada de função 

let resultado = converterParacelsius(98)
// exibido o resultado no terminal 
console.log (`temperatura em celsius:${resultado.toFixed(2)}ºc`)