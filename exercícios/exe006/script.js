/*
6) Faça um programa que leia um número inteiro e mostre o seu antecessor e seu sucessor.
Ex:
Digite um número: 9
O antecessor de 9 é 8
O sucessor de 9 é 10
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

    } else if (!Number.isInteger(num)){
        p1.textContent = 'Inválido! Digite um valor inteiro';
        resultado.appendChild(p1);
        return;
    } else {
        let anterior = num - 1;
        let proximo = num + 1;

        p1.textContent = `O antecessor de ${num} é ${anterior}`;
        resultado.appendChild(p1);
        
        const p2 = document.createElement('p');
        p2.textContent += `O sucessor de ${num} é ${proximo}`;
        resultado.appendChild(p2);
    }
}