function exibirNumero(valor) {
    console.log(typeof valor);
    return valor.toFixed(0);
}

try {
    console.log(exibirNumero("5"));
} catch (erro) {
    console.error(erro);
}

try {
    console.log(exibirNumero(5));
} catch (erro) {
    console.error(erro);
}
