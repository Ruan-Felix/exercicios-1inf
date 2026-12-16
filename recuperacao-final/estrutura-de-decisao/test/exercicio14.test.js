const { executar } = require("./helper")

describe("Exercício 14", () => {
  test("Deve dar conceito A e aprovar quando a média é 9 ou mais", () => {
    expect(executar("exercicio14.js", ["10", "9"])).toEqual([
      "Nota 1: 10.00",
      "Nota 2: 9.00",
      "Média: 9.50",
      "Conceito: A",
      "APROVADO",
    ])
    expect(executar("exercicio14.js", ["9", "9"])).toContain("Conceito: A")
  })

  test("Deve dar conceito B e aprovar quando a média está entre 7.5 e 9", () => {
    const saidas = executar("exercicio14.js", ["7", "8"])

    expect(saidas).toContain("Média: 7.50")
    expect(saidas).toContain("Conceito: B")
    expect(saidas).toContain("APROVADO")
  })

  test("Deve dar conceito C e aprovar quando a média está entre 6 e 7.5", () => {
    const saidas = executar("exercicio14.js", ["6", "7"])

    expect(saidas).toContain("Conceito: C")
    expect(saidas).toContain("APROVADO")
  })

  test("Deve dar conceito D e reprovar quando a média está entre 4 e 6", () => {
    const saidas = executar("exercicio14.js", ["4", "7"])

    expect(saidas).toContain("Média: 5.50")
    expect(saidas).toContain("Conceito: D")
    expect(saidas).toContain("REPROVADO")
  })

  test("Deve dar conceito E e reprovar quando a média é menor que 4", () => {
    expect(executar("exercicio14.js", ["2", "3.5"])).toEqual([
      "Nota 1: 2.00",
      "Nota 2: 3.50",
      "Média: 2.75",
      "Conceito: E",
      "REPROVADO",
    ])
  })

  test("Deve dar conceito D quando a média é exatamente 4", () => {
    expect(executar("exercicio14.js", ["4", "4"])).toContain("Conceito: D")
  })
})
