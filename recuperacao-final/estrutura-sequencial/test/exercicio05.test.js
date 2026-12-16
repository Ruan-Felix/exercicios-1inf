const { executar } = require("./helper")

test("Deve converter 2 metros para 200 centímetros", () => {
  expect(executar("exercicio05.js", ["2"])).toEqual(["2 metros são 200 em centímetros."])
})

test("Deve converter 1.5 metro para 150 centímetros", () => {
  expect(executar("exercicio05.js", ["1.5"])).toEqual(["1.5 metros são 150 em centímetros."])
})
