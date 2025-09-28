// exercício com o objetivo de criar um array com os nomes de 3 frutas. Adicione uma nova fruta no final do array e remova a primeira fruta. 
// Use os métodos push() para adicionar e shift() para remover.

let frutas = ["banana", "maçã", "laranja"];
console.log(`As frutas são: ${frutas}`);

frutas.push("abacate");
console.log(`agora tem mais uma fruta: ${frutas}`);

frutas.shift();
console.log(`agora tiraram a primeira: ${frutas}`)