// 5! = 5 x 4 x 3 x 2 x 1;

function fatorial(valor) {
    let resultado = 1;

    for (let cont = valor; cont > 1; cont--) {
        resultado = resultado*cont;
    }

    return resultado;

}

console.log(fatorial(5));