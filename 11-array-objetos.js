// crie um array de objetos em que cada objeto representa um livro c/ as propriedades título, autor e anoDePublicacao. Depois imprima o título de cada livro.

const livros = [
    {
        titulo: "Duna",
        autor: "Frank Herbert",
        anoDePublicacao: 1965,
    },
    {
        titulo: "O Senhor dos Anéis: o Retorno do Rei",
        autor: "J. R. R. Tolkien",
        anoDePublicacao: 1955,
    },
    {
        titulo: "Harry Potter e a Câmara Secreta",
        autor: "J. K. Rowling",
        anoDePublicacao: 1998,
    },
];

// console.log(livros.titulo);

livros.forEach((livros) => {console.log(livros.titulo)});

