const { executar } = require("./helper")

describe("Exercício 26", () => {
  test("Deve aplicar 3% de desconto no álcool até 20 litros", () => {
    expect(executar("exercicio26.js", ["10", "A"])).toEqual([
      "Valor a pagar: R$ 18.43",
    ])
    expect(executar("exercicio26.js", ["20", "A"])).toEqual([
      "Valor a pagar: R$ 36.86",
    ])
  })

  test("Deve aplicar 5% de desconto no álcool acima de 20 litros", () => {
    expect(executar("exercicio26.js", ["30", "A"])).toEqual([
      "Valor a pagar: R$ 54.15",
    ])
  })

  test("Deve aplicar 4% de desconto na gasolina até 20 litros", () => {
    expect(executar("exercicio26.js", ["10", "G"])).toEqual([
      "Valor a pagar: R$ 24.00",
    ])
  })

  test("Deve aplicar 6% de desconto na gasolina acima de 20 litros", () => {
    expect(executar("exercicio26.js", ["30", "G"])).toEqual([
      "Valor a pagar: R$ 70.50",
    ])
  })

  test("Deve aceitar o tipo em minúscula", () => {
    expect(executar("exercicio26.js", ["10", "g"])).toEqual([
      "Valor a pagar: R$ 24.00",
    ])
  })

  test("Deve informar tipo inválido quando o combustível não existe", () => {
    expect(executar("exercicio26.js", ["10", "X"])).toEqual([
      "Tipo de combustível inválido!",
    ])
  })
})
