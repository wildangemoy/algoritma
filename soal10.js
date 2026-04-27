const prompt= require("prompt-sync")({sgint : true})

const UPAH_PER_JAM = 2000;
const UPAH_LEMBUR = 3000;
const JAM_NORMAL = 48;

let jamKerja = parseInt(prompt("Masukkan jumlah jam kerja dalam seminggu:"));

let upahMingguan = 0;

if (jamKerja <= JAM_NORMAL) {
    upahMingguan = jamKerja * UPAH_PER_JAM;
} else {
    let jamLembur = jamKerja - JAM_NORMAL;
    upahMingguan = (JAM_NORMAL * UPAH_PER_JAM) + (jamLembur * UPAH_LEMBUR);
}

console.log(`\n==== Hasil ====`)
console.log("Jumlah jam kerja:", jamKerja);
console.log("Upah mingguan: Rp" + upahMingguan);