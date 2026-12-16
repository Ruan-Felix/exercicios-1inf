const { executar } = require("./helper")

test("Deve converter 1 GB para 1024 MBs", () => {
  expect(executar("exercicio12.js", ["1"])).toEqual(["O arquivo tem 1024 MBs"])
})

test("Deve converter 2.5 GBs para 2560 MBs", () => {
  expect(executar("exercicio12.js", ["2.5"])).toEqual(["O arquivo tem 2560 MBs"])
})
