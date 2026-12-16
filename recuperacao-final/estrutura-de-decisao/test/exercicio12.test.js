const { executar } = require("./helper")

describe("Exercício 12", () => {
  test("Deve calcular a folha com IR de 5% para o exemplo do enunciado", () => {
    expect(executar("exercicio12.js", ["5", "220"])).toEqual([
      "Salário Bruto: (5 * 220)        : R$ 1100.00",
      "(-) IR (5%)                     : R$   55.00",
      "(-) Sindicato (3%)              : R$   33.00",
      "FGTS (11%)                      : R$  121.00",
      "Total de descontos              : R$   88.00",
      "Salário Liquido                 : R$ 1012.00",
    ])
  })

  test("Deve isentar o IR quando o salário bruto é até 900", () => {
    expect(executar("exercicio12.js", ["10", "90"])).toEqual([
      "Salário Bruto: (10 * 90)        : R$  900.00",
      "(-) IR (0%)                     : R$    0.00",
      "(-) Sindicato (3%)              : R$   27.00",
      "FGTS (11%)                      : R$   99.00",
      "Total de descontos              : R$   27.00",
      "Salário Liquido                 : R$  873.00",
    ])
  })

  test("Deve aplicar IR de 10% quando o salário bruto é até 2500", () => {
    const saidas = executar("exercicio12.js", ["10", "200"])

    expect(saidas).toContain("(-) IR (10%)                    : R$  200.00")
    expect(saidas).toContain("Salário Liquido                 : R$ 1740.00")
  })

  test("Deve aplicar IR de 20% quando o salário bruto passa de 2500", () => {
    const saidas = executar("exercicio12.js", ["20", "200"])

    expect(saidas).toContain("Salário Bruto: (20 * 200)       : R$ 4000.00")
    expect(saidas).toContain("(-) IR (20%)                    : R$  800.00")
    expect(saidas).toContain("Total de descontos              : R$  920.00")
    expect(saidas).toContain("Salário Liquido                 : R$ 3080.00")
  })
})
