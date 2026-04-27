const prompt = require("prompt-sync")({sigint : true});

let angka = parseInt(prompt("masukan nomor bulan (1-12) : "));

console.log(`\n== Hasil ==`)
if(angka === 1){
    console.log("januari")
} else if (angka === 2){
    console.log("februari")
} else if(angka === 3){
    console.log("maret")
} else if(angka === 4){
    console.log("april")
} else if(angka === 5){
    console.log("mei")
} else if(angka === 6){
    console.log("juni")
} else if(angka === 7){
    console.log("juli")
} else if(angka === 8){
    console.log("agustus")
} else if(angka === 9){
    console.log("september")
} else if(angka === 10){
    console.log("oktober")
} else if(angka === 11){
    console.log("november")
} else if(angka === 12){
    console.log("desember")
} else{
    console.log("angka yang dimasukan bukan angka (1-12)")
}