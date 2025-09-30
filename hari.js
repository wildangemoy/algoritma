//npm install prompt-sync
//bikin hari
const prompt = require("prompt-sync")({ sigint: true });

let diulang = true;
do{
    let hari = Number(prompt('inputan waktu hari : '));
    let tahun = parseInt(hari / 365);
    let sisa = hari % 365;
    let bulan = parseInt(sisa / 30);
    let hariSisa = sisa % 30;
    console.log(`${tahun} tahun ${bulan} bulan ${hariSisa} hari`);

    jawab = prompt("Mau diulang (y/n)? ");
   diulang = jawab == 'y' || diulang == 'Y' ? true : false;
}while(diulang == true);