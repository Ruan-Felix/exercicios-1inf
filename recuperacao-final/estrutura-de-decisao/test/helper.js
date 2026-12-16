// Executa um exercício simulando as respostas digitadas e devolve as linhas impressas com console.log
function executar(arquivo, respostas = []) {
  jest.resetModules()

  jest.doMock("prompt-sync", () => () => () => {
    if (respostas.length === 0) {
      throw new Error("O programa fez mais perguntas do que o esperado")
    }

    return respostas.shift()
  })

  const saidas = []
  const log = jest
    .spyOn(console, "log")
    .mockImplementation((...args) => saidas.push(args.join(" ")))

  try {
    require(`../${arquivo}`)
  } finally {
    log.mockRestore()
  }

  return saidas
}

module.exports = { executar }
