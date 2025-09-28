// crie um array de objetos com dados de pessoas: nome, idade e cidade. Encontre a pessoa com a idade maior que 20 e imprima o nome dela.

const pessoas = [
    {
        nome: "Enzo",
        idade: 19,
        cidade: "São Paulo",
    }, 
    {
        nome: "Maria",
        idade: 60,
        cidade: "Mossoró",
    }, 
    {
        nome: "Beatriz",
        idade: 25,
        cidade: "Rio de Janeiro",
    },
];

// numeroMaior = 30;

for (let i = 0; i < pessoas.length; i++) {
    // pessoas[I].idade, a idade vem depois do [i]
    // if (pessoas[i].idade > numeroMaior) {
    if (pessoas[i].idade > 30) {
        console.log(pessoas[i].nome);
    }
};

// console.log(pessoas.nome);