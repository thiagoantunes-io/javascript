const botao = document.querySelector("#botao");
const campoNascimento = document.querySelector("#anoNascimento");
const mensagem = document.querySelector(".mensagem");
const imagem = document.querySelector(".caixa-imagem");
const foto = document.querySelector(".foto");


function verificarIdade() {
    const agora = new Date();
    const anoAtual = agora.getFullYear();

    let anoNascimento = Number(campoNascimento.value);

    //validação do ano de nascimento:
    if (campoNascimento.value == "" || anoNascimento <= 0 || anoNascimento > anoAtual) {
        mensagem. textContent = "Ano de nascimento inválido! Tente novamente";
        return; //o return encerra a execução da função nesse ponto caso esse if seja verdadeiro, evitando que o programa siga sendo executado;
    }
    
    //validaçao do sexo:
    const sexoSelecionado = document.querySelector('input[name="sexo"]:checked');

    if (sexoSelecionado == null) {
        mensagem.textContent = "Selecione uma opção de sexo!";
        return; //o return encerra a execução da função nesse ponto caso esse if seja verdadeiro, evitando que o programa siga sendo executado;
    }

    let sexo = sexoSelecionado.value;
    let idade = anoAtual - anoNascimento;
    let faixaEtaria;


    //definicão de faixa etária:
    if (idade <13) {
        faixaEtaria = "crianca";
    } else if (idade <18) {
        faixaEtaria = "adolescente";
    } else if (idade <65) {
        faixaEtaria = "adulto";
    } else {
        faixaEtaria = "idoso";
    }

    //definicão de sexo:
    if (sexo == "M") {
        sexo = "homem";
    } else {
        sexo = "mulher";
    }

    //definicão da imagem que aparecerá:
    imagem.hidden = false;
    foto.src = `./imagens/${sexo}-${faixaEtaria}.jpg`;
    

    //definicão do texto que aparecerá:
    mensagem.textContent = `Detectamos ${sexo} com ${idade} anos.`;
}

botao.addEventListener("click", verificarIdade);