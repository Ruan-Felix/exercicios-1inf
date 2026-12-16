const { executar } = require("./helper")

test("Deve calcular o salário 1100.00 para 5 por hora e 220 horas", () => {
  expect(executar("exercicio08.js", ["5", "220"])).toEqual(["O salário deste mês será: 1100.00"])
})

test("Deve calcular o salário com valores decimais", () => {
  expect(executar("exercicio08.js", ["12.5", "160"])).toEqual(["O salário deste mês será: 2000.00"])
})
