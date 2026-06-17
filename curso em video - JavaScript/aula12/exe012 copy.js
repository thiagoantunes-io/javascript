var idade = 67

if (idade < 16){
    console.log("Menor de idade. Não vota!")
} else if (idade >= 16 && idade <18){
    console.log("Voto opcional!")
} else if (idade <65) {
    console.log("Maior de idade. Voto obrigatório!")
} else{
    console.log("Idade acima de 65 anos. Voto Opcional!")
}   