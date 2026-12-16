const { executar } = require("./helper")

test("Deve mostrar o número 7 informado", () => {
  expect(executar("exercicio02.js", ["7"])).toEqual(["O número informado foi 7"])
})

test("Deve mostrar o número 42 informado", () => {
  expect(executar("exercicio02.js", ["42"])).toEqual(["O número informado foi 42"])
})
