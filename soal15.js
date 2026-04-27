const prompt = require("prompt-sync")({sigint : true});

let angka = parseInt(prompt("masukan angka (1-4) = "));

console.log(`\n== hasil==`)
if(angka === 1){
    console.log("satu")
} else if(angka === 2){
    console.log("dua")
} else if(angka === 3){
    console.log("tiga")
} else if(angka === 4){
    console.log("empat")
} else {
    console.log("angka yang dimasukan anda salah");
}