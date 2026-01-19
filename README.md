Instruções para entrega
 # 2️⃣ Calculadora de partidas Rankeadas
**O Que deve ser utilizado**

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões
- Funções

## Objetivo:

Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador,
depois disso retorne o resultado para uma variável, o saldo de Rankeadas deve ser feito através do calculo (vitórias - derrotas)

Se vitórias for menor do que 10 = Ferro
Se vitórias for entre 11 e 20 = Bronze
Se vitórias for entre 21 e 50 = Prata
Se vitórias for entre 51 e 80 = Ouro
Se vitórias for entre 81 e 90 = Diamante
Se vitórias for entre 91 e 100= Lendário
Se vitórias for maior ou igual a 101 = Imortal

## Saída

Ao final deve se exibir uma mensagem:
"O Herói tem de saldo de **{saldoVitorias}** está no nível de **{nivel}**"
 

  
1ª Tentativa: 
    Eu fiz a lógica toda ok, porém estava errado a sintaxe.

2ª Tentativa:
    Eu tentei realinhar e organizar, porém estou quase certo agora mas errei KKK. (Esqueci de copiar a primeira tentativar rs)

        function rankResult(victory, lose) {
        victory - lose
        return rankResult
    }

    function rankClass(rankResult) {
        if (rankResult <= 10) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Ferro`)
        }
        else if (rankResult <= 20) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Bronze`)
        }
        else if (rankResult <= 50) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Prata`)
        }
        else if (rankResult <= 80) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Ouro`)
        }
        else if (rankResult <= 90) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Diamante`)
        }
        else if (rankResult <= 100) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Lendário`)
        }
        else {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Imortal`)
        }
    }

    const victory = Number(gets());
    const lose = Number(gets());

3ª Tentativa:
    Acredito que agora está ok, mas vou mudar segundo meu amigo, para que ele rode aqui.
        function rankResult(victory, lose) {
        return victory - lose;
    }

    function rankClass(rankResult) {
        if (rankResult <= 10) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Ferro`)
        }
        else if (rankResult <= 20) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Bronze`)
        }
        else if (rankResult <= 50) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Prata`)
        }
        else if (rankResult <= 80) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Ouro`)
        }
        else if (rankResult <= 90) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Diamante`)
        }
        else if (rankResult <= 100) {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Lendário`)
        }
        else {
            console.log(`O Herói tem de saldo de ${rankResult} vitórias e está no nível de Imortal`)
        }
    }

    const victory = Number(gets());
    const lose = Number(gets());

    const saldo = rankResult(victory, lose);
    const resultado = rankClass(saldo);

    console.log(resultado);

4ª Tentativa:
    Agora vou tentar fazer ele se tornar fucional, para ter o programa mesmo. Hahahha

