import { readJSON, writeJSON } from "../repository/JsonRepository.js";
import createAluguel from "./createAluguel.js";
import Veiculo from "./Veiculo.js";

class Aluguel {
    #pathVeiculos = '';
    #pathAlugueis = '';
    constructor(nome, pathVeiculos, pathAlugueis) {
        this.nome = nome;
        this.#pathVeiculos = pathVeiculos;
        this.#pathAlugueis = pathAlugueis;
        this.#update()
    }

    #update() {
        this.veiculos = readJSON(this.#pathVeiculos).map(v => new Veiculo(v.id, v.tipo, v.valorPorMinuto, v.modelo, v.disponivel));
        this.alugueis = readJSON(this.#pathAlugueis).map(a => new createAluguel(a.id, a.veiculoId, a.cliente, a.inicio, a.ativo, a.fim, a.duracaoMinutos, a.valorTotal));
    }

    cadastrarVeiculo(veiculo) {
        this.#update();
        if (!/PAT|BIC/.test(veiculo.id.split("-")[0].toUpperCase())) throw new Error("Somente veículos podem ser cadastrados");
        if (this.veiculos.some(v => v.id == veiculo.id)) throw new Error("Já existe um veículo com esse ID");

        this.veiculos.push(veiculo)
        this.salvar()
    }

    buscarVeiculo(id) {
        const veiculo = this.veiculos.find(v => v.id === Number(id));
        if (!veiculo) throw new Error("Veículo não encontrado");
        return veiculo
    }

    buscarAluguel(id) {
        const aluguel = this.alugueis.find(({ veiculoId, ativo }) => veiculoId === Number(id) && ativo);
        if (!aluguel) throw new Error("Aluguel não encontrado");
        return aluguel
    }

    listarDisponiveis() {
        return this.veiculos.filter(v => v.disponivel)
    }

    iniciarAluguel(id, cliente) {
        const veiculo = this.veiculos.find(v => v.id === Number(id));
        if (!veiculo) throw new Error("Veículo não está disponível");
        if (!cliente) throw new Error("Cliente deve ser informado");

        const aluguel = new createAluguel(
            crypto.randomUUID(),
            veiculo.id,
            cliente,
            new Date().toISOString(),
            true
        )

        veiculo.alugar();
        this.alugueis.push(aluguel);

        this.salvar();

        return { ...aluguel, modelo: veiculo.modelo }
    }

    encerrarAluguel(veiculoId, tempo) {
        if (!Number(tempo) || tempo <= 0) throw new Error("Duração deve ser maior que zero");
        if (!this.buscarAluguel(veiculoId)) throw new Error("Aluguel ativo não encontrado");

        const aluguel = this.buscarAluguel(veiculoId);
        aluguel.duracaoMinutos = tempo;
        aluguel.finalizar();

        const veiculo = this.buscarVeiculo(veiculoId);
        veiculo.devolver();

        const total = veiculo.valorPorMinuto * tempo;
        const desc = tempo > 60 ? total * 0.1 : 0;

        this.salvar();

        return { ...aluguel, ...veiculo, valorTotal: total - desc, desconto: desc }
    }

    salvar() {
        try {
            writeJSON(this.#pathVeiculos, this.veiculos);
            writeJSON(this.#pathAlugueis, this.alugueis);
        } catch (error) {
            console.error(error)
        }
    }
}

export default Aluguel;