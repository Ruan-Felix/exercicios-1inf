const { executar } = require("./helper")

describe("Exercício 18", () => {
  test("Deve aceitar uma data comum válida", () => {
    expect(executar("exercicio18.js", ["15/08/2023"])).toEqual(["Data válida!"])
  })

  test("Deve respeitar os meses de 30 e 31 dias", () => {
    expect(executar("exercicio18.js", ["31/01/2023"])).toEqual(["Data válida!"])
    expect(executar("exercicio18.js", ["30/04/2023"])).toEqual(["Data válida!"])
    expect(executar("exercicio18.js", ["31/04/2023"])).toEqual([
      "Data inválida!",
    ])
  })

  test("Deve aceitar 29/02 apenas em ano bissexto", () => {
    expect(executar("exercicio18.js", ["29/02/2024"])).toEqual(["Data válida!"])
    expect(executar("exercicio18.js", ["29/02/2023"])).toEqual([
      "Data inválida!",
    ])
    expect(executar("exercicio18.js", ["29/02/1900"])).toEqual([
      "Data inválida!",
    ])
    expect(executar("exercicio18.js", ["29/02/2000"])).toEqual(["Data válida!"])
  })

  test("Deve rejeitar dia ou mês fora do intervalo", () => {
    expect(executar("exercicio18.js", ["00/05/2023"])).toEqual([
      "Data inválida!",
    ])
    expect(executar("exercicio18.js", ["10/13/2023"])).toEqual([
      "Data inválida!",
    ])
    expect(executar("exercicio18.js", ["10/00/2023"])).toEqual([
      "Data inválida!",
    ])
  })

  test("Deve rejeitar texto fora do formato dd/mm/aaaa", () => {
    expect(executar("exercicio18.js", ["2023-08-15"])).toEqual([
      "Data inválida!",
    ])
    expect(executar("exercicio18.js", ["abc"])).toEqual(["Data inválida!"])
  })
})
