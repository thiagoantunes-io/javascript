function fatorial(num) {
    let fat = 1
    for (let i = num; i > 1; i--) {
        fat = fat*i;
    }
    return fat;
}

console.log(`5! = ${fatorial(5)}`)

