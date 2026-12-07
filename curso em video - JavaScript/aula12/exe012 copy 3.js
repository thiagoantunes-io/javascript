const idade = 68;

if (idade < 16) {
    console.log(`Idade: ${idade} anos - Não vota`);
    
} else if (idade >= 16 && idade <= 18 || idade > 65 ) {
    console.log(`Idade: ${idade} anos - Voto opcional`);
} else {
    console.log(`Idade: ${idade} anos - Voto obrigatório`);
}