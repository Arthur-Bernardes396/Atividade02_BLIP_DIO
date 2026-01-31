
let victories = getRandomIntInclusive(5,300)
let defeats = getRandomIntInclusive(4,299)
let balanceResult = determineRanking() 


function getRandomIntInclusive(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
    function calculateVictoryBalance(victories, defeats){
        let balance = victories - defeats
        return balance
    }
    function determineRanking(balance){
        if (balance < 10){
            return "Ferro"
        }else if (balance >= 11 && balance <= 20){
            return "Bronze"
        
    }else if (balance >= 21 && balance <= 50){
        return "Prata"
}else if (balance >= 51 && balance <= 80){
    return "Ouro"

}else if (balance >= 81 && balance <= 90){
    return "Diamante"
}else if (balance >= 91 && balance <= 100){
    return "Lendário"
}else {
    return "Imortal"
}
    }


console.log(`O herói tem saldo de ${Math.abs(calculateVictoryBalance(victories, defeats))} e está no nível de ${determineRanking(calculateVictoryBalance(victories, defeats))}`)