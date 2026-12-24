function parImpar(n) {
    let res;
    if (n % 2 == 0) {
        res = "PAR";
    } else {
        res = "ÍMPAR";
    }
    return res;
}

let resultado = parImpar(11);

console.log(resultado);

console.log('----------');

console.log(parImpar(8));