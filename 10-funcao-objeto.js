// crie um objeto estudante com as propriedades "nome", "idade" e "curso". Depois crie uma função que exiba a frase "estudante [nome] tem [idade] anos e está cursando [curso]" ao ser chamado.

const estudante = {
    nome: "Enzo",
    idade: 19,
    curso: "Gestão Comercial",
}

function apresentacao(estudante) {
    console.log(`O estudante ${estudante.nome} tem ${estudante.idade} anos e está cursando ${estudante.curso}.`)
}

// só aparece chamando
apresentacao(estudante);