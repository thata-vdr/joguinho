let listaDeNumerosSorteados = [];
let numeroLimite = 10; // Definindo o limite do número secreto
let numeroAleatorio = gerarNumeroAleatorio();
let tentativas = 1; 
window.onload = function() {
    mensagemInicial();
};

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.3});
    }


function mensagemInicial() {

    exibirTextoNaTela('h1','Jogo do numero secreto');
    exibirTextoNaTela('p','Digite um numero de 1 a 10!');
}
mensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroAleatorio) {
        exibirTextoNaTela('h1', 'Você acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou em ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroAleatorio > chute) {
            exibirTextoNaTela('h1', 'Você errou!');
            exibirTextoNaTela('p', 'O número secreto é maior!');
        } else {
            exibirTextoNaTela('h1', 'Você errou!');
            exibirTextoNaTela('p', 'O número secreto é menor!');
        }
        tentativas++;
        limparCampo();
    }
    console.log(chute == numeroAleatorio);

}

function gerarNumeroAleatorio() {
     let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
     let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

     if (quantidadeDeElementosNaLista >= numeroLimite) {
         listaDeNumerosSorteados = [];
         console.log('Lista de números sorteados foi reiniciada.');
     }
     if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
         return gerarNumeroAleatorio();
     } else {
         listaDeNumerosSorteados.push(numeroEscolhido);
         console.log(listaDeNumerosSorteados);
         return numeroEscolhido;
     }  
}

function limparCampo() {
    let campoInput = document.querySelector('input');
    campoInput.value = '';
}


function reiniciarJogo() {
    numeroAleatorio = gerarNumeroAleatorio();
    tentativas = 1;
    mensagemInicial(); // CORRIGIDO
    document.getElementById('reiniciar').setAttribute('disabled', true);
    limparCampo();
}
