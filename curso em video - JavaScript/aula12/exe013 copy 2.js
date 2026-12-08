
let agora = new Date();
let hora = agora.getHours();
let minutos = agora.getMinutes().toString().padStart(2,"0");
console.log(`Agora são exatamente ${hora}:${minutos}`);

if (hora >=6 && hora < 12) {
    console.log("Bom dia!");
} else if (hora >= 12 && hora <18) {
    console.log("Boa tarde");
} else if (hora >= 18){
    console.log("Boa noite");
} else {
    console.log("Boa madrugada");
}