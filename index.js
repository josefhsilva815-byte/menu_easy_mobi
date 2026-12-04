import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import {
    listarVeiculos,
    alugarVeiculo,
    devolverVeiculo,
    consultarAlugueis,

} from "./services/EasyMob.js";


async function MenuEasyMobi() {
    const rl = createInterface({ input, output });
    const textoMenu = `
================================
            EASY MOB            
================================
1 - Listar veículos
2 - Alugar veículo
3 - Devolver veículo
4 - Consultar aluguéis
5 - Resumo dos sistema
0 - Encerrar
`; console.log(textoMenu);

    try {
        const resOpcao = await rl.question('Escolha uma opção: ');

        switch (resOpcao) {
            case '1':
                listarVeiculos()
                break;
            case '2':
                const resIdAlugar = await rl.question('Digite o ID do veículo: ');
                const resClienteAlugar = await rl.question('Digite o nome do Cliente: ');
                alugarVeiculo(resIdAlugar, resClienteAlugar);
                break;
            case '3':
                const resIdDevolver = await rl.question('Digite o ID do veículo: ');
                const resTempoDevolver = await rl.question('Digite o tempo de uso: ');
                devolverVeiculo(resIdDevolver, resTempoDevolver)
                break;
            case '4':
                consultarAlugueis()
                break;
            case '5':
                break;
            case '0':
                console.log("Até a próxima!");
                rl.close();
                break;
            default:
                console.log("\nTexto inválido! Tente Novamente!")
                break;
        }
        rl.close()
        MenuEasyMobi()

    } catch (error) {
        rl.close();
        throw new Error(error.message);
    }
}

MenuEasyMobi()