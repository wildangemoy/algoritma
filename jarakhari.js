//npm install prompt-sync
//bikin jarak
const prompt = require("prompt-sync")({ sigint: true });
let diulang = true;
do{
    let tanggal1 = Number(prompt('masukkan tanggal1 : '));
    let bulan1 = Number(prompt('masukkan bulan1 : '));
    let tahun1 = Number(prompt('masukkan tahun1 : '));
    let tanggal2 = Number(prompt('masukkan tanggal2 : '));
    let bulan2 = Number(prompt('masukkan bulan2 : '));
    let tahun2 = Number(prompt('masukkan tahun2 : '));
    let hari1 = (tahun1 * 365) + (bulan1 * 30) + tanggal1;
    let hari2 = (tahun2 * 365) + (bulan2 * 30) + tanggal2;
    let jarak = Math.abs(hari2 - hari1);
    console.log(`jarak hari dari ${tanggal1}-${bulan1}-${tahun1} dan ${tanggal2}-${bulan2}-${tahun2} adalah ${jarak} hari`);
    let ulang = prompt('Apakah ingin menghitung lagi? (y/n): ');
    diulang = ulang.toLowerCase() === 'y';
} while (diulang);
