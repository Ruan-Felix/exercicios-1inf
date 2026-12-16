const { executar } = require("./helper")

describe("Exercício 21", () => {
  test("Deve sacar 256 com duas notas de 100, uma de 50, uma de 5 e uma de 1", () => {
    expect(executar("exercicio21.js", ["256"])).toEqual([
      "2 notas de R$ 100",
      "1 nota de R$ 50",
      "1 nota de R$ 5",
      "1 nota de R$ 1",
    ])
  })

  test("Deve sacar 399 usando todas as notas", () => {
    expect(executar("exercicio21.js", ["399"])).toEqual([
      "3 notas de R$ 100",
      "1 nota de R$ 50",
      "4 notas de R$ 10",
      "1 nota de R$ 5",
      "4 notas de R$ 1",
    ])
  })

  test("Deve aceitar os valores mínimo e máximo", () => {
    expect(executar("exercicio21.js", ["10"])).toEqual(["1 nota de R$ 10"])
    expect(executar("exercicio21.js", ["600"])).toEqual(["6 notas de R$ 100"])
  })

  test("Deve informar valor inválido quando está abaixo do mínimo ou acima do máximo", () => {
    expect(executar("exercicio21.js", ["9"])).toEqual(["Valor inválido!"])
    expect(executar("exercicio21.js", ["601"])).toEqual(["Valor inválido!"])
  })

  test("Deve informar valor inválido quando o valor não é inteiro", () => {
    expect(executar("exercicio21.js", ["25.5"])).toEqual(["Valor inválido!"])
  })
})
