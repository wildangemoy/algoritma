//npm isntall prompt-sync
//bikin pertukaran 3 nilai
const prompt = require("prompt-sync")({ sigint: true });
let a = Number(prompt("Input nilai a: "));
let b = Number(prompt("Input nilai b: "));
let c = Number(prompt("Input nilai c: "));
console.log(`Sebelum pertukaran: a=${a}, b=${b}, c=${c}`);
// cara 1 dengan variabel sementara
// let temp = c;
// c = b;
// b = a;
// a = temp;
// console.log(`Setelah pertukaran: a=${a}, b=${b}, c=${c}`);

// cara 2 dengan aritmatika
a = a + b + c; // a sekarang adalah total dari a,b,c
b = a - (b + c); // b sekarang adalah nilai awal a
c = a - (b + c); // c sekarang adalah nilai awal b
a = a - (b + c); // a sekarang adalah nilai awal c
console.log(`Setelah pertukaran: a=${a}, b=${b}, c=${c}`);

// cara 3 dengan XOR
// a = a ^ b ^ c;
// b = a ^ b ^ c; //b adalah nilai awal a
// c = a ^ b ^ c; //c adalah nilai awal b
// a = a ^ b ^ c; //a adalah nilai awal c
// console.log(`Setelah pertukaran: a=${a}, b=${b}, c=${c}`);
