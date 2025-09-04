const Produto = require('./Produto');
const GerenciadorPrototipos = require('./GerenciadorPrototipos');

const gerenciador = GerenciadorPrototipos.getInstancia();

const arroz = new Produto("Arroz 5kg", 22.90, "Alimentos");
const sabao = new Produto("Sabão em Pó", 15.50, "Limpeza");
const leite = new Produto("Leite Integral", 4.99, "Bebidas");

gerenciador.registrar("arroz", arroz);
gerenciador.registrar("sabao", sabao);
gerenciador.registrar("leite", leite);

const cloneArroz = gerenciador.obter("arroz");
const cloneSabao = gerenciador.obter("sabao");
const cloneLeite = gerenciador.obter("leite");



console.log("Original Arroz:", arroz.toString());
console.log("Clone Arroz:", cloneArroz.toString());

console.log("Original Sabão:", sabao.toString());
console.log("Clone Sabão:", cloneSabao.toString());

console.log("Original Leite:", leite.toString());
console.log("Clone Leite:", cloneLeite.toString());