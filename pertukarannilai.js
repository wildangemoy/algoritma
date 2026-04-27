const prompt = require("prompt-sync")({ sigint: true });

let x = Number(prompt('Input angka pertama: '));
let y = Number(prompt('Input angka kedua: '));

// cara ke 1 dengan menambah variaebel baru
// let z = y;
// y = x;
// x = z;
// console.log(`${x},${y}`);
//cara ke 2 , dengan aritmatika
// x = x + y;
// y = x - y;
// x = x - y;
// console.log(`${x},${y}`);

//cara ke 3, dengan XOR
x = x ^ y;
y = x ^ y; //x = (x ^ y) ^ y = y
x = x ^ y; //y = (x ^ y) ^ x = x
console.log(`${x},${y}`);