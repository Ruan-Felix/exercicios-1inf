const { executar } = require("./helper")

test("Deve converter 100 °C para 212.00 °F", () => {
  expect(executar("exercicio10.js", ["100"])).toEqual(["100 °C em Fahrenheit é: 212.00 °F"])
})

test("Deve converter 0 °C para 32.00 °F", () => {
  expect(executar("exercicio10.js", ["0"])).toEqual(["0 °C em Fahrenheit é: 32.00 °F"])
})

test("Deve converter -40 °C para -40.00 °F", () => {
  expect(executar("exercicio10.js", ["-40"])).toEqual(["-40 °C em Fahrenheit é: -40.00 °F"])
})
