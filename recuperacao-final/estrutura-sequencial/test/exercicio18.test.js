const { executar } = require("./helper")

test("Deve levar 1.00 minuto para baixar 600 MB a 80 Mbps", () => {
  expect(executar("exercicio18.js", ["600", "80"])).toEqual(["Tempo aproximado de download: 1.00 minutos"])
})

test("Deve levar 0.67 minuto para baixar 100 MB a 20 Mbps", () => {
  expect(executar("exercicio18.js", ["100", "20"])).toEqual(["Tempo aproximado de download: 0.67 minutos"])
})
