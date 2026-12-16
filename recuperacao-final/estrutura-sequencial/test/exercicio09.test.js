const { executar } = require("./helper")

test("Deve converter 212 °F para 100.00 °C", () => {
  expect(executar("exercicio09.js", ["212"])).toEqual(["212 °F em Celsius é: 100.00 °C"])
})

test("Deve converter 32 °F para 0.00 °C", () => {
  expect(executar("exercicio09.js", ["32"])).toEqual(["32 °F em Celsius é: 0.00 °C"])
})

test("Deve converter -40 °F para -40.00 °C", () => {
  expect(executar("exercicio09.js", ["-40"])).toEqual(["-40 °F em Celsius é: -40.00 °C"])
})
