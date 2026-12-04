class Veiculo {
    constructor(id, tipo, valorPorMinuto, modelo, disponivel = true) {
        if (!Number(valorPorMinuto) || valorPorMinuto <= 0) throw new Error("Valor por minuto deve ser maior que zero");
        if (!/patinete|bicicleta/.test(tipo)) throw new Error("Tipo de veículo inválido");

        this.id = id;
        this.tipo = tipo.toLowerCase();
        this.modelo = modelo.trim();
        this.valorPorMinuto = parseFloat(valorPorMinuto);
        this.disponivel = disponivel;
    }

    alugar() {
        if (!this.disponivel) throw new Error("Veículo não está disponível");
        this.disponivel = false
    }
    devolver() {
        if (this.disponivel) throw new Error("Veículo não está alugado");
        this.disponivel = true
    }
}

export default Veiculo;