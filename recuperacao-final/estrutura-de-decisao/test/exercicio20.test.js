const { executar } = require("./helper")

describe("Exercício 20", () => {
  test("Deve aprovar quando a média é maior que sete", () => {
    expect(executar("exercicio20.js", ["9", "8", "7"])).toEqual([
      "Aprovado - Média: 8.00",
    ])
  })

  test("Deve aprovar quando a média é exatamente sete", () => {
    expect(executar("exercicio20.js", ["7", "7", "7"])).toEqual([
      "Aprovado - Média: 7.00",
    ])
  })

  test("Deve reprovar quando a média é menor que sete", () => {
    expect(executar("exercicio20.js", ["5", "6", "7"])).toEqual([
      "Reprovado - Média: 6.00",
    ])
  })

  test("Deve aprovar com distinção quando a média é dez", () => {
    expect(executar("exercicio20.js", ["10", "10", "10"])).toEqual([
      "Aprovado com Distinção - Média: 10.00",
    ])
  })

  test("Deve mostrar a média com duas casas decimais", () => {
    expect(executar("exercicio20.js", ["7", "7", "8"])).toEqual([
      "Aprovado - Média: 7.33",
    ])
  })
})
