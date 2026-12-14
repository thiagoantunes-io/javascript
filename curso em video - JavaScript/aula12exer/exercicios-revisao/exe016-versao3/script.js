// const botao = document.querySelector("#botao");
const campoNascimento = document.querySelector("#anoNascimento");
const foto = document.querySelector(".foto");
const mensagem = document.querySelector(".mensagem");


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

    //definicão de sexo e cálculo da idade:
    switch (sexo) {
        case "M":
            if (idade <13) {
                foto.src = "./imagens/homem-crianca.jpg";
            } else if (idade <18) {
                foto.src = "./imagens/homem-adolescente.jpg";
            } else if (idade <65) {
                foto.src = "./imagens/homem-adulto.jpg";
            } else {
                foto.src = "./imagens/homem-idoso.jpg";
            }
            break;
        case "F":
            if (idade <13) {
                foto.src = "./imagens/mulher-crianca.jpg";
            } else if (idade <18) {
                foto.src = "./imagens/mulher-adolescente.jpg";
            } else if (idade <65) {
                foto.src = "./imagens/mulher-adulto.jpg";
            } else {
                foto.src = "./imagens/mulher-idoso.jpg";
            }
            break;
        }
        foto.hidden = false;

    if (sexo == "M") {
        sexo = "homem";
    } else {
        sexo = "mulher";
    }

    mensagem.textContent = `Detectamos ${sexo} com ${idade} anos.`;
}

// botao.addEventListener("click", verificarIdade);