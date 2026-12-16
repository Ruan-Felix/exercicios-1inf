const { executar } = require("./helper")

test("Deve comprar 1 lata para 54 m² (exatamente 18 litros)", () => {
  expect(executar("exercicio16.js", ["54"])).toEqual(["Latas de tinta: 1", "Preço total: R$ 80.00"])
})

test("Deve arredondar para cima e comprar 2 latas para 100 m²", () => {
  expect(executar("exercicio16.js", ["100"])).toEqual(["Latas de tinta: 2", "Preço total: R$ 160.00"])
})

test("Deve comprar 1 lata para 10 m²", () => {
  expect(executar("exercicio16.js", ["10"])).toEqual(["Latas de tinta: 1", "Preço total: R$ 80.00"])
})
