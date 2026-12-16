const { executar } = require("./helper")

describe("Exercício 03", () => {
  test("Deve informar Feminino quando a letra é F", () => {
    expect(executar("exercicio03.js", ["F"])).toEqual(["Feminino"])
  })

  test("Deve informar Masculino quando a letra é M", () => {
    expect(executar("exercicio03.js", ["M"])).toEqual(["Masculino"])
  })

  test("Deve aceitar letras minúsculas", () => {
    expect(executar("exercicio03.js", ["f"])).toEqual(["Feminino"])
    expect(executar("exercicio03.js", ["m"])).toEqual(["Masculino"])
  })

  test("Deve informar Sexo Inválido quando a letra não é F nem M", () => {
    expect(executar("exercicio03.js", ["X"])).toEqual(["Sexo Inválido"])
  })
})
