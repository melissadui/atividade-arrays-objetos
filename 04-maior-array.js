// exercício criar um array com valores aleatórios e escreva uma função que encontre o maior valor dentro do array.


let numeros1 = [12, 5, 14, 3, 7];
// let numeroMaior1 = Math.max(numeros1);
// ... é o operador spread, ele transforma o array (a lista de números) em valores independentes/soltos, pegando todos os itens de uma vez.
let numeroMaior1 = Math.max(...numeros1);

console.log(`O número maior é ${numeroMaior1}`)



// let numeros = [1, 3, 5, 7, 9];
//  let arrayLength = numeros.length;
//  for (let i = 0; i < arrayLength; i++) {
//     console.log(numeros[i]);
//  };



// Método 2, teste
// let numeros = [12, 5, 14, 3, 7];
// let numeroMaior = 0;
// let arrayLength = numeros.length;

// for (let i = 0; i < numeros.length; i++) {
//     if (numeros[i] > numeroMaior) {
//     numeroMaior = numeros[i];
//     }
// };

// console.log(`O número maior é ${numeroMaior}`);