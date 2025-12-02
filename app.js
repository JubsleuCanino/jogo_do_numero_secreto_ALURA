let listaNumeros = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroSecreto();
let tentativas = 1;
let narracaoAtivada = null;

function perguntarNarracao() {
    if (narracaoAtivada === null) {
        let resposta = prompt('Você gostaria de ativar a narração da página? (sim/não)');
        narracaoAtivada = resposta.toLowerCase() === 'sim';
    }
}


function exibirTexto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    
    if (narracaoAtivada) {
    let utterance = new SpeechSynthesisUtterance(texto);
      utterance.lang = "pt-BR"; // Português do Brasil
      utterance.rate = 1.3;
      speechSynthesis.speak(utterance);
    
}
}

function exibirMensagemInicial() {
  exibirTexto('h1', 'Jogo do número secreto');
  exibirTexto('p', 'Digite um número entre 0 e 10:');
}

perguntarNarracao();
exibirMensagemInicial();

function verificarChute() {
  let chute = document.querySelector('input').value;
  // console.log(chute == numeroSecreto);
  if (chute == numeroSecreto) {
    exibirTexto('h1', 'Você acertou!');
    let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativas = `Você descobriu o número secreto em ${tentativas} ${palavraTentativas}.`;
    exibirTexto('p', mensagemTentativas);
    document.getElementById('reiniciar').removeAttribute('disabled');
  }
  else {
    // exibirTexto('h1', 'Você errou! Tente novamente!');
    // exibirTexto('p', 'O número secreto era ' + numeroSecreto);
    if (chute > numeroSecreto) {
      exibirTexto('p', 'O número secreto é menor');
    } else {
      exibirTexto('p', 'O número secreto é maior');
    }
    tentativas++;
    limparCampo();
    }
  }
      
function gerarNumeroSecreto() {
  let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
  let quantidadeElementos = listaNumeros.length;

  if (quantidadeElementos == numeroLimite) {
    listaNumeros = [];
  }

    if (listaNumeros.includes(numeroEscolhido)) {
      return gerarNumeroSecreto()
    } else {
    listaNumeros.push(numeroEscolhido);
    console.log(listaNumeros);  
    return numeroEscolhido;
    }
}

function limparCampo() {
  chute = document.querySelector('input');
      chute.value = '';
}

function reiniciarJogo() {
  numeroSecreto = gerarNumeroSecreto();
  limparCampo();
  tentativas = 1;
  exibirMensagemInicial();
  document.getElementById('reiniciar').setAttribute('disabled', true);
}
