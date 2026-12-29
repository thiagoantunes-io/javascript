const nav = document.querySelector('nav');
const produtos = document.querySelector('.produtos a');

console.log(nav);
console.log(produtos);

console.log(produtos.innerHTML);
console.log(produtos.href)

produtos.remove(); //remove o elemento


console.dir(nav); //o console.dir(elemento) me informa quais são as propriedadades e métodos que o elemento entre parenteses possui (não mosta todas, pois existe uma questão de herdar protótipo, mas mostra muitas propriedades e métodos que o elemento tem);



//para mudar estilo:
nav.style.backgroundColor = 'black';
nav.style.padding = '1rem';

// método para adicionar uma classe:

nav.classList.add("ativo");

console.log(nav.clientHeight);
console.log(nav.clientWidth);
