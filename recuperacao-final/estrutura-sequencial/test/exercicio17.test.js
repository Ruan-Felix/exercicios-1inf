const { executar } = require("./helper")

test("Deve calcular as 3 situações para 108 m² (19,8 litros com folga)", () => {
  expect(executar("exercicio17.js", ["108"])).toEqual([
    "Somente latas de 18 litros: 2 - R$ 160.00",
    "Somente galões de 3,6 litros: 6 - R$ 150.00",
    "Misturando: 1 latas e 1 galões - R$ 105.00",
  ])
})

test("Deve calcular as 3 situações para 6 m² (1,1 litro com folga)", () => {
  expect(executar("exercicio17.js", ["6"])).toEqual([
    "Somente latas de 18 litros: 1 - R$ 80.00",
    "Somente galões de 3,6 litros: 1 - R$ 25.00",
    "Misturando: 0 latas e 1 galões - R$ 25.00",
  ])
})

test("Deve trocar 5 galões por 1 lata na mistura para 96 m² (17,6 litros com folga)", () => {
  expect(executar("exercicio17.js", ["96"])).toEqual([
    "Somente latas de 18 litros: 1 - R$ 80.00",
    "Somente galões de 3,6 litros: 5 - R$ 125.00",
    "Misturando: 1 latas e 0 galões - R$ 80.00",
  ])
})

test("Deve calcular as 3 situações para 300 m² (55 litros com folga)", () => {
  expect(executar("exercicio17.js", ["300"])).toEqual([
    "Somente latas de 18 litros: 4 - R$ 320.00",
    "Somente galões de 3,6 litros: 16 - R$ 400.00",
    "Misturando: 3 latas e 1 galões - R$ 265.00",
  ])
})
