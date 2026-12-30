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

console.log(texto.innerHTML);

console.log("----------------")

console.log(filme.nome === nome);

console.log(typeof nome);

console.log(nome.length)

console.log(typeof ano)

