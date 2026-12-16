const { executar } = require("./helper")

describe("Exercício 01", () => {
  test("Deve imprimir o primeiro número quando ele é o maior", () => {
    expect(executar("exercicio01.js", ["8", "3"])).toEqual(["8 é o maior!"])
  })

  test("Deve imprimir o segundo número quando ele é o maior", () => {
    expect(executar("exercicio01.js", ["2", "7"])).toEqual(["7 é o maior!"])
  })

  test("Deve comparar numericamente e não como texto", () => {
    expect(executar("exercicio01.js", ["9", "10"])).toEqual(["10 é o maior!"])
  })

  test("Deve avisar quando os números são iguais", () => {
    expect(executar("exercicio01.js", ["5", "5"])).toEqual([
      "Os números são iguais!",
    ])
  })

  test("Deve funcionar com números negativos", () => {
    expect(executar("exercicio01.js", ["-4", "-9"])).toEqual(["-4 é o maior!"])
  })
})
