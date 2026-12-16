const { executar } = require("./helper")

describe("Exercício 13", () => {
  test("Deve mostrar Domingo quando o número é 1", () => {
    expect(executar("exercicio13.js", ["1"])).toEqual(["Domingo"])
  })

  test("Deve mostrar o dia correspondente para os números intermediários", () => {
    expect(executar("exercicio13.js", ["2"])).toEqual(["Segunda"])
    expect(executar("exercicio13.js", ["3"])).toEqual(["Terça"])
    expect(executar("exercicio13.js", ["4"])).toEqual(["Quarta"])
    expect(executar("exercicio13.js", ["5"])).toEqual(["Quinta"])
    expect(executar("exercicio13.js", ["6"])).toEqual(["Sexta"])
  })

  test("Deve mostrar Sábado quando o número é 7", () => {
    expect(executar("exercicio13.js", ["7"])).toEqual(["Sábado"])
  })

  test("Deve informar valor inválido quando o número está fora do intervalo", () => {
    expect(executar("exercicio13.js", ["0"])).toEqual(["Valor inválido"])
    expect(executar("exercicio13.js", ["8"])).toEqual(["Valor inválido"])
  })

  test("Deve informar valor inválido quando o número não é inteiro", () => {
    expect(executar("exercicio13.js", ["2.5"])).toEqual(["Valor inválido"])
  })
})
