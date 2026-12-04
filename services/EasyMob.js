import Aluguel from "../models/Alugueis.js";

const aluguel = new Aluguel('EasyMobi', './data/veiculos.json', './data/alugueis.json');
// console.log({veiculos: alugueis.veiculos, alugueis: alugueis.alugueis})

export function listarVeiculos() {
    const { veiculos } = aluguel;
    console.log("\nVeiculos cadastrados:");
    console.table(veiculos)
    return veiculos
}
export function alugarVeiculo(veiculoId, cliente) {
    const novoVeiculo = aluguel.iniciarAluguel(veiculoId.trim(), cliente.trim());
    console.log("\nAluguel iniciado com sucesso!");
    console.log('\nCliente: ' + novoVeiculo.cliente);
    console.log('Veículo: ' + novoVeiculo.modelo);
    console.log('Início: ' + novoVeiculo.inicio);
    console.log('Status: ' + `${novoVeiculo.ativo ? "EM ANDAMENTO" : "FINALIZADO"}`);
    return novoVeiculo
}
export function devolverVeiculo(veiculoId, tempo) {
    const comprovante = aluguel.encerrarAluguel(veiculoId, tempo);
    const formatDate = (date) => new Date(date).toISOString().replace("T", " ").slice(0, 16);
    console.log(`
=================================
      EASY MOB - DEVOLUÇÃO       
=================================
Cliente: ${comprovante.cliente}
Veículo: ${comprovante.modelo}
Tipo: ${comprovante.tipo}
Início: ${formatDate(comprovante.inicio)}
Fim: ${formatDate(new Date())}
Tempo utilizado: ${comprovante.duracaoMinutos}
Valor por minuto: ${comprovante.valorPorMinuto}

TOTAL: ${comprovante.valorTotal}
=================================
`);
    return comprovante
}

export function consultarAlugueis() {
    const { alugueis } = aluguel;
    console.log("\nAlugueis:");
    console.table(alugueis)
    return alugueis
}

export function resumoSistema() { }