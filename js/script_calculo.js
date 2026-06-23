const descontoIPVA = (objVeiculo) => {

    let resposta = ''

    if ((objVeiculo.tipos === 1)) {
        resposta = objVeiculo.renda * 0.20
    } else if ((objVeiculo.tipos === 2)) {
        resposta = objVeiculo.renda * 0.15

    } else if ((objVeiculo.tipos === 3)) {
        resposta = objVeiculo.renda * 0.10

    } else if ((objVeiculo.tipos === 4)) {
        resposta = objVeiculo.renda * 0.08

    } else if ((objVeiculo.tipos === 5)) {
        resposta = objVeiculo.renda * 0.02

    }

    if (objVeiculo.anos >= 20) {
        resposta = 'isento de IPVA'
    }

    return resposta

}

export { descontoIPVA }