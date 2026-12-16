const { executar } = require("./helper")

describe("Exercício 06", () => {
  test("Deve mostrar o primeiro quando ele é o maior", () => {
    expect(executar("exercicio06.js", ["9", "2", "5"])).toEqual(["9 é o maior!"])
  })

  test("Deve mostrar o segundo quando ele é o maior", () => {
    expect(executar("exercicio06.js", ["1", "12", "5"])).toEqual([
      "12 é o maior!",
    ])
  })

  test("Deve mostrar o terceiro quando ele é o maior", () => {
    expect(executar("exercicio06.js", ["1", "2", "30"])).toEqual([
      "30 é o maior!",
    ])
  })

  test("Deve funcionar quando há números iguais", () => {
    expect(executar("exercicio06.js", ["4", "4", "4"])).toEqual(["4 é o maior!"])
  })

  test("Deve funcionar com números negativos", () => {
    expect(executar("exercicio06.js", ["-5", "-2", "-9"])).toEqual([
      "-2 é o maior!",
    ])
  })
})
