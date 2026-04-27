const prompt = require("prompt-sync")({sigint: true});

console.log(`=== Penentuan Indeks Nilai ===`);
// Perbaikan: prompt() harus berada di dalam parseInt()
const nilaiUjian = parseInt(prompt("Masukkan Nilai Ujian mahasiswa: "));

let indeksNilai;

if (nilaiUjian >= 80) {
    indeksNilai = 'A';
} else if (nilaiUjian >= 70) {
    indeksNilai = 'B';
} else if (nilaiUjian >= 55) {
    indeksNilai = 'C';
} else if (nilaiUjian >= 40) {
    indeksNilai = 'D';
} else {
    indeksNilai = 'E';
}

console.log(`Nilai Ujian mahasiswa: ${nilaiUjian}`);
console.log(`===========================`);
console.log(`Indeks Nilai yang diperoleh adalah: ${indeksNilai}`);