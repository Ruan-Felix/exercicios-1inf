const { executar } = require("./helper")

test("Deve mostrar a mensagem Alo mundo", () => {
  expect(executar("exercicio01.js")).toEqual(["Alo mundo"])
})
