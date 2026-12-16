const { executar } = require("./helper")

test("Deve calcular os descontos para 10 por hora e 100 horas", () => {
  expect(executar("exercicio15.js", ["10", "100"])).toEqual([
    "+ Salário Bruto : R$ 1000.00",
    "- IR (11%) : R$ 110.00",
    "- INSS (8%) : R$ 80.00",
    "- Sindicato (5%) : R$ 50.00",
    "= Salário Líquido : R$ 760.00",
  ])
})

test("Deve calcular os descontos para 5 por hora e 220 horas", () => {
  expect(executar("exercicio15.js", ["5", "220"])).toEqual([
    "+ Salário Bruto : R$ 1100.00",
    "- IR (11%) : R$ 121.00",
    "- INSS (8%) : R$ 88.00",
    "- Sindicato (5%) : R$ 55.00",
    "= Salário Líquido : R$ 836.00",
  ])
})
