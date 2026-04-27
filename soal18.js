const prompt = require('prompt-sync')({sigint: true})

function hitungJumlahHari(bulan, tahun) {
    switch (bulan) {
      case 1:  
      case 3:  
      case 5: 
      case 7:  
      case 8:  
      case 10: 
      case 12: 
        return 31;

      case 4:  
      case 6:  
      case 9:  
      case 11: 
        return 30;
  
      case 2:
        if ((tahun % 4 === 0 && tahun % 100 !== 0) || (tahun % 400 === 0)) {
          return 29; 
        } else {
          return 28; 
        }
      default:
        return "Error: Nomor bulan tidak valid.";
    }
  }
  
  let bulan1 = 8;
  let tahun1 = 2023;
  console.log(`Jumlah hari pada bulan ${bulan1} tahun ${tahun1} adalah ${hitungJumlahHari(bulan1, tahun1)} hari.`);
  
  console.log("--------------------");
  
  let bulan2 = 4;
  let tahun2 = 2024;
  console.log(`Jumlah hari pada bulan ${bulan2} tahun ${tahun2} adalah ${hitungJumlahHari(bulan2, tahun2)} hari.`);

  console.log("--------------------");
  
  let bulan3 = 2;
  let tahun3 = 2024; // 2024 habis dibagi 4
  console.log(`Jumlah hari pada bulan ${bulan3} tahun ${tahun3} adalah ${hitungJumlahHari(bulan3, tahun3)} hari.`);
  
  console.log("--------------------");
  
  let bulan4 = 2;
  let tahun4 = 2023;
  console.log(`Jumlah hari pada bulan ${bulan4} tahun ${tahun4} adalah ${hitungJumlahHari(bulan4, tahun4)} hari.`);
  
  console.log("--------------------");
  
  let bulan5 = 13;
  let tahun5 = 2023;
  console.log(hitungJumlahHari(bulan5, tahun5));