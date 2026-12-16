const { executar } = require("./helper")

describe("Exercício 08", () => {
  test("Deve indicar o produto 1 quando ele é o mais barato", () => {
    expect(executar("exercicio08.js", ["5", "8", "9.5"])).toEqual([
      "Compre o produto 1, que custa R$ 5.00",
    ])
  })

  test("Deve indicar o produto 2 quando ele é o mais barato", () => {
    expect(executar("exercicio08.js", ["10", "7.5", "9"])).toEqual([
      "Compre o produto 2, que custa R$ 7.50",
    ])
  })

  test("Deve indicar o produto 3 quando ele é o mais barato", () => {
    expect(executar("exercicio08.js", ["10", "8", "2.99"])).toEqual([
      "Compre o produto 3, que custa R$ 2.99",
    ])
  })

  test("Deve indicar o primeiro produto quando os preços são iguais", () => {
    expect(executar("exercicio08.js", ["4", "4", "4"])).toEqual([
      "Compre o produto 1, que custa R$ 4.00",
    ])
  })
})
