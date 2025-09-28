// crie uma array de objetos representando carros, com as propriedades marca, modelo e ano. Atualize o ano de todos os carros para o ano atual.

const carros = [
    {
        marca: "Toyota",
        modelo: "Corolla",
        ano: 2023,
    }, {
        marca: "Ford",
        modelo: "Mustang",
        ano: 2022,
    }, {
        marca: "Volkswagen",
        modelo: "Golf",
        ano: 2021,
    },
];

// carros.ano = 2025;

carros.forEach((carros) => {carros.ano = 2025});
carros.forEach((carros) => {console.log(carros.ano)});