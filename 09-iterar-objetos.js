// crie um objeto chamado produto que tem as propriedades nome, preço e quantidade, depois use for...in para iterar sobre todas as propriedades do objeto e impra o nome de cada propriedade e seu valor.

const produto = {
    nome: "sketchbook",
    preço: 40,
    quantidade: 6000,
};

for (const key in produto) {
    // apenas as chaves, sem os valores
    console.log(key);
    // apenas os valores dentro das chaves
    console.log(produto[key]);
};

// diferente disso
// console.log(produto);