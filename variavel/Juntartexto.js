/*
---------------------------
JUNTAR TEXTOS 
-------------------------------
Ás vezes queremos criar uma frase utilizando os valores das nossas variaveis .

esse precesso é chamado de CONCATENAÇÂO ( JUNTAR).

Podemos usar 2 formas :
1.cm o sinal + 
@ . templeite String '' e $ {}

*/

// 1. Usando o + 
let personagem = "Bob Esponja"
let idadeBob = 22

let frase = "ola, meu nome é " + personagem + "e tenho " + idadeBob + " anos"

console.log (frase)

// 2. Template Strings 

let personagemAnime = "Luffy"
let vocacão = " pirata"
 
let frase2 = ´ola eu sou o ${personagemAnime} e sou um ${vocacao}`

Console.log (frase2)