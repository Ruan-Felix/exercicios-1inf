const { executar } = require("./helper")

test("Deve mostrar a área 16 e o dobro 32 para o lado 4", () => {
  expect(executar("exercicio07.js", ["4"])).toEqual([
    "A área de um quadrado de lado 4 é: 16",
    "O dobro da área é: 32",
  ])
})

test("Deve mostrar a área 6.25 e o dobro 12.5 para o lado 2.5", () => {
  expect(executar("exercicio07.js", ["2.5"])).toEqual([
    "A área de um quadrado de lado 2.5 é: 6.25",
    "O dobro da área é: 12.5",
  ])
})
