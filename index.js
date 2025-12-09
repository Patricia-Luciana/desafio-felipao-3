
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        if (this.tipo === "mago") {
            ataque = "magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "monge") {
            ataque = "artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "shuriken";
        } else {
            ataque = "um ataque desconhecido";
        }

        console.log(` ${this.tipo} ${this.nome} ${this.idade} atacou usando ${ataque}.`);
    }
}

const listaHerois = [
    new Heroi("Vinny", 25, "O guerreiro"),
    new Heroi("Hellen", 23, "A maga"),
    new Heroi("Manu", 8, "A ninja"),
    new Heroi("Ana", 26, "A monge")
];

for (let heroi of listaHerois) {
    heroi.atacar();
}
