const { executar } = require("./helper")

describe("Exercício 15", () => {
  test("Deve identificar triângulo equilátero quando os três lados são iguais", () => {
    expect(executar("exercicio15.js", ["3", "3", "3"])).toEqual([
      "Triângulo equilátero",
    ])
  })

  test("Deve identificar triângulo isósceles quando dois lados são iguais", () => {
    expect(executar("exercicio15.js", ["5", "5", "8"])).toEqual([
      "Triângulo isósceles",
    ])
    expect(executar("exercicio15.js", ["5", "8", "5"])).toEqual([
      "Triângulo isósceles",
    ])
    expect(executar("exercicio15.js", ["8", "5", "5"])).toEqual([
      "Triângulo isósceles",
    ])
  })

  test("Deve identificar triângulo escaleno quando os lados são diferentes", () => {
    expect(executar("exercicio15.js", ["3", "4", "5"])).toEqual([
      "Triângulo escaleno",
    ])
  })

  test("Deve informar que não é triângulo quando um lado é maior que a soma dos outros", () => {
    expect(executar("exercicio15.js", ["1", "2", "10"])).toEqual([
      "Os valores não formam um triângulo.",
    ])
  })

  test("Deve informar que não é triângulo quando um lado é igual à soma dos outros", () => {
    expect(executar("exercicio15.js", ["1", "2", "3"])).toEqual([
      "Os valores não formam um triângulo.",
    ])
  })

  test("Deve informar que não é triângulo quando algum lado não é positivo", () => {
    expect(executar("exercicio15.js", ["0", "0", "0"])).toEqual([
      "Os valores não formam um triângulo.",
    ])
  })
})
