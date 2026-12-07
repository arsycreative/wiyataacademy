import type { QuestionDraft } from "@/modules/question-bank/domain/question";

export const perbandinganBatch5TigaKuantitasDrafts: readonly QuestionDraft[] = [
  {
    "id": "tiu-pk-191",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "mudah",
    "prompt": "Diketahui tiga besaran berikut:\nP = 5/8\nQ = 0,65\nR = 62%\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "R < P < Q",
      "P < R < Q",
      "R < Q < P",
      "Q < P < R",
      "P = R < Q"
    ],
    "answer": "A",
    "explanation": "Ubah seluruh besaran ke bentuk desimal tiga angka di belakang koma agar mudah dibandingkan:\n- P = 5/8 = 0,625\n- Q = 0,65 = 0,650\n- R = 62% = 0,620\nKarena 0,620 < 0,625 < 0,650, maka hubungan yang tepat adalah R < P < Q.",
    "tip": "Samakan seluruh pecahan dan persentase ke bentuk desimal dengan jumlah angka di belakang koma yang sama sebelum mengurutkannya."
  },
  {
    "id": "tiu-pk-192",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "mudah",
    "prompt": "Diketahui tiga kuantitas berikut:\nX = 37,5% dari 64\nY = 2/5 dari 60\nZ = 0,3 × 75\nManakah hubungan yang tepat antara kuantitas X, Y, dan Z?",
    "options": [
      "X < Y < Z",
      "Z < X = Y",
      "Z = X < Y",
      "Y < Z < X",
      "X = Y < Z"
    ],
    "answer": "B",
    "explanation": "Hitung masing-masing kuantitas:\n- X = 37,5% × 64 = (3/8) × 64 = 3 × 8 = 24\n- Y = (2/5) × 60 = 2 × 12 = 24\n- Z = 0,3 × 75 = (3/10) × 75 = 22,5\nKarena 22,5 < 24 = 24, maka hubungan yang tepat adalah Z < X = Y.",
    "tip": "Kenali konversi persentase istimewa seperti 37,5% = 3/8 agar perhitungan dapat diselesaikan tanpa perkalian panjang."
  },
  {
    "id": "tiu-pk-193",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "mudah",
    "prompt": "Diketahui tiga bilangan berikut:\nP = √225 + √64\nQ = 5² - 2\nR = 3³ - 5\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "P = Q < R",
      "R < P = Q",
      "Q < R < P",
      "P = Q = R"
    ],
    "answer": "C",
    "explanation": "Hitung nilai setiap ekspresi secara bertahap:\n- P = √225 + √64 = 15 + 8 = 23\n- Q = 5² - 2 = 25 - 2 = 23\n- R = 3³ - 5 = 27 - 5 = 22\nKarena 22 < 23 = 23, maka hubungan yang tepat adalah R < P = Q.",
    "tip": "Selesaikan operasi akar dan pangkat terlebih dahulu sebelum melakukan penjumlahan atau pengurangan."
  },
  {
    "id": "tiu-pk-194",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Diketahui tiga kuantitas berikut:\nP = 7/9\nQ = 11/14\nR = 0,78\nManakah urutan yang benar dari yang terkecil hingga terbesar?",
    "options": [
      "P < Q < R",
      "R < P < Q",
      "Q < R < P",
      "P < R < Q",
      "R < Q < P"
    ],
    "answer": "D",
    "explanation": "Ubah masing-masing pecahan ke desimal empat angka di belakang koma (atau bandingkan silang dengan 0,78 = 39/50):\n- P = 7/9 = 0,7778...\n- R = 0,7800\n- Q = 11/14 = 0,7857...\nPengecekan silang: 7/9 vs 78/100 → 700 < 702 (P < R); 78/100 vs 11/14 → 1.092 < 1.100 (R < Q). Jadi urutan yang benar adalah P < R < Q.",
    "tip": "Jika dua pecahan bernilai sangat dekat, gunakan perkalian silang atau hitung hingga tiga sampai empat tempat desimal."
  },
  {
    "id": "tiu-pk-195",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Diketahui tiga kuantitas berikut:\nX = (1/4) × 88 + 6\nY = 16 2/3% × 150\nZ = √784\nManakah hubungan yang tepat antara kuantitas X, Y, dan Z?",
    "options": [
      "X < Y < Z",
      "Y < Z < X",
      "X = Z < Y",
      "Z < Y < X",
      "Y < X = Z"
    ],
    "answer": "E",
    "explanation": "Hitung nilai X, Y, dan Z:\n- X = (1/4) × 88 + 6 = 22 + 6 = 28\n- Y = 16 2/3% × 150 = (1/6) × 150 = 25\n- Z = √784 = 28 (karena 28² = 784)\nKarena 25 < 28 = 28, maka hubungan yang tepat adalah Y < X = Z.",
    "tip": "Ingat bahwa 16 2/3% setara dengan 1/6, dan cek digit satuan serta rentang kuadrat puluhan (20² sampai 30²) untuk mencari akar kuadrat."
  },
  {
    "id": "tiu-pk-196",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Diketahui tiga besaran berpangkat berikut:\nP = 2¹²\nQ = 4⁵\nR = 8⁴\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "Q < P = R",
      "P < Q < R",
      "Q < R < P",
      "P = Q < R",
      "P = R < Q"
    ],
    "answer": "A",
    "explanation": "Ubah seluruh bilangan ke basis pokok 2:\n- P = 2¹²\n- Q = 4⁵ = (2²)⁵ = 2¹⁰\n- R = 8⁴ = (2³)⁴ = 2¹²\nKarena basisnya sama-sama 2 (> 1), cukup bandingkan pangkatnya: 10 < 12 = 12, sehingga Q < P = R.",
    "tip": "Jangan menghitung hasil pangkat besar secara manual; samakan basis bilangannya lalu bandingkan eksponennya."
  },
  {
    "id": "tiu-pk-197",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Diketahui tiga bilangan berpangkat berikut:\nP = 3²⁰\nQ = 2³⁰\nR = 5¹⁰\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "R < P < Q",
      "R < Q < P",
      "Q < R < P",
      "P < Q < R",
      "Q < P < R"
    ],
    "answer": "B",
    "explanation": "Karena basis 3, 2, dan 5 berbeda tetapi pangkatnya memiliki FPB = 10, samakan pangkat ketiganya menjadi pangkat 10:\n- P = 3²⁰ = (3²)¹⁰ = 9¹⁰\n- Q = 2³⁰ = (2³)¹⁰ = 8¹⁰\n- R = 5¹⁰\nUntuk pangkat positif yang sama (10), urutan mengikuti besar basisnya: 5 < 8 < 9, sehingga 5¹⁰ < 8¹⁰ < 9¹⁰ atau R < Q < P.",
    "tip": "Ketika basis berbeda namun eksponen memiliki FPB yang sama, tarik keluar FPB eksponennya agar ketiga bilangan memiliki pangkat identik."
  },
  {
    "id": "tiu-pk-198",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Diketahui tiga kuantitas bentuk akar berikut:\nX = √50 + √18\nY = √98 + √8\nZ = 3√32 - √8\nManakah hubungan yang tepat antara kuantitas X, Y, dan Z?",
    "options": [
      "Y < X < Z",
      "X < Z < Y",
      "X < Y < Z",
      "Z < Y < X",
      "X = Y < Z"
    ],
    "answer": "C",
    "explanation": "Sederhanakan seluruh bentuk akar ke kelipatan √2:\n- X = √(25×2) + √(9×2) = 5√2 + 3√2 = 8√2\n- Y = √(49×2) + √(4×2) = 7√2 + 2√2 = 9√2\n- Z = 3√(16×2) - √(4×2) = 3(4√2) - 2√2 = 12√2 - 2√2 = 10√2\nKarena 8√2 < 9√2 < 10√2, maka hubungan yang tepat adalah X < Y < Z.",
    "tip": "Faktorkan setiap bilangan di dalam akar menjadi perkalian bilangan kuadrat sempurna dan akar sejenis sebelum menjumlahkan koefisiennya."
  },
  {
    "id": "tiu-pk-199",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "mudah",
    "prompt": "Tiga toko menjual tipe printer yang sama dengan harga awal dan skema diskon berbeda seperti pada tabel berikut:\n| P | Q | R |\n| Harga bayar di Toko A: harga awal Rp1.200.000,00 dengan diskon 25% | Harga bayar di Toko B: harga awal Rp1.100.000,00 dengan diskon 20% | Harga bayar di Toko C: harga awal Rp1.000.000,00 dengan diskon 10% |\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "R < Q < P",
      "P = Q < R",
      "Q < P = R",
      "Q < R < P"
    ],
    "answer": "D",
    "explanation": "Hitung harga akhir setelah diskon pada masing-masing toko:\n- P = (100% - 25%) × Rp1.200.000 = 75% × Rp1.200.000 = Rp900.000,00\n- Q = (100% - 20%) × Rp1.100.000 = 80% × Rp1.100.000 = Rp880.000,00\n- R = (100% - 10%) × Rp1.000.000 = 90% × Rp1.000.000 = Rp900.000,00\nKarena Rp880.000 < Rp900.000 = Rp900.000, maka hubungan yang tepat adalah Q < P = R.",
    "tip": "Langsung kalikan harga awal dengan persentase yang dibayar (100% dikurangi persen diskon) untuk menghemat langkah."
  },
  {
    "id": "tiu-pk-200",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "mudah",
    "prompt": "Perhatikan tabel produktivitas tiga mesin fotokopi pada sebuah kantor layanan publik berikut:\n| P | Q | R |\n| Jumlah lembar dicetak Mesin I per menit jika mencetak 360 lembar dalam 6 menit | Jumlah lembar dicetak Mesin II per menit jika mencetak 520 lembar dalam 8 menit | Jumlah lembar dicetak Mesin III per menit jika mencetak 495 lembar dalam 9 menit |\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < R < Q",
      "R < Q < P",
      "Q < P < R",
      "P < Q < R",
      "R < P < Q"
    ],
    "answer": "E",
    "explanation": "Hitung laju cetak per menit masing-masing mesin:\n- P = 360 / 6 = 60 lembar/menit\n- Q = 520 / 8 = 65 lembar/menit\n- R = 495 / 9 = 55 lembar/menit\nKarena 55 < 60 < 65, maka hubungan yang tepat adalah R < P < Q.",
    "tip": "Bandingkan efisiensi mesin dengan menormalkan seluruh output ke satuan waktu yang sama (per 1 menit)."
  },
  {
    "id": "tiu-pk-201",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "mudah",
    "prompt": "Tiga kendaraan dinas menempuh rute tugas yang berbeda dengan kecepatan konstan seperti pada tabel berikut:\n| P | Q | R |\n| Waktu tempuh Mobil A untuk jarak 180 km dengan kecepatan 72 km/jam | Waktu tempuh Mobil B untuk jarak 150 km dengan kecepatan 60 km/jam | Waktu tempuh Mobil C untuk jarak 210 km dengan kecepatan 75 km/jam |\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P = Q < R",
      "P < Q < R",
      "R < P = Q",
      "Q < P < R",
      "P = R < Q"
    ],
    "answer": "A",
    "explanation": "Gunakan rumus waktu = jarak / kecepatan:\n- P = 180 / 72 = 5/2 = 2,5 jam\n- Q = 150 / 60 = 5/2 = 2,5 jam\n- R = 210 / 75 = 14/5 = 2,8 jam\nKarena 2,5 = 2,5 < 2,8, maka hubungan yang tepat adalah P = Q < R.",
    "tip": "Sederhanakan pecahan jarak dibagi kecepatan terlebih dahulu sebelum mengubahnya ke desimal agar cepat terlihat jika ada yang bernilai sama."
  },
  {
    "id": "tiu-pk-202",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Sebuah sepatu olahraga memiliki harga label yang sama di tiga toko, yaitu Rp500.000,00. Perhatikan skema potongan harga berikut:\n| P | Q | R |\n| Harga akhir setelah diskon tunggal 35% | Harga akhir setelah diskon bertingkat 20% + 20% | Harga akhir setelah diskon 30% lalu potongan langsung Rp20.000,00 |\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "Q < P < R",
      "Q < R < P",
      "R < P < Q",
      "P = Q < R"
    ],
    "answer": "B",
    "explanation": "Hitung harga akhir masing-masing skema dari harga awal Rp500.000,00:\n- P = (100% - 35%) × Rp500.000 = 65% × Rp500.000 = Rp325.000,00\n- Q = 80% × 80% × Rp500.000 = 64% × Rp500.000 = Rp320.000,00 (diskon efektif = 36%, bukan 40%)\n- R = (70% × Rp500.000) - Rp20.000 = Rp350.000 - Rp20.000 = Rp330.000,00\nKarena Rp320.000 < Rp325.000 < Rp330.000, maka hubungan yang tepat adalah Q < P < R.",
    "tip": "Diskon bertingkat a% + b% tidak sama dengan (a + b)%; kalikan faktor bayarnya (1 - a/100) × (1 - b/100) secara berurutan."
  },
  {
    "id": "tiu-pk-203",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Tiga kelompok tani melaporkan hasil panen gabah kering bulan ini:\n- Kelompok X memanen 1,8 ton dari lahan seluas 0,3 hektare.\n- Kelompok Y memanen 2.600 kg dari lahan seluas 0,4 hektare.\n- Kelompok Z memanen 32 kuintal dari lahan seluas 0,5 hektare.\nJika P, Q, dan R berturut-turut menyatakan produktivitas panen (dalam ton per hektare) Kelompok X, Y, dan Z, manakah hubungan yang tepat antara P, Q, dan R?",
    "options": [
      "P < Q < R",
      "R < P < Q",
      "P < R < Q",
      "Q < R < P",
      "R < Q < P"
    ],
    "answer": "C",
    "explanation": "Samakan terlebih dahulu seluruh satuan berat ke ton (1 ton = 1.000 kg = 10 kuintal):\n- Kelompok X: 1,8 ton pada 0,3 ha → P = 1,8 / 0,3 = 6,0 ton/ha\n- Kelompok Y: 2.600 kg = 2,6 ton pada 0,4 ha → Q = 2,6 / 0,4 = 6,5 ton/ha\n- Kelompok Z: 32 kuintal = 3,2 ton pada 0,5 ha → R = 3,2 / 0,5 = 6,4 ton/ha\nKarena 6,0 < 6,4 < 6,5, maka hubungan yang tepat adalah P < R < Q.",
    "tip": "Konversikan semua satuan massa (kg dan kuintal) ke ton terlebih dahulu sebelum membagi dengan luas lahan."
  },
  {
    "id": "tiu-pk-204",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Perhatikan informasi rata-rata nilai evaluasi dari tiga kelompok pelatihan berikut:\n| P | Q | R |\n| Rata-rata gabungan 12 peserta (rata-rata 75) dan 18 peserta (rata-rata 85) | Rata-rata gabungan 20 peserta (rata-rata 78) dan 20 peserta (rata-rata 84) | Rata-rata baru 9 peserta (rata-rata awal 80) setelah ditambah 1 peserta bernilai 90 |\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "P = Q < R",
      "R < P = Q",
      "P = Q = R",
      "Q < P = R"
    ],
    "answer": "D",
    "explanation": "Hitung masing-masing rata-rata:\n- P: rasio jumlah peserta 12 : 18 = 2 : 3, sehingga P = (2 × 75 + 3 × 85) / (2 + 3) = (150 + 255) / 5 = 405 / 5 = 81\n- Q: karena jumlah peserta kedua subkelompok sama (20 dan 20), maka Q = (78 + 84) / 2 = 162 / 2 = 81\n- R = (9 × 80 + 1 × 90) / (9 + 1) = (720 + 90) / 10 = 810 / 10 = 81\nKetiganya bernilai tepat 81, sehingga P = Q = R.",
    "tip": "Untuk rata-rata gabungan, sederhanakan rasio banyaknya anggota terlebih dahulu agar angka perkalian jauh lebih kecil."
  },
  {
    "id": "tiu-pk-205",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Sebuah instansi membandingkan tiga skenario waktu penyelesaian paket digitalisasi arsip yang identik:\n| P | Q | R |\n| Waktu kerja bersama Mesin A (selesai sendiri 12 jam) dan Mesin B (selesai sendiri 24 jam) | Waktu kerja bersama Mesin C (selesai sendiri 15 jam) dan Mesin D (selesai sendiri 10 jam) | Waktu selesai oleh 12 pekerja untuk pekerjaan yang normalnya selesai 14 jam oleh 6 pekerja |\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < R < Q",
      "Q < P < R",
      "R < Q < P",
      "P < Q < R",
      "Q < R < P"
    ],
    "answer": "E",
    "explanation": "Hitung waktu penyelesaian untuk masing-masing skenario:\n- P (kerja bersama 2 mesin): (12 × 24) / (12 + 24) = 288 / 36 = 8 jam\n- Q (kerja bersama 2 mesin): (15 × 10) / (15 + 10) = 150 / 25 = 6 jam\n- R (perbandingan berbalik nilai): (6 × 14) / 12 = 84 / 12 = 7 jam\nKarena 6 < 7 < 8, maka hubungan yang tepat adalah Q < R < P.",
    "tip": "Untuk dua mesin bekerja bersama, gunakan rumus cepat (t₁ × t₂) / (t₁ + t₂); untuk pekerja identik, gunakan perbandingan berbalik nilai."
  },
  {
    "id": "tiu-pk-206",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Tiga kurir mengirimkan dokumen dengan catatan perjalanan sebagai berikut:\n- Kurir X berangkat dengan kecepatan 40 km/jam lalu pulang melalui rute yang sama dengan kecepatan 60 km/jam.\n- Kurir Y menempuh 90 km pertama dalam 2 jam, lalu 110 km berikutnya dalam 2 jam.\n- Kurir Z melaju selama 3 jam pertama dengan kecepatan 45 km/jam, lalu 2 jam berikutnya dengan kecepatan 55 km/jam.\nJika P, Q, dan R berturut-turut menyatakan kecepatan rata-rata (dalam km/jam) Kurir X, Y, dan Z, manakah hubungan yang tepat antara P, Q, dan R?",
    "options": [
      "P < R < Q",
      "P < Q < R",
      "R < P < Q",
      "Q < R < P",
      "P = Q > R"
    ],
    "answer": "A",
    "explanation": "Hitung kecepatan rata-rata (total jarak dibagi total waktu) masing-masing kurir:\n- P (jarak pergi dan pulang sama → rata-rata harmonis): (2 × 40 × 60) / (40 + 60) = 4.800 / 100 = 48 km/jam\n- Q = (90 + 110) / (2 + 2) = 200 / 4 = 50 km/jam\n- R = (3 × 45 + 2 × 55) / (3 + 2) = (135 + 110) / 5 = 245 / 5 = 49 km/jam\nKarena 48 < 49 < 50, maka hubungan yang tepat adalah P < R < Q.",
    "tip": "Kecepatan rata-rata selalu total jarak dibagi total waktu; khusus jarak pulang-pergi yang sama, gunakan 2v₁v₂ / (v₁ + v₂), bukan (v₁ + v₂) / 2."
  },
  {
    "id": "tiu-pk-207",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "mudah",
    "prompt": "Diketahui rasio simpanan tiga pegawai adalah A : B = 3 : 4 dan B : C = 6 : 5, dengan jumlah seluruh simpanan Rp62.000.000,00. Jika:\nP = simpanan A + Rp3.000.000,00\nQ = simpanan C\nR = simpanan B - Rp3.000.000,00\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "Q < P = R",
      "P = R < Q",
      "Q < R < P",
      "P < R < Q"
    ],
    "answer": "B",
    "explanation": "Samakan angka rasio variabel perantara B (KPK dari 4 dan 6 adalah 12):\n- A : B = 3 : 4 = 9 : 12\n- B : C = 6 : 5 = 12 : 10\nDiperoleh A : B : C = 9 : 12 : 10 dengan jumlah bagian = 9 + 12 + 10 = 31.\nNilai 1 bagian = Rp62.000.000 / 31 = Rp2.000.000, sehingga:\n- A = 9 × Rp2.000.000 = Rp18.000.000 → P = Rp18.000.000 + Rp3.000.000 = Rp21.000.000\n- C = 10 × Rp2.000.000 = Rp20.000.000 → Q = Rp20.000.000\n- B = 12 × Rp2.000.000 = Rp24.000.000 → R = Rp24.000.000 - Rp3.000.000 = Rp21.000.000\nKarena Rp20.000.000 < Rp21.000.000 = Rp21.000.000, maka Q < P = R.",
    "tip": "Gabungkan dua perbandingan bertingkat dengan menyamakan nilai variabel penghubungnya menggunakan KPK terlebih dahulu."
  },
  {
    "id": "tiu-pk-208",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "mudah",
    "prompt": "Perhatikan tiga bangun datar berikut:\n- P adalah keliling persegi yang memiliki luas 144 cm².\n- Q adalah keliling persegi panjang berukuran panjang 15 cm dan lebar 9 cm.\n- R adalah keliling segitiga sama sisi yang panjang sisinya 17 cm.\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "R < P = Q",
      "P = Q < R",
      "Q < P < R",
      "P = R < Q"
    ],
    "answer": "C",
    "explanation": "Hitung keliling ketiga bangun datar tersebut:\n- P: sisi persegi s = √144 = 12 cm, sehingga keliling P = 4 × 12 = 48 cm\n- Q: keliling persegi panjang = 2 × (15 + 9) = 2 × 24 = 48 cm\n- R: keliling segitiga sama sisi = 3 × 17 = 51 cm\nKarena 48 = 48 < 51, maka hubungan yang tepat adalah P = Q < R.",
    "tip": "Pada bangun persegi yang diketahui luasnya, cari panjang sisi melalui akar luasnya sebelum mengalikan dengan 4."
  },
  {
    "id": "tiu-pk-209",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Diketahui tiga bilangan real X, Y, dan Z memenuhi sistem persamaan berikut:\nX + Y = 28\nY + Z = 37\nX + Z = 31\nManakah hubungan yang tepat antara kuantitas X, Y, dan Z?",
    "options": [
      "Z < Y < X",
      "X < Z < Y",
      "Y < X < Z",
      "X < Y < Z",
      "Y < Z < X"
    ],
    "answer": "D",
    "explanation": "Jumlahkan ketiga persamaan:\n2(X + Y + Z) = 28 + 37 + 31 = 96 → X + Y + Z = 48.\nSubstitusikan setiap persamaan untuk memperoleh nilai masing-masing:\n- Z = 48 - (X + Y) = 48 - 28 = 20\n- X = 48 - (Y + Z) = 48 - 37 = 11\n- Y = 48 - (X + Z) = 48 - 31 = 17\n(Atau cara cepat: kurangkan dua persamaan yang berbagi satu variabel, misal (Y + Z) - (X + Z) = 6 → Y > X, dan (X + Z) - (X + Y) = 3 → Z > Y). Jadi, X < Y < Z.",
    "tip": "Untuk sistem simetris penjumlahan berpasangan, Anda bisa langsung mengurangkan dua persamaan yang memiliki variabel sama untuk mengetahui mana yang lebih besar."
  },
  {
    "id": "tiu-pk-210",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Perhatikan tiga bangun datar berikut (gunakan π = 22/7):\n- P adalah luas lingkaran berjari-jari 7 cm.\n- Q adalah luas trapesium dengan sisi sejajar 14 cm dan 20 cm serta tinggi 9 cm.\n- R adalah luas belah ketupat dengan panjang diagonal 16 cm dan 19 cm.\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "Q < R < P",
      "R < P < Q",
      "P < R < Q",
      "R < Q < P"
    ],
    "answer": "E",
    "explanation": "Hitung luas masing-masing bangun datar:\n- P = π × r² = (22/7) × 7 × 7 = 22 × 7 = 154 cm²\n- Q = 1/2 × (a + b) × t = 1/2 × (14 + 20) × 9 = 17 × 9 = 153 cm²\n- R = 1/2 × d₁ × d₂ = 1/2 × 16 × 19 = 8 × 19 = 152 cm²\nKarena 152 < 153 < 154, maka hubungan yang tepat adalah R < Q < P.",
    "tip": "Pastikan faktor 1/2 pada rumus luas trapesium dan belah ketupat tidak tertinggal, lalu bagi bilangan genapnya terlebih dahulu agar hitungan tetap ringan."
  },
  {
    "id": "tiu-pk-211",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Diketahui tiga bilangan positif a, b, dan c memenuhi hubungan 2a = 3b dan 4b = 5c. Jika P = a, Q = b, dan R = c, manakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "R < Q < P",
      "P < Q < R",
      "Q < R < P",
      "R < P < Q",
      "P < R < Q"
    ],
    "answer": "A",
    "explanation": "Ubah kedua persamaan ke bentuk rasio:\n- 2a = 3b → a : b = 3 : 2 = 15 : 10\n- 4b = 5c → b : c = 5 : 4 = 10 : 8\nDiperoleh perbandingan a : b : c = 15 : 10 : 8. Karena a, b, dan c bilangan positif, dapat dimisalkan a = 15k, b = 10k, c = 8k dengan k > 0. Karena 8k < 10k < 15k, maka c < b < a atau R < Q < P.",
    "tip": "Hati-hati saat mengubah ma = nb menjadi rasio: a : b = n : m (koefisien saling tukar posisi), bukan m : n."
  },
  {
    "id": "tiu-pk-212",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Diketahui tiga bilangan real P, Q, dan R memenuhi sistem persamaan linear berikut:\n2P + Q = 36\nQ + 3R = 50\nP + Q + R = 37\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "P < R < Q",
      "R < P < Q",
      "Q < R < P",
      "R < Q < P"
    ],
    "answer": "B",
    "explanation": "Eliminasi Q untuk mencari nilai P, Q, dan R:\n1) Dari persamaan (1): Q = 36 - 2P.\n2) Substitusikan ke persamaan (3): P + (36 - 2P) + R = 37 → R - P = 1 → R = P + 1.\n3) Substitusikan Q dan R ke persamaan (2): (36 - 2P) + 3(P + 1) = 50 → 39 + P = 50 → P = 11.\n4) Diperoleh R = 11 + 1 = 12 dan Q = 36 - 2(11) = 14.\nPengecekan: P + Q + R = 11 + 14 + 12 = 37 (benar). Karena 11 < 12 < 14, maka P < R < Q.",
    "tip": "Nyatakan dua variabel lain dalam satu variabel yang paling sering muncul agar sistem tiga persamaan cepat tereduksi menjadi satu variabel."
  },
  {
    "id": "tiu-pk-213",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Perhatikan tiga wadah bangun ruang berikut (gunakan π = 22/7):\n- P adalah volume kubus dengan panjang rusuk 12 cm.\n- Q adalah volume tabung dengan jari-jari alas 7 cm dan tinggi 11 cm.\n- R adalah volume balok berukuran 16 cm × 12 cm × 9 cm.\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "P = R < Q",
      "Q < P = R",
      "Q < R < P",
      "R < Q < P"
    ],
    "answer": "C",
    "explanation": "Hitung volume masing-masing bangun ruang:\n- P = s³ = 12 × 12 × 12 = 1.728 cm³\n- Q = π × r² × t = (22/7) × 7 × 7 × 11 = 154 × 11 = 1.694 cm³\n- R = p × l × t = 16 × 12 × 9 = 192 × 9 = 1.728 cm³ (atau 16 × 9 = 144 = 12², sehingga 144 × 12 = 12³ = 1.728 cm³)\nKarena 1.694 < 1.728 = 1.728, maka hubungan yang tepat adalah Q < P = R.",
    "tip": "Gunakan faktorisasi sederhana (seperti 16 × 9 = 144 = 12²) untuk mendeteksi kesamaan volume kubus dan balok secara instan."
  },
  {
    "id": "tiu-pk-214",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Diketahui bilangan positif x, y, dan z memenuhi perbandingan x : y = 2 : 3 dan y : z = 4 : 5. Didefinisikan:\nP = (x + y) / z\nQ = (y + z) / (2x)\nR = (x + z) / y\nManakah hubungan yang tepat antara kuantitas P, Q, dan R?",
    "options": [
      "Q < P < R",
      "P < R < Q",
      "R < Q < P",
      "P < Q < R",
      "R < P < Q"
    ],
    "answer": "D",
    "explanation": "Gabungkan rasio dengan menyamakan y (KPK dari 3 dan 4 adalah 12):\n- x : y = 2 : 3 = 8 : 12\n- y : z = 4 : 5 = 12 : 15\nSehingga x = 8k, y = 12k, z = 15k (k > 0). Karena setiap pecahan homogen derajat nol, faktor k saling meniadakan:\n- P = (8 + 12) / 15 = 20/15 = 4/3 = 64/48\n- Q = (12 + 15) / (2 × 8) = 27/16 = 81/48\n- R = (8 + 15) / 12 = 23/12 = 92/48\nKarena 64/48 < 81/48 < 92/48, maka hubungan yang tepat adalah P < Q < R.",
    "tip": "Untuk bentuk pecahan rasio yang setiap sukunya berderajat sama, cukup substitusikan langsung angka perbandingan terkecilnya (k = 1)."
  },
  {
    "id": "tiu-pk-215",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Diketahui bilangan real x memenuhi syarat 0 < x < 1. Didefinisikan tiga kuantitas berikut:\nP = x²\nQ = x\nR = √x\nManakah hubungan yang selalu benar antara kuantitas P, Q, dan R?",
    "options": [
      "R < Q < P",
      "Q < P < R",
      "P < R < Q",
      "Hubungan antara P, Q, dan R tidak dapat ditentukan",
      "P < Q < R"
    ],
    "answer": "E",
    "explanation": "Untuk setiap bilangan real di antara 0 dan 1, operasi pemangkatan lebih tinggi justru memperkecil nilai, sedangkan penarikan akar memperbesar nilai:\n- Karena 0 < x < 1, kalikan kedua sisi x < 1 dengan x (> 0) diperoleh x² < x (P < Q).\n- Karena 0 < √x < 1, kalikan kedua sisi √x < 1 dengan √x (> 0) diperoleh x < √x (Q < R).\nUji contoh x = 0,25: P = 0,0625; Q = 0,25; R = 0,5. Jadi, P < Q < R selalu berlaku.",
    "tip": "Uji dengan bilangan pecahan kuadrat sempurna seperti x = 1/4 untuk segera melihat perilaku pangkat dan akar pada interval (0, 1)."
  },
  {
    "id": "tiu-pk-216",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sedang",
    "prompt": "Untuk sembarang bilangan real a, didefinisikan tiga kuantitas berikut:\nP = 3a - 5\nQ = 3a + 2\nR = 3a + 9\nManakah hubungan persamaan linear yang selalu benar untuk setiap bilangan real a?",
    "options": [
      "P + R = 2Q",
      "P + Q = 2R",
      "Q + R = 2P",
      "P + Q + R = 0",
      "Hubungan linear antara P, Q, dan R tidak dapat ditentukan"
    ],
    "answer": "A",
    "explanation": "Perhatikan selisih antar suku:\n- Q - P = (3a + 2) - (3a - 5) = 7\n- R - Q = (3a + 9) - (3a + 2) = 7\nKarena Q - P = R - Q, maka P, Q, dan R membentuk barisan aritmetika dengan Q sebagai suku tengah sehingga P + R = 2Q. Verifikasi langsung: P + R = (3a - 5) + (3a + 9) = 6a + 4 = 2(3a + 2) = 2Q, berlaku untuk setiap bilangan real a.",
    "tip": "Cek apakah selisih antara P ke Q sama dengan selisih dari Q ke R; jika sama, maka tiga kuantitas membentuk barisan aritmetika."
  },
  {
    "id": "tiu-pk-217",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Diketahui bilangan real x memenuhi syarat x > 0. Didefinisikan tiga kuantitas berikut:\nP = x²\nQ = 2x\nR = x + 3\nManakah hubungan urutan yang selalu berlaku untuk setiap x > 0?",
    "options": [
      "P < Q < R",
      "Hubungan urutan antara P, Q, dan R tidak dapat ditentukan secara tunggal",
      "R < Q < P",
      "Q < P < R",
      "P < R < Q"
    ],
    "answer": "B",
    "explanation": "Uji beberapa nilai x yang memenuhi syarat x > 0:\n- Jika x = 1: P = 1, Q = 2, R = 4 → diperoleh P < Q < R.\n- Jika x = 2: P = 4, Q = 4, R = 5 → diperoleh P = Q < R.\n- Jika x = 4: P = 16, Q = 8, R = 7 → diperoleh R < Q < P.\nKarena urutan ketiga kuantitas berubah-ubah bergantung pada nilai x > 0 yang dipilih, maka tidak ada satu pun hubungan urutan tunggal yang selalu berlaku.",
    "tip": "Saat membandingkan fungsi kuadrat dan linear pada domain terbuka seperti x > 0, uji satu nilai kecil (misal x = 1) dan satu nilai besar (misal x = 4 atau 10) untuk memeriksa apakah urutannya berubah."
  },
  {
    "id": "tiu-pk-218",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Diketahui bilangan real x memenuhi syarat x < -1. Didefinisikan tiga kuantitas berikut:\nP = x³\nQ = x\nR = 1/x\nManakah hubungan yang selalu benar antara kuantitas P, Q, dan R?",
    "options": [
      "R < Q < P",
      "Q < P < R",
      "P < Q < R",
      "P < R < Q",
      "Hubungan antara P, Q, dan R tidak dapat ditentukan"
    ],
    "answer": "C",
    "explanation": "Analisis tanda dan besar nilai untuk setiap x < -1:\n- Karena x < -1, maka x² > 1. Mengalikan kedua ruas dengan x (bernilai negatif) membalik tanda pertidaksamaan sehingga x³ < x, yaitu P < Q.\n- Karena x < -1, maka kebalikannya berada pada rentang -1 < 1/x < 0. Padahal Q = x < -1, sehingga pasti Q < R.\nUji contoh x = -2: P = -8, Q = -2, R = -0,5 → -8 < -2 < -0,5. Jadi, P < Q < R selalu benar.",
    "tip": "Pada bilangan negatif, semakin besar nilai mutlaknya maka nilainya semakin kecil; perhatikan juga bahwa kebalikan bilangan di bawah -1 selalu berada di antara -1 dan 0."
  },
  {
    "id": "tiu-pk-219",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Diketahui a dan b adalah dua bilangan real positif dengan syarat a > b > 0. Didefinisikan tiga kuantitas berikut:\nP = (a + b) / 2\nQ = √(ab)\nR = 2ab / (a + b)\nManakah hubungan yang selalu benar antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "Q < R < P",
      "R < P < Q",
      "R < Q < P",
      "Hubungan antara P, Q, dan R tidak dapat ditentukan"
    ],
    "answer": "D",
    "explanation": "P, Q, dan R berturut-turut merupakan rata-rata aritmetika (AM), geometrik (GM), dan harmonis (HM) dari dua bilangan positif berbeda a > b > 0:\n- P - Q = (a + b - 2√(ab)) / 2 = (√a - √b)² / 2 > 0 (karena a ≠ b), sehingga P > Q.\n- Q - R = √(ab) - 2ab/(a + b) = √(ab) · (a + b - 2√(ab)) / (a + b) = √(ab)(√a - √b)² / (a + b) > 0, sehingga Q > R.\nUji contoh a = 9 dan b = 4: P = 6,5; Q = 6; R = 72/13 ≈ 5,54. Jadi, R < Q < P selalu benar.",
    "tip": "Kenali tiga bentuk klasik rata-rata (aritmetika, geometrik, dan harmonis) untuk dua bilangan positif berbeda, atau uji dengan pasangan kuadrat sempurna seperti a = 9 dan b = 4."
  },
  {
    "id": "tiu-pk-220",
    "subPattern": "perbandingan-tiga-kuantitas",
    "difficulty": "sulit",
    "prompt": "Diketahui tiga bilangan real a, b, dan c memenuhi a + b + c = 18 dan a > b > c. Didefinisikan tiga kuantitas berikut:\nP = a + c\nQ = 2b\nR = 12\nManakah hubungan urutan yang selalu berlaku antara kuantitas P, Q, dan R?",
    "options": [
      "P < Q < R",
      "Q < R < P",
      "P = Q = R",
      "P < R < Q",
      "Hubungan urutan antara P, Q, dan R tidak dapat ditentukan"
    ],
    "answer": "E",
    "explanation": "Jangan mengasumsikan bahwa a, b, dan c harus berjarak sama sehingga b = 6. Uji beberapa tripel (a, b, c) yang memenuhi a + b + c = 18 dan a > b > c:\n- Kasus 1: (a, b, c) = (8, 6, 4) → P = 8 + 4 = 12, Q = 2(6) = 12, R = 12 → diperoleh P = Q = R.\n- Kasus 2: (a, b, c) = (9, 7, 2) → P = 9 + 2 = 11, Q = 2(7) = 14, R = 12 → diperoleh P < R < Q.\n- Kasus 3: (a, b, c) = (11, 5, 2) → P = 11 + 2 = 13, Q = 2(5) = 10, R = 12 → diperoleh Q < R < P.\nKarena posisi P dan Q terhadap R = 12 dapat lebih kecil, sama dengan, maupun lebih besar, hubungan urutan antara P, Q, dan R tidak dapat ditentukan secara tunggal.",
    "tip": "Syarat a > b > c dengan jumlah tetap tidak mengunci nilai tengah b agar sama dengan rata-rata; uji contoh dengan distribusi tidak simetris."
  }
];
