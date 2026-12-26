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

    res.innerHTML = '';

    if (isNumero(num.value) && !inLista(num.value, valores)) {
        valores.push(Number(num.value));
        let item = document.createElement("option");
        item.innerHTML = `Valor ${num.value} foi adicionado`;
        lista.appendChild(item);

        num.value = "";
        num.focus();

        // console.log(valores);

    } else {
        res.innerHTML = 'Valor inválido ou já encontrado na lista';
        return;
    }
}

function finalizar() {
    if (valores.length == 0) {
        res.textContent = 'Adicione pelo menos um valor antes de finalizar.';
        return;
    } else {

        let total = valores.length;
        let maior = valores[0];
        let menor = valores[0];
        let soma = 0;

        for (let i = 0; i < valores.length; i++) {
            if (valores[i] > maior) {
                maior = valores[i];
            }
            if (valores[i] < menor) {
                menor = valores[i];
            }
            soma += valores[i]; // soma = soma + valores[i];
        }

        let media = soma/total;
        
        res.innerHTML = '';
        res.innerHTML+= `<p>Ao todo, temos ${total} números cadastrados.</p>`;
        res.innerHTML+= `<p>O maior valor informado foi ${maior}.</p>`;
        res.innerHTML+= `<p>O menor valor informado foi ${menor}.</p>`;
        res.innerHTML+= `<p>Somando todos os valores, temos ${soma}.</p>`;
        res.innerHTML+= `<p>A média dos valores digitados é ${media.toFixed(2).replace('.',',')}.</p>`;
    }  
}