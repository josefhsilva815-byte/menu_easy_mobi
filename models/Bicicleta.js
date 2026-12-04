import Veiculo from "./Veiculo.js";

class Bicicleta extends Veiculo {
    constructor(id, modelo) {
        super(id, 'bicicleta', 0.25, modelo)
    }
}

export default Bicicleta;