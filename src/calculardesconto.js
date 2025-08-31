function calcularValorFinaldaCompra(valorCompra, desconto) {
  const valorFinal = valorCompra - (valorCompra * (desconto / 100));
  return valorFinal;
}

module.exports = {
    calcularValorFinaldaCompra
}