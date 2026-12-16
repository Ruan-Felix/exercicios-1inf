const { executar } = require("./helper")

describe("Exercício 05", () => {
  test("Deve aprovar quando a média é maior que sete", () => {
    expect(executar("exercicio05.js", ["8", "9"])).toEqual(["Aprovado"])
  })

  test("Deve aprovar quando a média é exatamente sete", () => {
    expect(executar("exercicio05.js", ["6", "8"])).toEqual(["Aprovado"])
  })

  test("Deve reprovar quando a média é menor que sete", () => {
    expect(executar("exercicio05.js", ["5", "8"])).toEqual(["Reprovado"])
  })

  test("Deve aprovar com distinção quando a média é dez", () => {
    expect(executar("exercicio05.js", ["10", "10"])).toEqual([
      "Aprovado com Distinção",
    ])
  })

  test("Deve aprovar sem distinção quando a média é menor que dez", () => {
    expect(executar("exercicio05.js", ["10", "9"])).toEqual(["Aprovado"])
  })
})
