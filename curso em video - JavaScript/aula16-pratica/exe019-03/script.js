const campoNum = document.querySelector('#num');
const visor = document.querySelector('#visor');
const mensagem = document.querySelector('#mensagem');

let vetor = [];
let finalizado = false; //flag (variável de controle)


function adicionar() {

    if (finalizado) {
        mensagem.textContent = 'O programa foi finalizado! Não é possível adicionar novos valores.'
        return;
    }

    let valor = Number(campoNum.value);

    mensagem.textContent = '';

    if (campoNum.value == "") {
        mensagem.textContent = 'Campo vazio! Preencha com o valor';
        return;
    } else if (valor < 1 || valor > 100){
        mensagem.textContent = 'Valor inválido! Tente novamente';
        campoNum.value = "";
        return;
    } else {
        for (let cont = 0; cont < vetor.length; cont++) {
            if (valor == vetor[cont]) {
                mensagem.textContent = 'Esse valor já existe! Digite outro.';
                return
            }
        }

        vetor.push(valor);

        let opcao = document.createElement('option');
        opcao.innerHTML = `Valor ${valor} foi adicionado`;
        visor.appendChild(opcao);

        console.log(vetor);
        campoNum.value = "";
    }
}

function finalizar() {

    //validação que verifica se existem números cadastrados
    if (vetor.length == 0) {
        mensagem.textContent = 'Adicione valores antes de finalizar!'
        return;
    }

    if (finalizado) {
        mensagem.textContent = 'O programa já foi finalizado';
        return;
    }

    mensagem.innerHTML += `Ao todo, temos ${vetor.length} números cadastrados. <br>`;

    let maior = vetor[0];
    let menor = vetor[0];
    let soma = 0;

    for (let cont = 0; cont < vetor.length; cont++) {
        if (vetor[cont] > maior) {
            maior = vetor[cont]
        }
        if (vetor[cont] < menor) {
            menor = vetor[cont];
        }
        soma = soma + vetor[cont];
    }

    let media = soma/vetor.length;
    mensagem.innerHTML += `O maior valor é ${maior}.<br>`; 
    mensagem.innerHTML += `O menor valor informado foi ${menor}.<br>`;
    mensagem.innerHTML += `Somando todos os valores, temos ${soma}.<br>`;
    mensagem.innerHTML += `A média do valores digitados é ${media.toFixed(2)}.`;

    finalizado = true;
}