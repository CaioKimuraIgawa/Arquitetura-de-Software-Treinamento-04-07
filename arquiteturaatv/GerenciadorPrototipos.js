class GerenciadorPrototipos {
    constructor() {
        if (GerenciadorPrototipos.instancia) {
            return GerenciadorPrototipos.instancia;
        }
        this.registros = {};
        GerenciadorPrototipos.instancia = this;
    }

    static getInstancia() {
        return new GerenciadorPrototipos();
    }

    registrar(chave, prototipo) {
        this.registros[chave] = prototipo;
    }

    obter(chave) {
        const prototipo = this.registros[chave];
        return prototipo ? prototipo.clonar() : null;
    }
}

module.exports = GerenciadorPrototipos;