const { executar } = require("./helper")

describe("Exercício 28", () => {
  test("Deve gerar o cupom com desconto de 5% no cartão Tabajara", () => {
    expect(executar("exercicio28.js", ["F", "4", "s"])).toEqual([
      "===== CUPOM FISCAL =====",
      "Tipo de carne: File Duplo",
      "Quantidade: 4 Kg",
      "Preço total: R$ 19.60",
      "Pagamento: Cartão Tabajara",
      "Desconto: R$ 0.98",
      "Valor a pagar: R$ 18.62",
    ])
  })

  test("Deve gerar o cupom sem desconto quando não paga com o cartão", () => {
    expect(executar("exercicio28.js", ["A", "6", "n"])).toEqual([
      "===== CUPOM FISCAL =====",
      "Tipo de carne: Alcatra",
      "Quantidade: 6 Kg",
      "Preço total: R$ 40.80",
      "Pagamento: Outro",
      "Desconto: R$ 0.00",
      "Valor a pagar: R$ 40.80",
    ])
  })

  test("Deve usar o preço de até 5 Kg quando a quantidade é exatamente 5", () => {
    const saidas = executar("exercicio28.js", ["P", "5", "n"])

    expect(saidas).toContain("Tipo de carne: Picanha")
    expect(saidas).toContain("Preço total: R$ 34.50")
  })

  test("Deve usar o preço de acima de 5 Kg e aceitar letras minúsculas", () => {
    const saidas = executar("exercicio28.js", ["p", "10", "S"])

    expect(saidas).toContain("Preço total: R$ 78.00")
    expect(saidas).toContain("Desconto: R$ 3.90")
    expect(saidas).toContain("Valor a pagar: R$ 74.10")
  })

  test("Deve informar tipo inválido quando a carne não existe", () => {
    expect(executar("exercicio28.js", ["X"])).toEqual([
      "Tipo de carne inválido!",
    ])
  })
})
