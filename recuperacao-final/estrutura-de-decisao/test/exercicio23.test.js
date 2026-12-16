const { executar } = require("./helper")

describe("Exercício 23", () => {
  test("Deve informar inteiro quando o número não tem parte decimal", () => {
    expect(executar("exercicio23.js", ["10"])).toEqual(["O número 10 é inteiro."])
  })

  test("Deve informar decimal quando o número tem parte decimal", () => {
    expect(executar("exercicio23.js", ["3.14"])).toEqual([
      "O número 3.14 é decimal.",
    ])
  })

  test("Deve tratar números negativos", () => {
    expect(executar("exercicio23.js", ["-2"])).toEqual(["O número -2 é inteiro."])
    expect(executar("exercicio23.js", ["-2.5"])).toEqual([
      "O número -2.5 é decimal.",
    ])
  })

  test("Deve considerar 5.0 como inteiro", () => {
    expect(executar("exercicio23.js", ["5.0"])).toEqual(["O número 5 é inteiro."])
  })
})
