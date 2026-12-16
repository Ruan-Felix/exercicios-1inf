const { executar } = require("./helper")

test("Deve calcular os três resultados para 4, 6 e 2", () => {
  expect(executar("exercicio11.js", ["4", "6", "2"])).toEqual([
    "O produto do dobro do primeiro com a metade do segundo: 24",
    "A soma do triplo do primeiro com o terceiro: 14",
    "O terceiro elevado ao cubo: 8",
  ])
})

test("Deve calcular os três resultados para 1, 10 e 1.5", () => {
  expect(executar("exercicio11.js", ["1", "10", "1.5"])).toEqual([
    "O produto do dobro do primeiro com a metade do segundo: 10",
    "A soma do triplo do primeiro com o terceiro: 4.5",
    "O terceiro elevado ao cubo: 3.375",
  ])
})
