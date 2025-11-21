let vitorias = 228
let derrotas = 170
let saldo = calcularSaldo(vitorias, derrotas)
let elo = calcularElo(saldo)

console.log(`O Herói tem de saldo de ${saldo} está no nível de ${elo}`)

function calcularSaldo(vitoria, derrota){
    let saldoCalculado = vitoria - derrota 
    return saldoCalculado
}


function calcularElo(saldo){

    if (saldo < 10){
        return "Ferro"
    } else if (10 < saldo && saldo<= 20){
        return "Bronze"
    } else if (20 < saldo && saldo <= 50){
        return "Prata"
    } else if (50 < saldo && saldo <= 80){
        return "Ouro"
    } else if (80 < saldo && saldo <= 90){
        return "Diamante"
    } else if (90 < saldo && saldo <= 100){
        return "Lendário"
    } else{
        return "Imortal"
    }
}

















