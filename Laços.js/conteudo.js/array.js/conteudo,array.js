//OQUE É UMA ARRAY?
//A é uma estrutura que permite armazenamento vários valores dentro de uma uníca variável.

// IMPORTANTE ; 
//os elementos ficam organizados por indices 
// O primeiro indice é SEMPRE O 
// Podemos consultar, adicionar, alterar e remover dados 

//============================================================================
// 1 . POR QUE UTILIZAMOS ARRAYS / 
// ===========================================================================
// SEM  ARRAU 
// Precisamos criar uma variavel para  cada fruta .

 let fruta1 = "maça"
 let fruta2 = "Banana"
 let fruta3 = "uva "

 console.log(fruta1)

 console.log(fruta2)

 console.log(fruta3)

 //COM ARRAY;
 // Armazanamentos todas as frutas em uma unica veriavel;
 let frutas = ["maça", "banana", "Uva"]
 console.log(frutas)

 // =======================================================
 // .2 ENTENDENDO OS INDICES 
 //========================================================

 // Cade elemento possui uma posição chamada INDICE 
 // ARRAY;
  frutas = [ "maça", "banana", "uva"]
 // INDICES ------------0          1       2 

 // ATENÇION ; A CONTAGEM DOS INDICES COMEEÇA EM ZERA 
 console.log(frutas[0])
 console.log(frutas[1])
 console.log(frutas[2])
console.log(frutas[10])// undefined significa que não existe um valor na posição consultada , e array vai ate indice 2 

// =====================================================
// 3. ARRAYS PODEM ARMAZENAR DIFERENTES TIPOS 
//========================================================
// Arrays de numeros 
let nomes= ["adriele ","lucas ", "joana vendedora "]
// Array de numeros 
let notas = [ 8 , 9 ,10]
//array booleanos 
letaprovados= [ true, true, true ]
// // Array de diversidade com diferentes tipos de dados 
let alunos = ["lucas ",' multifuncional',]

// ====================================================
// // 4 . ALTERANDO UM ELEMENTOS DA ARRAY "
//============================================
 // Vamos  alterar o elementos Adriaele da array nome .

 console.log(nomes[0])
 console.log(nomes)

//=====================================================
// 5. PROPRIEDADE LENGTH
//========================================================
// A propriedade length informa a quantidade de elementos existentas do array .
let pokemons = ["pikachu","Eevee","snorlax"]
console.log(pokemons.length)

// =======================================================
// 6. MÉTODO INCLUDES() - VERIFICA EXISTENCIA 
// ===========================================================

// O metodo includes() verifica se determinando valor existe dentra de  array 

// Retorna 
// true = encontrado
// false = não encontrado 

// Exemplo 
let equipeAsh = ["Pikacha", "Charizard", " Squirtle"]

console.log(equipeAsh.includes("Pikachu"))

//=================================================
 // 7 . MÉTODO PUSH () - ADICIONAR AO FINAL 
 // ==================================================
 // É uma ação que podemos executar sobre array. O pussh adiciona um  novo elemento ao FINAL.


  let equipe =["pikachu", " Chamander"]
  console.log("Antes:",equipe)
  equipe.push("Bulbasaur")
  console.log("Depois:",equipe)


  inventario = []

  //========================================================================
  //  8 . MÉTODO UNSHIFT ()
  //========================================================================
  // UNSHIFT() adiciona um elemento na primeira posição.

  let mochila2 = ["Pikacha","Eeevee"]
  mochila2.unshift("Mew")
  console.log(mochila2)

  //============================================================
  // 9 . MÉTODO SHIFT 
  //============================================================
  // shift() remove o primeiro elemento

  let mochila3 = ["mew","pikachu","Eve"]
  //===================================================================
  Método PopStateEvent() remove o ultimo elemento de um Array.apply
  const meusPexes = ["palhaço","mandaria","esturjão"]
  console.log(meusPeixes)
  meusPeixes.pop()
  console.log(meusPexes)//{"palhaço","mandarim"}

 1// 10 . Método splice(i,n)

 *  O método splice (if,n)remove n elementos a partir da posição i do Array,

 const letras = ["A","B","C","D","E","F","G","H"]
 // INDICES (1)   0 , 1 , 2 , 3 , 4 , 5 , 6 , 7 
 console.log(letras)

 letras.splices (2.1)
 
  // indices (1)


 // 12 .concat()

  // concatenar sinigfica juntar dois ou mais arrays para formar um array 
  // Em javeScript,arrys são estruturas de dados usadas para armazenar listas de elementos ( como numeros, strings,abjetos,etc)

     

  let frutas 2 =["maça","banana"]
  let legumes = ["cenora ", " batata"]

  let alimentos= frutas2. conecat(legumes)

  console.log(alimentos) // [maça , banana. cenora, batata ]

  // Sort() E um metodo do JavaScript que serve para ordenar os elementos de um array.
  // Como funciona? 
  // * Quando voce chama .sort() em array ele organiza os itens em ordem crescente ( por padrão, ordem alfabetica para strings e ordem crescente para numeros ´mas com algumas peculiaridades para numeros)

  let frutas = ["banana","Maça","laranja"]
frutas.sort();
console.log(frutas);
// saida; [ "Banana" ," Laranja", "Maça" ] 