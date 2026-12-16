const { executar } = require("./helper")

describe("Exercício 04", () => {
  test("Deve informar vogal quando a letra é uma vogal minúscula", () => {
    expect(executar("exercicio04.js", ["a"])).toEqual(["Vogal"])
  })

  test("Deve informar vogal quando a letra é uma vogal maiúscula", () => {
    expect(executar("exercicio04.js", ["E"])).toEqual(["Vogal"])
  })

  test("Deve informar consoante quando a letra não é vogal", () => {
    expect(executar("exercicio04.js", ["b"])).toEqual(["Consoante"])
    expect(executar("exercicio04.js", ["Z"])).toEqual(["Consoante"])
  })

  test("Deve informar letra inválida quando não é uma única letra", () => {
    expect(executar("exercicio04.js", ["7"])).toEqual(["Letra inválida"])
    expect(executar("exercicio04.js", ["ab"])).toEqual(["Letra inválida"])
  })
})
