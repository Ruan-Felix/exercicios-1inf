const { executar } = require("./helper")

test("Deve calcular a área 12.56 para o raio 2", () => {
  expect(executar("exercicio06.js", ["2"])).toEqual(["A área do círculo com raio 2 é: 12.56"])
})

test("Deve calcular a área 78.50 para o raio 5", () => {
  expect(executar("exercicio06.js", ["5"])).toEqual(["A área do círculo com raio 5 é: 78.50"])
})
