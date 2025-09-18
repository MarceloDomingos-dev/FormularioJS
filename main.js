const cep = document.getElementById('cep')

cep.addEventListener('keypress', () => {
    let ceplength = cep.value.length
    if (ceplength === 2) {
        cep.value += '.'
    } else if (ceplength === 6) {
        cep.value += '-'
    }
})


const input = document.getElementById('cpf')

input.addEventListener('keypress', () => {
    let inputlength = input.value.length
    if (inputlength === 3 || inputlength === 7) {
        input.value += '.'
    } else if (inputlength === 11) {
        input.value += '-'
    }
})

const telefone = document.getElementById('telefone')

telefone.addEventListener('keypress', () => {
    let telefonelength = telefone.value.length
    if (telefonelength === 0) {
        telefone.value += '('
    } else if (telefonelength === 3) {
        telefone.value += ') '
    } else if (telefonelength === 6) {
        telefone.value += ' '
    } else if (telefonelength === 11) {
        telefone.value += '-'
    }
})

const CNPJ = document.getElementById('CNPJ')

CNPJ.addEventListener('keypress', () => {
    let CNPJlength = CNPJ.value.length
    if (CNPJlength === 2 || CNPJlength === 6) {
        CNPJ.value += '.'
    } else if (CNPJlength === 10) {
        CNPJ.value += '/'
    }else if (CNPJlength === 15) {
        CNPJ.value += '-'
    }
})
const codigo = document.getElementById('codigo')

codigo.addEventListener('keypress', () => {
    let codigolength = codigo.value.length
    if (codigolength === 3 ) {
        codigo.value += '_'
    } else if (codigolength === 6 ) {
        codigo.value += '//'
    }else if (codigolength === 11) {
        codigo.value += '.'
    }else if (codigolength === 15 ) {
        codigo.value += '.9.'
    }
  
})

const botao = document.getElementById('botao')
const modal = document.querySelector("dialog")
const fechar= document.getElementById('fechar')
botao.onclick = function () {
    modal.showModal()
}
fechar.onclick = function () {
    modal.close()
}
