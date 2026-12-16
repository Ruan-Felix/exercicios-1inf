const { executar } = require("./helper")

test("Deve converter 1 GB para 1024MBs e 1048576KBs", () => {
  expect(executar("exercicio13.js", ["1"])).toEqual(["O arquivo tem 1024MBs ou 1048576KBs."])
})

test("Deve converter 0.5 GB para 512MBs e 524288KBs", () => {
  expect(executar("exercicio13.js", ["0.5"])).toEqual(["O arquivo tem 512MBs ou 524288KBs."])
})
