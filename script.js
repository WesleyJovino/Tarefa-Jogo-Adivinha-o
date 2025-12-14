let numberToFind = 0;
let tentativas = 0;
const maxTentativas = 10;

function nAleatorio() {
    numberToFind = Math.floor(Math.random() * 100) + 1;
    console.log(numberToFind);
}

function chutar() {
    let chute = Number(document.getElementById('chutar').value);
    let resultado = document.getElementById('resultado');

    if (Number.isNaN(chute)) {
        resultado.textContent = "Insira um número válido";
        return;
    }

    if (chute < 1 || chute > 100) {
        resultado.textContent = "Digite um número entre 1 e 100";
        return;
    }

    tentativas++;

    if (tentativas >= maxTentativas) {
        resultado.textContent = "Você atingiu o limite de " + maxTentativas + " tentativas. O número era " + numberToFind + ".";
        tentativas = 0;
        nAleatorio();
        return;
    }

    if (chute > numberToFind) {
        resultado.textContent = "O número deve ser menor. Tentativa " + tentativas + "/" + maxTentativas;
    } else if (chute < numberToFind) {
        resultado.textContent = "O número deve ser maior. Tentativa " + tentativas + "/" + maxTentativas;
    } else {
        resultado.textContent ="Parabéns! Você acertou com " + tentativas + " tentativas";

        tentativas = 0;
        nAleatorio();
    }
}

nAleatorio();