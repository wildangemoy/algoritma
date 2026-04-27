const prompt = require("prompt-sync")({sigint : true})

let tahun = parseInt(prompt("Masukkan tahun Masehi:"));


console.log(`\n==== Hasil ====`)
if (tahun % 4 === 0) {
    console.log(tahun + " adalah tahun kabisat");
    console.log("Bulan Februari berjumlah 29 hari");
} else {
    console.log(tahun + " bukan tahun kabisat");
    console.log("Bulan Februari berjumlah 28 hari");
}