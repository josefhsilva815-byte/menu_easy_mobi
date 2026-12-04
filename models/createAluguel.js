class createAluguel {
    constructor(id, veiculoId, cliente, inicio, ativo = true, fim = null, duracaoMinutos = null, valorTotal = null) {
        this.id = id,
            this.veiculoId = veiculoId,
            this.cliente = cliente,
            this.inicio = inicio,
            this.fim = fim,
            this.duracaoMinutos = duracaoMinutos,
            this.valorTotal = valorTotal,
            this.ativo = ativo
    }

    finalizar() {
        this.ativo = false
    }
}

export default createAluguel;