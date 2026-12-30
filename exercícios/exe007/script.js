/*
7) Crie um algoritmo que leia um número real e mostre na tela o seu dobro e a sua terça parte.
Ex:
Digite um número: 3.5
O dobro de 3.5 é 7.0
A terça parte de 3.5 é 1.16666
*/

const campoNum = document.querySelector("#num");
const resultado = document.querySelector(".resultado");


function confirmar() {

    resultado. textContent = "";
    let num = Number(campoNum.value);
    
    const p1 = document.createElement('p');

    if (campoNum.value === "") {
        p1.textContent = 'Campo vazio! Digite um valor';
        resultado.appendChild(p1);
        return;

    } else {
        let dobro = num * 2;
        let tercaParte = num / 3;

        p1.textContent = `O dobro de ${num} é ${dobro}`;
        resultado.appendChild(p1);
        
        const p2 = document.createElement('p');
        p2.textContent += `A terça parte de ${num} é ${tercaParte.toFixed(4)}`;
        resultado.appendChild(p2);
    }
}