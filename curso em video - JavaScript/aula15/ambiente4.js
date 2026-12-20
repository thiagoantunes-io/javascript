let num = [5, 8, 2, 9, 3];

num.push(1);
num.sort();
console.log(`o vetor tem ${num.length} posições`);

console.log(num)

let posicao = num.indexOf(8);
if (posicao == -1){
    console.log('O valor não foi encontrado')
} else {
    console.log(`O valor está na posição ${posicao}`);
}