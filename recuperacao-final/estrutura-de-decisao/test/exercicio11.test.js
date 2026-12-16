const { executar } = require("./helper")

describe("Exercício 11", () => {
  test("Deve aplicar 20% quando o salário é menor que 280", () => {
    expect(executar("exercicio11.js", ["200"])).toEqual([
      "Salário antes do reajuste: R$ 200.00",
      "Percentual de aumento: 20%",
      "Valor do aumento: R$ 40.00",
      "Novo salário: R$ 240.00",
    ])
  })

  test("Deve aplicar 20% quando o salário é exatamente 280", () => {
    expect(executar("exercicio11.js", ["280"])).toEqual([
      "Salário antes do reajuste: R$ 280.00",
      "Percentual de aumento: 20%",
      "Valor do aumento: R$ 56.00",
      "Novo salário: R$ 336.00",
    ])
  })

  test("Deve aplicar 15% quando o salário está entre 280 e 700", () => {
    expect(executar("exercicio11.js", ["500"])).toEqual([
      "Salário antes do reajuste: R$ 500.00",
      "Percentual de aumento: 15%",
      "Valor do aumento: R$ 75.00",
      "Novo salário: R$ 575.00",
    ])
  })

  test("Deve aplicar 10% quando o salário está entre 700 e 1500", () => {
    expect(executar("exercicio11.js", ["1000"])).toEqual([
      "Salário antes do reajuste: R$ 1000.00",
      "Percentual de aumento: 10%",
      "Valor do aumento: R$ 100.00",
      "Novo salário: R$ 1100.00",
    ])
  })

  test("Deve aplicar 5% quando o salário é 1500 ou mais", () => {
    expect(executar("exercicio11.js", ["1500"])).toEqual([
      "Salário antes do reajuste: R$ 1500.00",
      "Percentual de aumento: 5%",
      "Valor do aumento: R$ 75.00",
      "Novo salário: R$ 1575.00",
    ])
  })
})
