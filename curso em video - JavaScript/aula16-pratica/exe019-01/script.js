const campoNum = document.querySelector('#num');
const visor = document.querySelector('#visor');
const mensagem = document.querySelector('#mensagem');

let vetor = [];

function adicionar() {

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

    mensagem.innerHTML += `Ao todo, temos ${vetor.length} números cadastrados. <br>`;

    let maior = vetor[0];
    let menor = vetor[0];
    

    for (let cont = 0; cont < vetor.length; cont++) {
        if (vetor[cont] > maior) {
            maior = vetor[cont]
        }
    }
    mensagem.innerHTML += `O maior valor é ${maior}.<br>`; 

    for (let cont = 0; cont < vetor.length; cont++) {
        if (vetor[cont] < menor) {
            menor = vetor[cont];
        }
    }
    mensagem.innerHTML += `O menor valor informado foi ${menor}.<br>`;

    let soma = 0;
    for (let cont = 0; cont < vetor.length; cont++) {
        soma = soma + vetor[cont];
    }
    mensagem.innerHTML += `Somando todos os valores, temos ${soma}.<br>`;


    let media = soma/vetor.length;
    mensagem.innerHTML += `A média do valores digitados é ${media.toFixed(2)}.`;
}