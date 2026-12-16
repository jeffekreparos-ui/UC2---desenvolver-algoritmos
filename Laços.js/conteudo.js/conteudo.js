// O QUE SÃO LAÇOS DE REPETIÇÃO ?

/** 
 *  Imagine que voçê tem uma prof,
 * meio surda .E precise repetir bom dia 5 vezes para ela entemder .
 * 
 * sem utilizar laçõs :
 * console.log("bom dia,sora")
 * 
 * 
 * 
 * 
 * E se precisassemos repetir 100 vezes para a coitada ouvir?
 * 
 * Para isso,utilizamos os LAÇOS DE REPETIÇÕES 
 * /
 * //==================================================
 * // 2. CONTADORES E INCREMENTOS 
 * //==================================================
 * 
 * // Antes de nos aprendermos laços, precisamos compreender como funciona os INCREMENTOS OU CONTADORES.
 * 
 * // Um contador é uma varievel utilizada para contar quantas vezes determinada ação aconteceu .
 **/
  let contador = 1 

  console.log(contador) // resposta vai ser 1 
  contador ++

  // agora incrementamos com o ++ de novo 
  console.log(contador)//resposta vai ser 3  
  // o simbulo ++ é aumenta  o valor em 1 
  // contados++ é equivalente a :
  // contador = contador + 1
  // agora se queremos aumentar o contador em 4 unidades
  contador+=4
  console.log(contador)
  //tambem podemos diminuir 
  contador--
  console.log(contador)


  //===========================================
  // 3 WHILE - ENQUANTO 
  //===============================================
  // WHILE SIGNIFICA "ENQUANTO" O CODIGO SERA REPETIDO ENQUANTO A CONDIÇÃO FOR VERDADEIRA 


  // ESTRUTURA 
  //while ( condiçao)[
  // codigo que será repetido 
  // ]

// COMO FUNCIONA ?
// 1. VEREFICA A CONDIÇÃO 
// 2. se for verdadeira, executa o código 
// 3 . retorna para verificar novamente,
// 4. Quando for falsa , encerra a  a repetição 

// EXEMPLO 1 ATE 5 
let numero =1
// Enquanto numero foe menor ou igual a 5...
while(numero<=5){
    //Mostra o numero atual
    console.log("numero:",numero)
    //Aumenta o numero em uma unidade
    numero++
}













//* 0 FOR POSSUI TRES PARTES ;

// 1 INICIO; crie o contadoe 
//2 CONDIÇÃO : DETERMINA ATE QUANTO REPETIR 
 // 3 . INCREMENTOS : Atualiza o contador 
  // * ****** ATENÇÃO *********
  //* pRECISAMOS utilizar o : para seprar essas partes 
  //*
  //*
  */

  // EXEMPLO : CONTAAGEM DE 1 ATE 5 
  for (let i = 1; i <= 5; i ++){
    console.log("contagem", i)
  }  

  //ENTENDENDO;
  //LET I = 1 -> COMEÇA EM 1 
  // I <= 5 -> REPETE ENQUANTO I FOR ATE 5 
  // I++ -> aumenta1 apos cada repetição 