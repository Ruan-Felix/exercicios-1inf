const { executar } = require("./helper")

test("Deve mostrar média 7.5 para as notas 7, 8, 6 e 9", () => {
  expect(executar("exercicio04.js", ["7", "8", "6", "9"])).toEqual(["Média 7.5"])
})

test("Deve mostrar média 10 para quatro notas 10", () => {
  expect(executar("exercicio04.js", ["10", "10", "10", "10"])).toEqual(["Média 10"])
})

test("Deve mostrar média 0 para quatro notas 0", () => {
  expect(executar("exercicio04.js", ["0", "0", "0", "0"])).toEqual(["Média 0"])
})
