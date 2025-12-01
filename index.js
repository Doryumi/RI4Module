class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    getCpf() {
        return this.#cpf
    }

    getNome() {
        return this.nome
    }

    getEndereco() {
        return this.endereco
    }

    getTelefones() {
        return this.telefones
    }

    getNomeUpper() {
        return String(this.nome).toUpperCase()
    }

    getNomeLower() {
        return String(this.nome).toLowerCase()
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }

    getDdd() {
        return this.ddd
    }

    getNumero() {
        return this.numero
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    getEstado() {
        return this.estado
    }

    getCidade() {
        return this.cidade
    }

    getRua() {
        return this.rua
    }

    getNumero() {
        return this.numero
    }

    getEstadoUpper() {
        return String(this.estado).toUpperCase()
    }

    getEstadoLower() {
        return String(this.estado).toLowerCase()
    }

    getCidadeUpper() {
        return String(this.cidade).toUpperCase()
    }

    getCidadeLower() {
        return String(this.cidade).toLowerCase()
    }

    getRuaUpper() {
        return String(this.rua).toUpperCase()
    }

    getRuaLower() {
        return String(this.rua).toLowerCase()
    }
}


class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.endereco = endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    getCnpj() {
        return this.#cnpj
    }

    getRazaoSocial() {
        return this.razaoSocial
    }

    getNomeFantasia() {
        return this.nomeFantasia
    }

    getEndereco() {
        return this.endereco
    }

    getClientes() {
        return this.clientes
    }

    getTelefones() {
        return this.telefones
    }

    getRazaoSocialUpper() {
        return String(this.razaoSocial).toUpperCase()
    }

    getRazaoSocialLower() {
        return String(this.razaoSocial).toLowerCase()
    }

    getNomeFantasiaUpper() {
        return String(this.nomeFantasia).toUpperCase()
    }

    getNomeFantasiaLower() {
        return String(this.nomeFantasia).toLowerCase()
    }

    detalhe() {
        let resultado = `Razao Social: ${this.razaoSocial}\n`
        resultado += `Nome fantasia: ${this.nomeFantasia}\n`
        resultado += `------------------------------\n`

        for (let cliente of this.clientes) {
            resultado += `Nome: ${cliente.nome}\n`
            resultado += `Estado: ${cliente.endereco.estado} Cidade: ${cliente.endereco.cidade} rua: ${cliente.endereco.rua} numero: ${cliente.endereco.numero}\n`
            
            for (let telefone of cliente.telefones) {
                resultado += `ddd: (${telefone.ddd}) numero: ${telefone.numero}\n`
            }
            resultado += '\n'
        }

        return resultado
    }
}

export { Telefone, Endereco, Cliente, Empresa }
