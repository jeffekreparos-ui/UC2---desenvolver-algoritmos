// PROPRIEDADES DE STRING
// São caracteristicas ou metodo de uma String 

// 1. PROPRIEDADE LENGTH
//---------------------------------------------------
// OQUE E : A propriedade length informa quantos caracteres existem dentro de uma string
// Ela conta
//- letra , numero , espaço , simbulo 
//------------------------------------------------------------
// SINTAXE; REGRA DE APLICAÇÃO 

// VARIAVEL, LENGTH
// Exemplo;
let nomecompleto = 'jovem Eduardo'
console.log(nomecompleto.length)

//Resultado.13


//-----------------------------------------

// 2 . touperCase()- TRASFORMANDO EM MAIUSCULA 
// OQUE faz; transforma todas as letras deuma string em letras MAIUSCULAS.
// O que faz Trasforma todas as letras de uma string em letras de uma letras MAISCULAS.

// SINTAXE /
//nomeDaVariavel.toUpperCase()
// IPORTANTE toppercase()e um metodo/ por isso0 utilizamos por isso utilizamos parEntese.()

// EXEMPLO na vida real realistica 
// impoetante .um sistema que emite certificados o aluno imforma seu nome utilizando tres letras minusculas e tres maiusculo ,fica meio feio então o sistema precisa 





//==========================================================

//



// COMO UTILIZAR?
// 









 //lembre- se 

//toupperCase()->MAIUSCULA 
// TolowerCase()->minusculas;







//COMO UTILIZAR ?
//nomeDavariavel.trim()

// O trim() Não remove os espaços entre s palavras 

//EXEMPLO DA REAL REALISTICA:
// imagine um formulario de matricula no TDS .O adoravel alunoagita seu nomecompleto, mas sem parceber adicionais vários espaços antes e depois . o sistema precisa limpar esses espaços 
// 

//conte com espaços extras 
let numeMatricula = "Aluno Espaçado"
//mostrar texto original 
console.log(" Antes:",nomeMatricula)
//Removendo espaços das extremidades
console.log("Depois:",nomeMatricula.trim())

// tarefinha: contem o numero de caracteres de ambas 
console.log("sem trim:", nomeMatricula.length)
console.log("com trim:", nomeMatricula.trim().length)

//-------------------------------------------------------------
// 5 . includrs()-PROCURANDP UM TEXTO 
//--------------------------------------------------------------

// O QUE FAZ ?
// Verifica se uma string contem determinadas condições

// COMO UTILIZAR 








// NOME DO CURSO CADASTRADO 
LET nomeCurso = "tecnico em Desenvolvimento de Sistema "
// Procurando a palavta " Desenvolvimnto"
 let TemDesenvolvimento = nomeCurso.includes("Desenvolvimento")
 console.log(nomeCurso.includes("desenvolvimento"))
 console.log(nomeCurso.includes("enfermagem"))

 //____________________________________--------------------------------------
 // O replicoA () - SUBSTITUINDO TEXTOS 
 // ---------------------------------------------------------------------------
 // O QUE FAZ 
 // substitui todas as ocorrencias de um texto por outros texto 
 //  COMO UTILIZAR?
 // NnomeDavariavel.repleceA 11("antigo", "novo ")
 // o primeiro é o texto que queremos substituir o segundo o substituto.

 // EXEMPLO REAL REALISTICO 
 // Imagine que uma escola alterou o nome de uma disciplina. Antes era , AlgoritimoNormal. Agora sera "algoritimoMucholoco".
  // precisa alterar um comunicado.

  // comunicadooriginal






  let frase = "O ALUNO ESTUDA JAVA NO SENAC"
  // Substituição: Java por  javascript e Senac por senac sao leopoldo 
  let novafrase = frase.replaceA11("java", "javaScript").replaceA11
  ("Senac", "senac Sao leopoldo")

  console.log("FRASE 1 :",frase  )
  console.log("")