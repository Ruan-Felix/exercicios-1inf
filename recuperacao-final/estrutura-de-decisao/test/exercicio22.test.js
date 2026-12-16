const { executar } = require("./helper")

describe("Exercício 22", () => {
  test("Deve informar par quando o resto da divisão por 2 é zero", () => {
    expect(executar("exercicio22.js", ["8"])).toEqual(["O número 8 é par."])
  })

  test("Deve informar ímpar quando o resto da divisão por 2 é um", () => {
    expect(executar("exercicio22.js", ["7"])).toEqual(["O número 7 é ímpar."])
  })

  test("Deve tratar zero como par", () => {
    expect(executar("exercicio22.js", ["0"])).toEqual(["O número 0 é par."])
  })

  test("Deve tratar números negativos", () => {
    expect(executar("exercicio22.js", ["-3"])).toEqual(["O número -3 é ímpar."])
    expect(executar("exercicio22.js", ["-4"])).toEqual(["O número -4 é par."])
  })

  test("Deve informar número inválido quando não é inteiro", () => {
    expect(executar("exercicio22.js", ["2.5"])).toEqual(["Número inválido!"])
  })
})
