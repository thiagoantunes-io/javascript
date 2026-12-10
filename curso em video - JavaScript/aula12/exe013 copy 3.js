const agora = new Date();
const hora = agora.getHours();
const minutos = agora.getMinutes().toString().padStart(2, "0");



console.log(`Agora são exatamente ${hora}h${minutos}`);

if (hora >= 0 && hora <6) {
    console.log("Boa madrugada!");
} else if (hora < 12){
    console.log("Bom dia!");
} else if (hora < 19) {
    console.log("Boa tarde")
} else {
    console.log("Boa noite")
}