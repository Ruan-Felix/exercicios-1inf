const { executar } = require("./helper")

test("Deve cobrar multa de 40.00 para 60 kg de peixes", () => {
  expect(executar("exercicio14.js", ["60"])).toEqual(["Excesso: 10 kg", "Multa: R$ 40.00"])
})

test("Não deve cobrar multa para exatamente 50 kg", () => {
  expect(executar("exercicio14.js", ["50"])).toEqual(["Excesso: 0 kg", "Multa: R$ 0.00"])
})

test("Não deve cobrar multa para 30 kg", () => {
  expect(executar("exercicio14.js", ["30"])).toEqual(["Excesso: 0 kg", "Multa: R$ 0.00"])
})
