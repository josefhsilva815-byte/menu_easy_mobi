import Veiculo from "./Veiculo.js";

class Patinete extends Veiculo {
    constructor(id, modelo) {
        super(id, 'patinete', 0.35, modelo)
    }
}

export default Patinete;