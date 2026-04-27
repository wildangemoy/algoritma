const prompt = require("prompt-sync")({sigint : true})

let bulan = parseInt(prompt("Masukkan nomor bulan (1-12): "));
let tahun = parseInt(prompt("Masukkan tahun: "));

let jumlahHari;

let kabisat = (tahun % 400 === 0) || (tahun % 4 === 0 && tahun % 100 !== 0);

if (bulan === 1 || bulan === 3 || bulan === 5 || bulan === 7 || bulan === 8 || bulan === 10 || bulan === 12) {
  jumlahHari = 31;
} else if (bulan === 4 || bulan === 6 || bulan === 9 || bulan === 11) {
  jumlahHari = 30;
} else if (bulan === 2) {
  if (kabisat) {
    jumlahHari = 29;
  } else {
    jumlahHari = 28;
  }
} else {
  console.log("Bulan tidak valid");
  process.exit();
}

console.log("Jumlah hari:", jumlahHari);