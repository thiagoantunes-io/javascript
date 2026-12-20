const produto = {
    nome: "Notebook",
    preco: 3500,
    estoque: 10
}
console.log(produto);

for (const info in produto) {
    console.log(`${info}: ${produto[info]}`);
}

console.log("------------------");

// for (const info of Object.entries(produto)) {
//     console.log(info);
// }