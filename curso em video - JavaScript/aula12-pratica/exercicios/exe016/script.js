function verificar() {
    let data = new Date();
    let ano = data.getFullYear();

    let fAno = document.querySelector("#txtano"); //fAno - é valor que veio do formulário txtano
    let res = document.querySelector("#res");

    if (fAno.value.length == 0 || Number(fAno.value) > ano) {
        alert("Verifique os dados e tente novamente!");
    } else {
        let fsex = document.getElementsByName('radsex');
        let idade = ano - Number(fAno.value);

        let imagem = document.createElement('img'); // cria o elemento 
        imagem.setAttribute('id', 'foto'); //define os atributos do elemento criado
        let genero = "";
        if (fsex[0].checked) {
            genero = 'homem';
            if (idade >= 0 && idade <=10) {
                //criança
                imagem.setAttribute('src','./imagens/homem-crianca.jpg')
            } else if (idade < 21) {
                //jovem
                imagem.setAttribute('src','./imagens/homem-adolescente.jpg')
            } else if (idade < 50) {
                //adulto
                imagem.setAttribute('src','./imagens/homem-adulto.jpg')
            } else {
                //idoso
                imagem.setAttribute('src','./imagens/homem-idoso.jpg')
            }
        } else {
            genero = 'mulher';
            if (idade >= 0 && idade <=10) {
                //criança
                imagem.setAttribute('src','./imagens/mulher-crianca.jpg')
            } else if (idade < 21) {
                //jovem
                imagem.setAttribute('src','./imagens/mulher-adolescente.jpg')
            } else if (idade < 50) {
                //adulto
                imagem.setAttribute('src','./imagens/mulher-adulto.jpg')
            } else {
                //idoso
                imagem.setAttribute('src','./imagens/mulher-idoso.jpg')
            }
        }

        res.style.textAlign = "center";
        res.textContent = `Detectamos ${genero} com ${idade} anos.`;
        res.appendChild(imagem); //insere o elemento criado ao HTML (insere dentro de outro elemento que já existe no DOM que no caso é o res)
    }
}