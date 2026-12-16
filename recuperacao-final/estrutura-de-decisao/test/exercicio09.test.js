const { executar } = require("./helper")

describe("Exercício 09", () => {
  test("Deve ordenar quando os números estão em ordem crescente", () => {
    expect(executar("exercicio09.js", ["1", "5", "9"])).toEqual([
      "Ordem decrescente: 9, 5, 1",
    ])
  })

  test("Deve manter a ordem quando já estão em ordem decrescente", () => {
    expect(executar("exercicio09.js", ["9", "5", "1"])).toEqual([
      "Ordem decrescente: 9, 5, 1",
    ])
  })

  test("Deve ordenar numericamente e não como texto", () => {
    expect(executar("exercicio09.js", ["10", "9", "100"])).toEqual([
      "Ordem decrescente: 100, 10, 9",
    ])
  })

  test("Deve ordenar quando há números repetidos", () => {
    expect(executar("exercicio09.js", ["3", "7", "3"])).toEqual([
      "Ordem decrescente: 7, 3, 3",
    ])
  })

  test("Deve ordenar números negativos", () => {
    expect(executar("exercicio09.js", ["-2", "4", "-8"])).toEqual([
      "Ordem decrescente: 4, -2, -8",
    ])
  })
})
