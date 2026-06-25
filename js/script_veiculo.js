import { descontoIPVA } from "./script_calculo.js"



// 1.CRIAR UM ARRAY DE OBJETO veiculo 

const veiculos = []

// 2.PEGANDO ELEMENTOS DO DOM

const formVeiculo = document.querySelector('#veiculos')
const divResult = document.querySelector('#div-result')

// 3.CAPTURANDO O EVENTO DO SUBMIT DO FORMULARIO

formVeiculo.addEventListener('submit', (evt)=>{

    //4.interrompendo o efeito padrão do formulario

    evt.preventDefault()

    //5.criando e preenchendo o objeto literal pessoa 

    const dadosForm = new FormData(formVeiculo)

    const veiculo = {
        modelos: dadosForm.get('modelo'),
        marcas: dadosForm.get('marca'),
        placas: dadosForm.get('placa'),
        anos: dadosForm.get('ano'),
        valores: dadosForm.get('valor'),
        tipos: dadosForm.get('tipo')

    }

    //6.chamando a função addPessoa e passando o objeto literl
    addVeiculo(veiculo)

    //7.limpando o formulario
    formVeiculo.reset()

})

//8.FUNÇÕES PARA CRUD
//9.FUNÇÃO PARA ADICIONAR veiculo

const addVeiculo = (objVeiculo)=>{

    //10.adicionando o objeto no array veiculo, vindo do parâmetro da função
    veiculos.push(objVeiculo)

    listVeiculo()
}

//11. função listar veiculos
const listVeiculo = () => {

    //12.limpando a div 
    divResult.innerHTML = ''

    //13.percorrendo o array com a estrutura de repetição foreach

    veiculos.forEach((elem, i)=>{
        divResult.innerHTML += `<div class='item-veiculos'> ${i + 1} - MODELO DO CARRO: ${elem.modelos} -- MARCA DO CARRO:${elem.marcas}  -- PLACA DO CARRO: ${elem.placas} -- ANOS APOS A FABRICAÇÃO: ${elem.anos} -- VALOR DO CARRO:${parseFloat(elem.valores).toFixed(2).replace('.',',')} -- O VALOR DO SEGURO SERA R$ ${parseFloat(elem.valores * 0.10).toFixed(2).replace('.',',')} -- ${descontoIPVA(elem)} </div> <br>`
    })
}