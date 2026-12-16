const { executar } = require("./helper")

describe("Exercício 07", () => {
  test("Deve mostrar o maior e o menor quando os números são diferentes", () => {
    expect(executar("exercicio07.js", ["5", "9", "2"])).toEqual([
      "Maior: 9",
      "Menor: 2",
    ])
  })

  test("Deve encontrar o maior e o menor em qualquer posição", () => {
    expect(executar("exercicio07.js", ["1", "2", "3"])).toEqual([
      "Maior: 3",
      "Menor: 1",
    ])
    expect(executar("exercicio07.js", ["3", "2", "1"])).toEqual([
      "Maior: 3",
      "Menor: 1",
    ])
  })

  test("Deve funcionar quando todos os números são iguais", () => {
    expect(executar("exercicio07.js", ["4", "4", "4"])).toEqual([
      "Maior: 4",
      "Menor: 4",
    ])
  })

  test("Deve comparar numericamente com valores de tamanhos diferentes", () => {
    expect(executar("exercicio07.js", ["100", "20", "3"])).toEqual([
      "Maior: 100",
      "Menor: 3",
    ])
  })

  test("Deve funcionar com números negativos", () => {
    expect(executar("exercicio07.js", ["-1", "-10", "0"])).toEqual([
      "Maior: 0",
      "Menor: -10",
    ])
  })
})
