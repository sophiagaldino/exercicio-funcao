// IMPLEMENTE AQUI A SUA FUNÇÃO

export default verificarValidade;

function verificarValidade(valorLido: number, valoresValidos: number[]): boolean {
    for (let i = 0; i < valoresValidos.length; i++) {
        if (valorLido === valoresValidos[i]) {
            return true;
        }
    }
    return false;
}


console.log(verificarValidade(1, [4, 2, 5]));
