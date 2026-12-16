const { executar } = require("./helper")

test("Deve imprimir 5 ao somar 2 e 3", () => {
  expect(executar("exercicio03.js", ["2", "3"])).toEqual(["5"])
})

test("Deve somar números decimais", () => {
  expect(executar("exercicio03.js", ["1.5", "2.25"])).toEqual(["3.75"])
})

test("Deve somar números negativos", () => {
  expect(executar("exercicio03.js", ["-4", "1"])).toEqual(["-3"])
})
