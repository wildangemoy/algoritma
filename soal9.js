const prompt = require('prompt-sync')({sigint: true})

console.log("--- Soal 2: Jarak Tanggal ---");

let soal2_tanggal1_str = "2023-01-01";
let soal2_tanggal2_str = "2023-01-10";

const soal2_date1 = new Date(soal2_tanggal1_str);
const soal2_date2 = new Date(soal2_tanggal2_str);
const soal2_selisihMs = Math.abs(soal2_date2 - soal2_date1); 
const soal2_selisihHari = Math.floor(soal2_selisihMs / (1000 * 60 * 60 * 24));

console.log(`Jarak antara ${soal2_tanggal1_str} dan ${soal2_tanggal2_str} adalah ${soal2_selisihHari} hari.`);