const prompt = require('prompt-sync')({sigint: true})

let x = 1;
let y = 3;

let hasilKuadran = ""; 

if (x > 0 && y > 0) {
  hasilKuadran = "Kuadran I";
} else if (x < 0 && y > 0) {
  hasilKuadran = "Kuadran II";
} else if (x < 0 && y < 0) {
  hasilKuadran = "Kuadran III";
} else if (x > 0 && y < 0) {
  hasilKuadran = "Kuadran IV";
} else {
  hasilKuadran = "Titik tidak berada di kuadran manapun (berada pada titik asal O(0,0))";
}

console.log("========================================");
console.log(`Analisis untuk titik P(${x}, ${y})`);
console.log("========================================");
console.log(`Hasil: Titik tersebut berada di ${hasilKuadran}`);
console.log("========================================");