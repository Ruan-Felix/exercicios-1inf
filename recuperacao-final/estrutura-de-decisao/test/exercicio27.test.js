const { executar } = require("./helper")

describe("Exercício 27", () => {
  test("Deve usar o preço de até 5 Kg quando a quantidade é no máximo 5", () => {
    expect(executar("exercicio27.js", ["2", "1"])).toEqual([
      "Valor a pagar: R$ 6.80",
    ])
    expect(executar("exercicio27.js", ["5", "0"])).toEqual([
      "Valor a pagar: R$ 12.50",
    ])
  })

  test("Deve usar o preço de acima de 5 Kg quando a quantidade passa de 5", () => {
    expect(executar("exercicio27.js", ["6", "0"])).toEqual([
      "Valor a pagar: R$ 13.20",
    ])
    expect(executar("exercicio27.js", ["0", "6"])).toEqual([
      "Valor a pagar: R$ 9.00",
    ])
  })

  test("Não deve dar desconto quando o total é exatamente 8 Kg", () => {
    expect(executar("exercicio27.js", ["8", "0"])).toEqual([
      "Valor a pagar: R$ 17.60",
    ])
  })

  test("Deve dar 10% de desconto quando o total passa de 8 Kg", () => {
    expect(executar("exercicio27.js", ["5", "4"])).toEqual([
      "Valor a pagar: R$ 17.73",
    ])
    expect(executar("exercicio27.js", ["3", "6"])).toEqual([
      "Valor a pagar: R$ 14.85",
    ])
  })
})
