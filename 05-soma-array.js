// crie um array de números e escreva uma função que calcule a soma de todos os números.

// let numeros = [10, 4];
// function soma() {
//     console.log(`A soma dos números `)
// }

//  const numeros = (a , b) => {
//     let soma = a + b;
//     console.log(`A soma entre ${a} e ${b} é ${soma}`);
// };
// numeros(10, 4)

// const numeros = [10, 4];
// let soma = 0;
// for (let i = 0; i < numeros.length; i++) {
//   soma += numeros[i];
// }
// console.log(`A soma dos números é ${soma}`);


let numeros = [10, 4];
function soma(array) {
    let soma = 0;
    for (let i = 0; i < array.length; i++) {
        soma += array[i];
    }
    return soma;
};

console.log(`A soma dos números é ${soma(numeros)}`)