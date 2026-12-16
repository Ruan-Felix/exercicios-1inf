const { executar } = require("./helper")

describe("Exercício 24", () => {
  test("Deve somar e descrever o resultado par, positivo e inteiro", () => {
    expect(executar("exercicio24.js", ["5", "3", "+"])).toEqual([
      "Resultado: 8",
      "O resultado 8 é par, positivo e inteiro.",
    ])
  })

  test("Deve subtrair e descrever o resultado ímpar, negativo e inteiro", () => {
    expect(executar("exercicio24.js", ["2", "5", "-"])).toEqual([
      "Resultado: -3",
      "O resultado -3 é ímpar, negativo e inteiro.",
    ])
  })

  test("Deve multiplicar e descrever o resultado", () => {
    expect(executar("exercicio24.js", ["2.5", "2", "*"])).toEqual([
      "Resultado: 5",
      "O resultado 5 é ímpar, positivo e inteiro.",
    ])
  })

  test("Deve dividir e descrever resultados decimais sem par ou ímpar", () => {
    expect(executar("exercicio24.js", ["7", "2", "/"])).toEqual([
      "Resultado: 3.5",
      "O resultado 3.5 é positivo e decimal.",
    ])
    expect(executar("exercicio24.js", ["-3", "2", "/"])).toEqual([
      "Resultado: -1.5",
      "O resultado -1.5 é negativo e decimal.",
    ])
  })

  test("Deve descrever o resultado zero", () => {
    expect(executar("exercicio24.js", ["5", "5", "-"])).toEqual([
      "Resultado: 0",
      "O resultado 0 é par, zero e inteiro.",
    ])
  })

  test("Deve informar erro na divisão por zero e na operação inválida", () => {
    expect(executar("exercicio24.js", ["5", "0", "/"])).toEqual([
      "Divisão por zero!",
    ])
    expect(executar("exercicio24.js", ["5", "2", "%"])).toEqual([
      "Operação inválida!",
    ])
  })
})
