const { executar } = require("./helper")

describe("Exercício 10", () => {
  test("Deve desejar bom dia quando o turno é matutino", () => {
    expect(executar("exercicio10.js", ["M"])).toEqual(["Bom Dia!"])
  })

  test("Deve desejar boa tarde quando o turno é vespertino", () => {
    expect(executar("exercicio10.js", ["V"])).toEqual(["Boa Tarde!"])
  })

  test("Deve desejar boa noite quando o turno é noturno", () => {
    expect(executar("exercicio10.js", ["N"])).toEqual(["Boa Noite!"])
  })

  test("Deve aceitar letras minúsculas", () => {
    expect(executar("exercicio10.js", ["m"])).toEqual(["Bom Dia!"])
    expect(executar("exercicio10.js", ["v"])).toEqual(["Boa Tarde!"])
    expect(executar("exercicio10.js", ["n"])).toEqual(["Boa Noite!"])
  })

  test("Deve informar valor inválido quando o turno não existe", () => {
    expect(executar("exercicio10.js", ["X"])).toEqual(["Valor Inválido!"])
  })
})
