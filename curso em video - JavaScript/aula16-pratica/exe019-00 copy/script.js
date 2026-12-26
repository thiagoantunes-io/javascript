let num = document.querySelector('#fnum');
let lista = document.querySelector('#flista');
let res = document.querySelector('#res');

let valores = [];

function isNumero(n) {
    if (Number(n) >= 1 && Number(n) <= 100) {
        return true;
    } else {
        return false;
    }
}

function inLista(n,l) {
    if (l.indexOf(Number(n)) != -1) {
        return true;
    } else {
        return false;
    }
}

function adicionar() {
    if (isNumero(num.value) && !inLista(num.value, valores)) {
        valores.push(Number(num.value));
        let opcao = document.createElement("option");
        opcao.innerHTML = `Valor ${num.value} foi adicionado`;
        lista.appendChild(opcao);

        num.value = "";

        console.log(valores);

    } else {
        res.textContent = 'Valor inválido ou já encontrado na lista';
        return;
    }
}

function finalizar() {

    res.textContent = "";

    if (valores.length == 0) {
        res.textContent = 'Adicione pelo menos um valor.';
        return;
    }

    let maior = valores[0];
    let menor = valores[0];
    let soma = 0;

    for (let i in valores) {
        if (valores[i] > maior) {
            maior = valores[i];
        }
        if (valores[i] < menor) {
            menor = valores[i];
        }
        soma += valores[i]; // soma = soma + valores[i];
    }

    let media = soma/valores.length;

    res.innerHTML+= `Ao todo, temos ${valores.length} números cadastrados.<br>`;
    res.innerHTML+= `O maior valor informado foi ${maior}.<br>`
    res.innerHTML+= `O menor valor informado foi ${menor}.<br>`
    res.innerHTML+= `Somando todos os valores, temos ${soma}.<br>`
    res.innerHTML+= `A média dos valores digitados é ${media.toFixed(2)}.<br>`
}