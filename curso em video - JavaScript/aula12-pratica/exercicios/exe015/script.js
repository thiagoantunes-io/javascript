function carregar(){
    var mensagem = document.getElementById("mensagem")
    var imagem = document.getElementById("imagem")
    var data = new Date()
    var hora = data.getHours()
    mensagem.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12){

        mensagem.innerHTML += `<p> Bom dia! </p>`
        imagem.src = "imagens/fotomanha.png"
        document.body.style.background = "#e2cd9f"

    } else if(hora >= 12 && hora < 18){

        mensagem.innerHTML += `<p> Boa tarde! <p/>`
        imagem.src = "imagens/fototarde.png"
        document.body.style.background = '#b9846f'

    } else{

        mensagem.innerHTML += `<p> Boa noite! <p/>`
        imagem.src = "imagens/fotonoite.png"
        document.body.style.background = "#515154"
    }
}




