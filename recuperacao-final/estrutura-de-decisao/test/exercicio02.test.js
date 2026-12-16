const { executar } = require("./helper")

describe("Exercício 02", () => {
  test("Deve informar positivo quando o valor é maior que zero", () => {
    expect(executar("exercicio02.js", ["10"])).toEqual(["Positivo"])
  })

  test("Deve informar negativo quando o valor é menor que zero", () => {
    expect(executar("exercicio02.js", ["-3"])).toEqual(["Negativo"])
  })

  test("Deve informar zero quando o valor é zero", () => {
    expect(executar("exercicio02.js", ["0"])).toEqual(["Zero"])
  })

  test("Deve aceitar valores decimais", () => {
    expect(executar("exercicio02.js", ["-0.5"])).toEqual(["Negativo"])
  })
})
