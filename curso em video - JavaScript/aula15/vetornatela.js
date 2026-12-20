let valores = [8, 1, 7, 4, 2, 9];
console.log(valores); 
console.log(`${valores}`);

for (let posicao = 0; posicao < valores.length; posicao++) {
    console.log(valores[posicao]);
}

console.log("-----------------");

for (let posicao in valores) {
    console.log(`Elemento na posição ${posicao} tem valor ${valores[posicao]}`);
}