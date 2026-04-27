//npm install prompt-sync
const prompt = require("prompt-sync")({ sigint: true });

console.log("1. tes1");
console.log("2. tes2");
console.log("3. tes3");
console.log("4. tes4");
console.log("5. tes5");
console.log("6. tes6");
console.log("7. tes7");
console.log("8. tes8");

let pilihan = prompt("Pilih tes 1-8: ");

if (pilihan === "1") {
  // tes1

  let detik = parseInt(prompt("Masukkan detik: "));
  let hari = Number.parseInt(detik / 86400);
  let sisa_jam = Number.parseInt((detik % 86400) / 3600);
  let sisa_menit = Number.parseInt(((detik % 86400) % 3600) / 60);
  let sisa_detik = ((detik % 86400) % 3600) % 60;

  console.log(
    detik +
      " detik = " +
      hari +
      " hari, " +
      sisa_jam +
      " jam, " +
      sisa_menit +
      " menit, " +
      sisa_detik +
      " detik"
  );
} else if (pilihan === "2") {
  // tes2

  let hari = Number(prompt("inputan waktu hari : "));
  let tahun = parseInt(hari / 365);
  let sisa = hari % 365;
  let bulan = parseInt(sisa / 30);
  let hariSisa = sisa % 30;
  console.log(`${tahun} tahun ${bulan} bulan ${hariSisa} hari`);
} else if (pilihan === "3") {
  // tes3

  let x = Number(prompt("Input angka pertama: "));
  let y = Number(prompt("Input angka kedua: "));

  // cara ke 1 dengan menambah variaebel baru
  // let z = y;
  // y = x;
  // x = z;
  // console.log(`${x},${y}`);
  //cara ke 2 , dengan aritmatika
  // x = x + y;
  // y = x - y;
  // x = x - y;
  // console.log(`${x},${y}`);

  //cara ke 3, dengan XOR
  x = x ^ y;
  y = x ^ y; //x = (x ^ y) ^ y = y
  x = x ^ y; //y = (x ^ y) ^ x = x
  console.log(`${x},${y}`);
} else if (pilihan === "4") {
  // tes4

  let a = Number(prompt("Input nilai a: "));
  let b = Number(prompt("Input nilai b: "));
  let c = Number(prompt("Input nilai c: "));
  console.log(`Sebelum pertukaran: a=${a}, b=${b}, c=${c}`);
  // cara 1 dengan variabel sementara
  // let temp = c;
  // c = b;
  // b = a;
  // a = temp;
  // console.log(`Setelah pertukaran: a=${a}, b=${b}, c=${c}`);

  // cara 2 dengan aritmatika
  a = a + b + c; // a sekarang adalah total dari a,b,c
  b = a - (b + c); // b sekarang adalah nilai awal a
  c = a - (b + c); // c sekarang adalah nilai awal b
  a = a - (b + c); // a sekarang adalah nilai awal c
  console.log(`Setelah pertukaran: a=${a}, b=${b}, c=${c}`);

  // cara 3 dengan XOR
  // a = a ^ b ^ c;
  // b = a ^ b ^ c; //b adalah nilai awal a
  // c = a ^ b ^ c; //c adalah nilai awal b
  // a = a ^ b ^ c; //a adalah nilai awal c
  // console.log(`Setelah pertukaran: a=${a}, b=${b}, c=${c}`);
} else if (pilihan === "5") {
  // tes5: Hitung jarak hari antara dua tanggal (dd:mm:yy), output (tahun,bulan,hari)
  let tanggal1 = prompt("Masukkan tanggal pertama (dd:mm:yy): ");
  let tanggal2 = prompt("Masukkan tanggal kedua (dd:mm:yy): ");

  // Parse tanggal1
  let [dd1, mm1, yy1] = tanggal1.split(':').map(Number);
  // Parse tanggal2
  let [dd2, mm2, yy2] = tanggal2.split(':').map(Number);

  // Hitung total hari untuk tanggal1
  let total_hari1 = yy1 * 365 + mm1 * 30 + dd1;
  // Hitung total hari untuk tanggal2
  let total_hari2 = yy2 * 365 + mm2 * 30 + dd2;

  // Hitung selisih hari
  let selisih_hari = Math.abs(total_hari1 - total_hari2);

  // Konversi selisih ke tahun, bulan, hari
  let tahun = Math.floor(selisih_hari / 365);
  let sisa_setelah_tahun = selisih_hari % 365;
  let bulan = Math.floor(sisa_setelah_tahun / 30);
  let hari = sisa_setelah_tahun % 30;

  console.log("Jarak: (" + tahun + "," + bulan + "," + hari + ")");
}
