const { executar } = require("./helper")

describe("Exercício 19", () => {
  test("Deve listar centenas, dezenas e unidades com vírgula e 'e'", () => {
    expect(executar("exercicio19.js", ["326"])).toEqual([
      "326 = 3 centenas, 2 dezenas e 6 unidades",
    ])
    expect(executar("exercicio19.js", ["111"])).toEqual([
      "111 = 1 centena, 1 dezena e 1 unidade",
    ])
  })

  test("Deve omitir os grupos zerados", () => {
    expect(executar("exercicio19.js", ["300"])).toEqual(["300 = 3 centenas"])
    expect(executar("exercicio19.js", ["320"])).toEqual([
      "320 = 3 centenas e 2 dezenas",
    ])
    expect(executar("exercicio19.js", ["305"])).toEqual([
      "305 = 3 centenas e 5 unidades",
    ])
    expect(executar("exercicio19.js", ["101"])).toEqual([
      "101 = 1 centena e 1 unidade",
    ])
  })

  test("Deve usar singular quando a quantidade é um", () => {
    expect(executar("exercicio19.js", ["100"])).toEqual(["100 = 1 centena"])
    expect(executar("exercicio19.js", ["10"])).toEqual(["10 = 1 dezena"])
    expect(executar("exercicio19.js", ["1"])).toEqual(["1 = 1 unidade"])
    expect(executar("exercicio19.js", ["12"])).toEqual([
      "12 = 1 dezena e 2 unidades",
    ])
  })

  test("Deve tratar números com duas ou uma casa", () => {
    expect(executar("exercicio19.js", ["25"])).toEqual([
      "25 = 2 dezenas e 5 unidades",
    ])
    expect(executar("exercicio19.js", ["7"])).toEqual(["7 = 7 unidades"])
  })

  test("Deve imprimir 0 unidades quando o número é zero", () => {
    expect(executar("exercicio19.js", ["0"])).toEqual(["0 = 0 unidades"])
  })

  test("Deve informar número inválido quando é maior ou igual a 1000", () => {
    expect(executar("exercicio19.js", ["1000"])).toEqual(["Número inválido!"])
  })
})
