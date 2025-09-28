// exercício para criar um array c/ número de 1 a 10.

let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// característica de número par é dividido por 2 (numero % 2)
let listafiltrada = numeros.filter(numero => numero % 2 === 0);
// console.log(listafiltrada);
listafiltrada.filter(numero => console.log(numero));

// numeros.forEach((numero) => console.log(numero));
