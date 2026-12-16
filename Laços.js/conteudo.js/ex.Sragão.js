// objetivo:
// 1. Começar uma contagem em 30
// 2. diminuindo 3  a cada repetção 
// 3. quando chegar a zero , dragão acorda 

//  PASSA 1 - CRIAR UMA VARIAVEL
//Variavel: uma caixinha que guarda informações,neste caso onemero 30

let contador = 30

//PASSO 2 - CRIAR O LAÇO WHILE
//A condição contador > 0 significa 
// "O contador é maior que zero "
// Equando a resposta for SIM, o código dentro da chave será repetido
while(contador >0){
    //PASSO 3 - MOSTRARA O VALOR ATUAL
        // comsole.log mostra uma mensagem no terminal.A virgula permite mostrar o valor que está armazenado momentaneamente na variável"contador".
        console.log("Acordade:", contador, "s")

//PASSO 4 - DIMINUIMOS O CONTADOR 
// Pagamos o valor atual do contador,subtraimos 3 e guardamos o resultado, novamente na mesma variavel.
contador = - 3 
//ou contador = contador - 3 
// Antes : 30 - 3 
//depois : contador passa a veler 27 
//  Na proximo repetição: 
// 27 - 3 = 24 e assim por diante 

    }
    // PASSO 5 - O DRAGÃO ACORDOU 
    //Quando o contador chegar  zero , a condição contador > 0 será FALSA, o while termina e o programa continua executando 
    console.log("o dragão acordou !!!")