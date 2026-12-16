const { executar } = require("./helper")

describe("Exercício 17", () => {
  test("Deve informar bissexto quando o ano é divisível por 4 e não por 100", () => {
    expect(executar("exercicio17.js", ["2024"])).toEqual([
      "O ano 2024 é bissexto.",
    ])
  })

  test("Deve informar que não é bissexto quando o ano não é divisível por 4", () => {
    expect(executar("exercicio17.js", ["2023"])).toEqual([
      "O ano 2023 não é bissexto.",
    ])
  })

  test("Deve informar que não é bissexto quando o ano é divisível por 100 e não por 400", () => {
    expect(executar("exercicio17.js", ["1900"])).toEqual([
      "O ano 1900 não é bissexto.",
    ])
  })

  test("Deve informar bissexto quando o ano é divisível por 400", () => {
    expect(executar("exercicio17.js", ["2000"])).toEqual([
      "O ano 2000 é bissexto.",
    ])
  })
})
