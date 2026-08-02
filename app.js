let listaNumeroGerados = [];
let numeroMaximo = 100
let numeroSecreto = geradorDeNumeroAleatorio();
let tentativas = 1;
let somDeAcerto = new Audio("sons/tada.mp3")

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2});
}

function mensagemInicial(){
    exibirTextoNaTela("h1", "Jogo do número secreto");
    exibirTextoNaTela("p", `escolha um numero entre 1 e ${numeroMaximo}`);
}

mensagemInicial()

function verificarChute() {
    let numero_chutado = document.querySelector('input').value;
    if (numero_chutado == numeroSecreto){
        let pluralOuNao = tentativas > 1 ? "tentativas" : "tentativa";
        exibirTextoNaTela("h1", "Parabens!, voce acertou!");
        exibirTextoNaTela("p", `Isso aí! Você descobriu o numero secreto com ${tentativas} ${pluralOuNao}`);
        document.getElementById('reiniciar').removeAttribute('disabled')
        somDeAcerto.play();
    } else{
     if(numeroSecreto < numero_chutado & numero_chutado != numeroSecreto){
         exibirTextoNaTela("p", `O Numero é menor que ${numero_chutado}`);
        } else{
     exibirTextoNaTela("p", `O Numero é maior que ${numero_chutado}`);
     }
     tentativas++
     limparCaixaDeTexto()
    }
}

function ReiniciarJogo(){
    numeroSecreto = geradorDeNumeroAleatorio ();
    limparCaixaDeTexto();
    tentativas = 1;
    mensagemInicial()
}

function geradorDeNumeroAleatorio () {
   let numeroGerado = parseInt(Math.random() * numeroMaximo + 1);
   let quantidadeDeElementosNaLista = listaNumeroGerados.length;
   if(quantidadeDeElementosNaLista == numeroMaximo){
    listaNumeroGerados = [];
   }
   if (listaNumeroGerados.includes(numeroGerado)){
    return geradorDeNumeroAleatorio();
   }else{
    listaNumeroGerados.push(numeroGerado)
    console.log(listaNumeroGerados)
    return numeroGerado
   }
}

function limparCaixaDeTexto() {
    chute = document.querySelector('input');
    chute.value = '';
    document.getElementById('reiniciar').setAttribute('disabled', true)
}

function AlterarDificuldadeDoJogo() {
    let alteracaoNumero = Number(prompt("Insira o numero maximo que o jogo podera ir:"));
    if (alteracaoNumero == null){
        let alteracaoNumero = Number(prompt("Insira o numero maximo que o jogo podera ir:"));
    };
    if (alteracaoNumero < 2){
        let alteracaoNumero = Number(prompt("Insira o numero maximo que o jogo podera ir(acima de dois):"));
    }
    numeroMaximo = alteracaoNumero;
    console.log(numeroMaximo && alteracaoNumero);
    mensagemInicial();
    limparCaixaDeTexto();
    geradorDeNumeroAleatorio();
    numeroSecreto = geradorDeNumeroAleatorio();
    listaNumeroGerados = [];
    tenativas = 1
}

