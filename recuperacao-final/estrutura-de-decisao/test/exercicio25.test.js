const { executar } = require("./helper")

describe("Exercício 25", () => {
  test("Deve classificar como inocente quando responde sim a 0 ou 1 pergunta", () => {
    expect(executar("exercicio25.js", ["n", "n", "n", "n", "n"])).toEqual([
      "Inocente",
    ])
    expect(executar("exercicio25.js", ["n", "s", "n", "n", "n"])).toEqual([
      "Inocente",
    ])
  })

  test("Deve classificar como suspeita quando responde sim a 2 perguntas", () => {
    expect(executar("exercicio25.js", ["s", "n", "n", "s", "n"])).toEqual([
      "Suspeita",
    ])
  })

  test("Deve classificar como cúmplice quando responde sim a 3 ou 4 perguntas", () => {
    expect(executar("exercicio25.js", ["s", "s", "s", "n", "n"])).toEqual([
      "Cúmplice",
    ])
    expect(executar("exercicio25.js", ["s", "s", "n", "s", "s"])).toEqual([
      "Cúmplice",
    ])
  })

  test("Deve classificar como assassino quando responde sim a todas", () => {
    expect(executar("exercicio25.js", ["s", "s", "s", "s", "s"])).toEqual([
      "Assassino",
    ])
  })

  test("Deve aceitar respostas em maiúsculas", () => {
    expect(executar("exercicio25.js", ["S", "S", "N", "N", "N"])).toEqual([
      "Suspeita",
    ])
  })
})
