const nome = "O Senhor dos Anéis";
const ano = 1954;

const livro = {
    nome: 'O Senhor dos Anéis',
    ano: 1954,
    autor: 'J R R Tolkien'
};

const filme = {
    nome: 'O Senhor dos Anéis',
    ano: 2001,
    autor: 'J R R Tolkien',
    diretor: "Peter Jackson" 
};

console.log(livro);
console.log(2026 - livro.ano);
console.log(filme.diretor + " - " + filme.nome);


const texto = document.querySelector('p');


// const texto = {
//     innerHTML: "Esse texto."
// }

console.log(texto.innerHTML);


console.log("----------------")

console.log(filme.nome === nome);

console.log(typeof nome);

console.log(nome.length)

console.log(typeof ano)

console.log('----------------');

console.log (livro.ano, livro.autor.length, livro.nome.toLocaleUpperCase())


const decimal = 223.4;


console.log(decimal.toFixed() + 3)
console.log(decimal)

console.log(decimal.toString().length)