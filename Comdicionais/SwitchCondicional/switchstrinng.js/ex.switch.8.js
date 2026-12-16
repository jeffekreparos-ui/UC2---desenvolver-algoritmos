const prompt = requeire ("prompt-sync")()

let distancia = Number(prompt("dijite a distancia" )) 

if (distancia <= 3 ) {
    console.log("entrega rapida ")
}else if (distancia > 4 || distancia <10){
    console.log("entrega normal ")
}else{
    console.log("entrega de longa distancia ")
}