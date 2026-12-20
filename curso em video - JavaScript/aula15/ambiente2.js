let num = [5, 8, 4, 7, 6]
// num.sort();
// num.push(1)
console.log(num)
console.log(`O vetor tem ${num.length} posições`);
console.log(`O primeiro valor do vetor é ${num[0]}`);

console.log("---------------------");

for (let i = 0; i < num.length; i++) {
    console.log(`A posição ${i} tem o valor ${num[i]}`);
}

console.log("---------------------");

for (let i in num) {
    console.log(num[i]);
}

console.log("---------------------");

for (let i of num) {
    console.log(i);
}