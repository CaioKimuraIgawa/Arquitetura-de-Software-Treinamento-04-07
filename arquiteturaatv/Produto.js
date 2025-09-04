const Prototipo = require('./Prototipo');

class Produto extends Prototipo {
    constructor(nome, preco, categoria) { super(); this.nome = nome; this.preco = preco; this.categoria = categoria;}
    clonar() { return new Produto(this.nome, this.preco, this.categoria);}

    toString() {
        return `Produto { nome: ${this.nome}, preço: R$${this.preco.toFixed(2)}, categoria: ${this.categoria} }`;
    }
}

module.exports = Produto;