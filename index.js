const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function rankResult(victory, lose) {
    return victory - lose;
}

function rankClass(rankResult) {
    if (rankResult <= 10) {
        return `O Herói tem de saldo ${rankResult} vitórias e está no nível de Ferro`;
    } else if (rankResult <= 20) {
        return `O Herói tem de saldo ${rankResult} vitórias e está no nível de Bronze`;
    } else if (rankResult <= 50) {
        return `O Herói tem de saldo ${rankResult} vitórias e está no nível de Prata`;
    } else if (rankResult <= 80) {
        return `O Herói tem de saldo ${rankResult} vitórias e está no nível de Ouro`;
    } else if (rankResult <= 90) {
        return `O Herói tem de saldo ${rankResult} vitórias e está no nível de Diamante`;
    } else if (rankResult <= 100) {
        return `O Herói tem de saldo ${rankResult} vitórias e está no nível de Lendário`;
    } else {
        return `O Herói tem de saldo ${rankResult} vitórias e está no nível de Imortal`;
    }
}

function proximoRank(rankResult) {
    if (rankResult <= 10) {
        return `Bronze`;
    } else if (rankResult <= 20) {
        return `Prata`;
    } else if (rankResult <= 50) {
        return `Ouro`;
    } else if (rankResult <= 80) {
        return `Diamante`;
    } else if (rankResult <= 90) {
        return `Lendário`;
    } else {
        return `Imortal`;
   }

}

console.log("Sejá bem vindo ao sistema de classificação de rank da DIO!")
console.log("Por gentileza, nos informe os dados que seram solicitados na sequencia.")
rl.question("Vitórias: ", (victoryInput) => {
    rl.question("Derrotas: ", (loseInput) => {
        const victory = Number(victoryInput);
        const lose = Number(loseInput);

        const saldo = rankResult(victory, lose);
        const resultado = rankClass(saldo);
        const proximoLevel = proximoRank(saldo);

        console.log(resultado);
        console.log("Muito obrigado por fazer parte das nossa partidas e continue a evolução, RUMO AO " + proximoLevel.toUpperCase() + "!!!")
        rl.close();
    });
});
