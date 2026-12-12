function atualizarHora() {
    let agora = new Date();
    let hora = agora.getHours().toString().padStart(2, "0");
    let minutos = agora.getMinutes().toString().padStart(2, "0");
    let segundos = agora.getSeconds().toString().padStart(2, "0");
    let horario = document.querySelector(".horario span");

    horario.textContent = `${hora}:${minutos}:${segundos}`;

    let imagem = document.querySelector(".caixa-imagem img");
    let mensagem = document.querySelector(".mensagem")

    mensagem.classList.remove("cinza", "azul-claro", "verde", "azul");

    if (hora >= 0 && hora < 6) {
        imagem.src = "imagens/madrugada.jpg";
        document.body.style.backgroundColor = "rgb(43, 42, 42)";
        mensagem.textContent = "Boa madrugada";
        mensagem.classList.add("cinza");

    } else if (hora < 12) {
        imagem.src = "imagens/manha.jpg";
        document.body.style.backgroundColor = "lightskyblue";
        mensagem.textContent = "Bom dia";
        mensagem.classList.add("azul-claro");

    } else if (hora <= 18) {
        imagem.src = "./imagens/tarde.jpg";
        document.body.style.backgroundColor = "lightgreen";
        mensagem .textContent = "Boa tarde";
        mensagem.classList.add("verde");

    } else {
        imagem.src = "./imagens/noite.jpg";
        document.body.style.backgroundColor = "darkblue";
        mensagem.textContent = "Boa noite";
        mensagem.classList.add("azul");
    }
}

atualizarHora();
setInterval(atualizarHora, 1000);