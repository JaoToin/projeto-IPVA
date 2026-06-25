const descontoIPVA = (objVeiculo) => {

    let resposta = ''

    if ((objVeiculo.tipos === 1)) {
        resposta = "DESCONTO DO IPVA:" (objVeiculo.renda * 0.20)
    } else if ((objVeiculo.tipos === 2)) {
        resposta = "DESCONTO DO IPVA:"(objVeiculo.renda * 0.15)

    } else if ((objVeiculo.tipos === 3)) {
        resposta = "DESCONTO DO IPVA:" (objVeiculo.renda * 0.10)

    } else if ((objVeiculo.tipos === 4)) {
        resposta = "DESCONTO DO IPVA:" (objVeiculo.renda * 0.08)

    } else if ((objVeiculo.tipos === 5)) {
        resposta = "DESCONTO DO IPVA:" (objVeiculo.renda * 0.02)

    }

    if (objVeiculo.anos >= 20) {
        resposta = 'ISENTO DO IPVA'
    }

    return resposta

}

export { descontoIPVA }