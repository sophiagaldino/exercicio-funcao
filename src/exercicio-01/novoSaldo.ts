// IMPLEMENTE AQUI A SUA FUNÇÃO

export default calcularNovoSaldo;

function calcularNovoSaldo(saldoAtual:number, valor:number) {
    return saldoAtual + valor
}

console.log(calcularNovoSaldo(100, -10))