const { executar } = require("./helper")

describe("Exercício 16", () => {
  test("Deve informar que não é do segundo grau quando a é zero, sem pedir b e c", () => {
    expect(executar("exercicio16.js", ["0"])).toEqual([
      "A equação não é do segundo grau.",
    ])
  })

  test("Deve informar que não há raízes reais quando delta é negativo", () => {
    expect(executar("exercicio16.js", ["1", "2", "5"])).toEqual([
      "A equação não possui raízes reais.",
    ])
  })

  test("Deve informar uma raiz real quando delta é zero", () => {
    expect(executar("exercicio16.js", ["1", "-2", "1"])).toEqual([
      "A equação possui uma raiz real: 1",
    ])
  })

  test("Deve informar duas raízes reais quando delta é positivo", () => {
    expect(executar("exercicio16.js", ["1", "-3", "2"])).toEqual([
      "A equação possui duas raízes reais: 2 e 1",
    ])
    expect(executar("exercicio16.js", ["1", "0", "-4"])).toEqual([
      "A equação possui duas raízes reais: 2 e -2",
    ])
  })

  test("Deve considerar o sinal de a ao calcular as raízes", () => {
    expect(executar("exercicio16.js", ["-1", "0", "4"])).toEqual([
      "A equação possui duas raízes reais: -2 e 2",
    ])
  })
})
