import type { QuestionDraft } from "@/modules/question-bank/domain/question";

export const penalaranInduktifBatch2Drafts: readonly QuestionDraft[] = [
  {
    "id": "tiu-ind-021",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "mudah",
    "prompt": "Evaluasi program pemasangan Lampu Penerangan Jalan Umum Tenaga Surya (PJUTS) di empat wilayah perdesaan menunjukkan hasil seragam. Di Desa Nglanggeran (Gunungkidul), jam operasional warung warga bertambah hingga pukul 21.00 dan insiden lalu lintas malam turun 30%. Di Desa Baumata (Kupang), kecelakaan kendaraan pada ruas jalan utama malam hari berkurang drastis. Sementara itu, Desa Maria (Bima) dan Desa Kete Kesu (Toraja Utara) mencatat peningkatan aktivitas sosial serta rasa aman warga saat beraktivitas selepas petang.\nSimpulan induktif yang paling tepat berdasarkan fakta-fakta tersebut adalah ...",
    "options": [
      "Seluruh jalan desa di Indonesia dipastikan bebas dari kecelakaan lalu lintas setelah dipasangi lampu tenaga surya",
      "Pembangunan jaringan listrik kabel negara tidak lagi diperlukan di seluruh kawasan perdesaan",
      "Pemasangan penerangan jalan tenaga surya di wilayah perdesaan cenderung meningkatkan keamanan dan memperpanjang aktivitas ekonomi serta sosial warga pada malam hari",
      "Pendapatan seluruh pemilik warung di Desa Nglanggeran meningkat dua kali lipat dibandingkan tiga desa lainnya",
      "Rasa aman warga pada malam hari hanya dapat dicapai melalui penggunaan energi surya dan tidak bisa dengan sumber listrik lain"
    ],
    "answer": "C",
    "explanation": "Keempat kasus desa memperlihatkan pola konsisten: hadirnya PJUTS beriringan dengan turunnya insiden lalu lintas malam, meningkatnya rasa aman, serta meluasnya aktivitas sosial dan ekonomi warga di malam hari. Generalisasi induktif yang tepat merangkum pola tersebut secara proporsional menggunakan kata moderat \"cenderung\", tanpa over-generalization ekstrem, angka pendapatan karangan, atau klaim penyebab tunggal.",
    "tip": "Pada soal generalisasi fakta, pilih simpulan moderat yang merangkum benang merah seluruh contoh tanpa memakai kata absolut seperti 'pasti', 'semua', atau 'hanya'."
  },
  {
    "id": "tiu-ind-022",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "mudah",
    "prompt": "Selama semester pertama 2026, program skrining kesehatan keliling berupa pemeriksaan tekanan darah dan gula darah gratis digelar di empat titik keramaian. Di Pasar Johar, 18% pedagang yang diperiksa baru menyadari mengidap hipertensi tahap awal dan segera dirujuk ke puskesmas. Di Terminal Tirtonadi, 22% pengemudi angkutan umum terdeteksi memiliki kadar gula darah di atas ambang normal. Temuan serupa muncul di Pelabuhan Paotere dan Kawasan Industri Cikarang yang masing-masing menjaring ratusan pekerja berisiko tinggi sebelum muncul gejala berat.\nSimpulan yang paling didukung oleh rangkaian fakta tersebut adalah ...",
    "options": [
      "Layanan skrining kesehatan jemput bola di ruang publik berpotensi mempercepat deteksi dini faktor risiko penyakit tidak menular pada kelompok pekerja",
      "Seluruh pedagang pasar dan pengemudi angkutan umum di Indonesia dipastikan mengidap hipertensi atau diabetes",
      "Puskesmas dan rumah sakit konvensional sudah tidak efektif lagi dalam menangani penyakit tidak menular",
      "Pekerja di Terminal Tirtonadi memiliki pola makan yang jauh lebih buruk dibandingkan pekerja di Kawasan Industri Cikarang",
      "Pemeriksaan tekanan darah gratis secara otomatis menyembuhkan penyakit kronis tanpa memerlukan pengobatan lanjutan"
    ],
    "answer": "A",
    "explanation": "Empat lokasi berbeda (pasar, terminal, pelabuhan, kawasan industri) menunjukkan pola yang sama: pemeriksaan jemput bola berhasil menemukan banyak pekerja dengan hipertensi atau gula darah tinggi pada tahap awal sebelum komplikasi. Generalisasi yang akurat dan terukur menekankan potensi percepatan deteksi dini, bukan menyimpulkan penyembuhan otomatis atau melampaui populasi uji.",
    "tip": "Pastikan kata kerja pada simpulan (misalnya 'mendeteksi' vs 'menyembuhkan') tetap setia pada cakupan bukti yang diberikan."
  },
  {
    "id": "tiu-ind-023",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "mudah",
    "prompt": "Laporan inspektorat pada empat pemerintah kabupaten mencatat dampak penerapan e-katalog lokal untuk pengadaan alat tulis kantor dan jasa konsumsi rapat. Kabupaten Banyuwangi memangkas selisih harga beli terhadap harga pasar sebesar 14% dan mempercepat verifikasi tagihan dari 12 hari menjadi 5 hari. Kabupaten Kulon Progo menghemat 11% anggaran operasional serupa, Kabupaten Gianyar mempercepat pencairan pembayaran UMKM penyedia hingga separuh waktu sebelumnya, dan Kabupaten Pinrang menurunkan temuan selisih harga pengadaan sebesar 16%.\nGeneralisasi induktif yang paling tepat dari data tersebut adalah ...",
    "options": [
      "Seluruh penyimpangan anggaran di tingkat pemerintah daerah pasti hilang sepenuhnya sejak e-katalog lokal diluncurkan",
      "Kabupaten Pinrang merupakan daerah dengan tata kelola keuangan paling bersih di seluruh Indonesia",
      "Semua proyek infrastruktur berskala besar sebaiknya langsung dialihkan ke skema pengadaan jasa konsumsi rapat",
      "UMKM lokal tidak lagi membutuhkan modal kerja karena seluruh tagihan dibayar di muka pada hari pemesanan",
      "Pemanfaatan e-katalog lokal dalam pengadaan barang dan jasa rutin cenderung meningkatkan efisiensi harga serta mempercepat proses administrasi pembayaran"
    ],
    "answer": "E",
    "explanation": "Keempat kabupaten menunjukkan pola ganda yang seragam: efisiensi selisih harga/anggaran (11%–16%) dan percepatan proses verifikasi atau pembayaran pada pengadaan rutin (alat tulis dan konsumsi). Simpulan yang tepat merangkum kedua dimensi tersebut secara proporsional tanpa klaim absolut atau melompat ke jenis pengadaan di luar teks.",
    "tip": "Cek apakah semua contoh memuat lebih dari satu manfaat bersama, lalu pilih simpulan yang merangkumnya secara wajar dalam domain yang sama."
  },
  {
    "id": "tiu-ind-024",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "sedang",
    "prompt": "Kajian ekosistem pesisir selama tiga tahun memantau empat wilayah yang menjalankan rehabilitasi hutan mangrove berbasis kelompok masyarakat. Di pesisir Demak, laju abrasi garis pantai melambat 35% dan hasil tangkapan kepiting bakau nelayan naik 28%. Di Brebes, tinggi gelombang pasang yang masuk ke tambak berkurang signifikan disertai tumbuhnya populasi udang alami. Pola serupa tercatat di Indramayu yang menekan kerusakan tanggul tambak serta di Bengkalis yang melaporkan peningkatan tangkapan ikan belanak di sekitar sabuk hijau mangrove.\nSimpulan induktif yang paling logis dari temuan di atas adalah ...",
    "options": [
      "Penanaman mangrove secara permanen menghentikan kenaikan permukaan air laut global di seluruh samudra",
      "Rehabilitasi hutan mangrove berbasis masyarakat berpotensi memberikan manfaat ganda berupa perlindungan fisik pesisir dan pemulihan produktivitas sumber daya perikanan lokal",
      "Seluruh petambak di Indonesia yang mengalami gagal panen dipastikan disebabkan oleh ketiadaan tanaman mangrove di sekitar tambaknya",
      "Nelayan di Kabupaten Demak memperoleh pendapatan tertinggi dibandingkan nelayan di Brebes, Indramayu, dan Bengkalis",
      "Pembangunan pemecah ombak beton di kawasan pelabuhan besar harus dibongkar dan diganti seluruhnya dengan bibit mangrove"
    ],
    "answer": "B",
    "explanation": "Keempat lokasi menunjukkan dua pola dampak yang berjalan beriringan: fungsi ekologis-fisik (meredam abrasi, gelombang pasang, dan kerusakan tanggul) serta fungsi ekonomi-hayati (meningkatnya tangkapan kepiting, udang, dan ikan). Simpulan yang tepat menangkap manfaat ganda tersebut secara proporsional tanpa melompat ke skala permukaan laut global atau kebijakan ekstrem.",
    "tip": "Perhatikan dua kelompok bukti yang terus berulang di setiap contoh—sering kali simpulan terbaik merangkai keduanya secara seimbang."
  },
  {
    "id": "tiu-ind-025",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "sedang",
    "prompt": "Selama tahun 2025, empat simpul transportasi publik—Stasiun Gambir, Stasiun Tugu Yogyakarta, Bandara Sultan Hasanuddin, dan Pelabuhan Tanjung Perak—memberikan pelatihan bahasa isyarat dasar (BISINDO) bagi petugas layanan informasi dan keamanan. Enam bulan setelah pelatihan, survei komunitas penyandang disabilitas rungu di keempat lokasi mencatat kenaikan skor kemandirian akses informasi sebesar 24% hingga 31%, serta penurunan tajam jumlah penumpang tuli yang tertinggal jadwal keberangkatan akibat miskomunikasi di loket.\nSimpulan induktif yang paling tepat berdasarkan data tersebut adalah ...",
    "options": [
      "Seluruh penumpang penyandang disabilitas tidak lagi memerlukan papan informasi visual maupun teks berjalan di stasiun dan bandara",
      "Petugas transportasi yang belum mengikuti pelatihan bahasa isyarat terbukti tidak peduli terhadap keselamatan penumpang",
      "Keterlambatan jadwal keberangkatan kereta api dan pesawat di Indonesia selama ini terutama disebabkan oleh kendala komunikasi di loket",
      "Pembekalan keterampilan bahasa isyarat dasar bagi petugas garis depan cenderung meningkatkan aksesibilitas layanan dan kemandirian mobilitas penumpang disabilitas rungu",
      "Dalam waktu satu tahun, seluruh penumpang di Indonesia wajib menguasai bahasa isyarat agar tidak terjadi miskomunikasi di ruang publik"
    ],
    "answer": "D",
    "explanation": "Data dari empat simpul transportasi berbeda menunjukkan konsistensi: pelatihan BISINDO bagi petugas garis depan beriringan dengan naiknya skor kemandirian akses informasi (24%–31%) dan turunnya miskomunikasi jadwal bagi penumpang tuli. Generalisasi yang tepat merangkum peningkatan kemandirian akses dan kelancaran komunikasi tersebut tanpa menghapus kebutuhan fasilitas visual atau membuat kewajiban tidak realistis.",
    "tip": "Jaga agar subjek dan sasaran dalam simpulan tidak melebar ke kelompok atau masalah lain yang tidak didukung fakta."
  },
  {
    "id": "tiu-ind-026",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "sedang",
    "prompt": "Studi rantai pasok komoditas perkebunan mengamati petani kopi rakyat di empat sentra produksi: Dataran Tinggi Gayo, Bajawa, Kintamani, dan Toraja. Petani yang tergabung dalam koperasi pengolahan dan pemasaran bersama mampu menyortir biji kopi sesuai standar mutu dan memperoleh harga jual 20%–27% lebih tinggi dibandingkan petani di wilayah yang sama yang menjual gabah kopi secara perorangan kepada pengepul harian. Selain itu, koperasi di keempat sentra tersebut lebih konsisten memenuhi kontrak pasokan berkala dengan penyangrai kopi nasional.\nGeneralisasi yang paling didukung oleh bukti empiris tersebut adalah ...",
    "options": [
      "Pengorganisasian petani kopi melalui koperasi pemasaran dan standardisasi mutu cenderung memperkuat posisi tawar harga serta keandalan pasokan dibanding penjualan individual",
      "Semua pengepul harian di sektor pertanian terbukti selalu merugikan petani sehingga harus dilarang beroperasi di seluruh wilayah",
      "Kopi yang berasal dari Dataran Tinggi Gayo memiliki cita rasa paling unggul dibandingkan kopi dari tiga sentra lainnya",
      "Petani yang bergabung dalam koperasi dipastikan tidak akan pernah menghadapi risiko gagal panen akibat perubahan cuaca",
      "Harga jual kopi di tingkat konsumen kedai kopi pasti turun 25% apabila seluruh petani membentuk koperasi bersama"
    ],
    "answer": "A",
    "explanation": "Keempat sentra kopi memperlihatkan pola serupa: konsolidasi petani dalam koperasi yang menerapkan sortasi standar mutu berkaitan erat dengan harga jual lebih tinggi (20%–27%) dan konsistensi pemenuhan kontrak pasokan. Simpulan yang tepat merangkum korelasi kelembagaan dan standar mutu tersebut tanpa larangan ekstrem atau asumsi harga konsumen di luar teks.",
    "tip": "Fokus pada mekanisme bersama yang muncul di semua kasus pembanding, bukan pada opini normatif atau variabel baru di hilir."
  },
  {
    "id": "tiu-ind-027",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "sedang",
    "prompt": "Empat perusahaan daerah air minum (PDAM) di Kota Malang, Kota Balikpapan, Kabupaten Badung, dan Kota Surakarta memasang sensor tekanan pipa dan meteran pintar (smart meter) di zona distribusi utama pada awal 2025. Dalam evaluasi 12 bulan, tingkat kehilangan air (non-revenue water) turun 13% di Malang, 11% di Balikpapan, 15% di Badung, dan 12% di Surakarta karena kebocoran bawah tanah dapat terdeteksi dalam hitungan jam, bukan berminggu-minggu seperti pemantauan manual.\nSimpulan induktif yang paling akurat berdasarkan temuan tersebut adalah ...",
    "options": [
      "Tarif air bersih bagi seluruh pelanggan rumah tangga di keempat daerah tersebut dipastikan turun lebih dari 15% pada tahun berikutnya",
      "Pemantauan berbasis sensor dan meteran pintar berhasil menghapus seluruh kebocoran pipa air hingga angka nol persen",
      "Petugas lapangan PDAM tidak lagi dibutuhkan sejak sistem sensor tekanan pipa mulai dioperasikan",
      "Penerapan teknologi pemantauan kebocoran berbasis sensor cenderung mempercepat deteksi gangguan pipa dan menurunkan tingkat kehilangan air pada jaringan distribusi",
      "Kabupaten Badung memiliki jaringan pipa distribusi yang paling baru dibandingkan tiga kota lainnya"
    ],
    "answer": "D",
    "explanation": "Keempat PDAM mencatat penurunan non-revenue water secara konsisten (11%–15%) berkat deteksi kebocoran yang jauh lebih cepat (hitungan jam dibanding mingguan). Generalisasi yang tepat merangkum efektivitas pemantauan tekanan digital dalam menekan kebocoran tanpa mengklaim angka nol persen atau penurunan tarif yang tidak dibahas.",
    "tip": "Eliminasi opsi yang melompat ke akibat lanjutan yang belum teruji (seperti tarif atau PHK petugas) dan pilih opsi yang setia pada metrik data."
  },
  {
    "id": "tiu-ind-028",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "sulit",
    "prompt": "Evaluasi program pengurangan susut pascapanen hortikultura di empat sentra produksi cabai dan tomat menemukan pola menarik. Di Kabupaten Garut dan Kabupaten Karo, pembangunan gudang pendingin (cold storage) yang dipadukan dengan penjadwalan truk angkut rutin ke pasar induk berhasil menekan susut pascapanen dari 28% menjadi 9%–11%. Sebaliknya, di Kabupaten Magelang dan Kabupaten Enrekang, gudang pendingin berkapasitas sama yang beroperasi tanpa sistem penjadwalan distribusi teratur masih mencatat tingkat susut pascapanen sebesar 21%–24% karena panen menumpuk menunggu pembeli.\nSimpulan induktif yang paling tepat berdasarkan perbandingan keempat kasus tersebut adalah ...",
    "options": [
      "Pembangunan gudang pendingin tidak memberikan manfaat sama sekali bagi petani cabai dan tomat di wilayah pegunungan",
      "Susut pascapanen di Magelang dan Enrekang terutama disebabkan oleh kualitas benih cabai dan tomat yang lebih rendah",
      "Infrastruktur penyimpanan dingin cenderung optimal menekan susut pascapanen hortikultura apabila ditopang oleh manajemen jadwal distribusi yang teratur",
      "Setiap daerah yang memiliki truk angkut rutin tidak memerlukan gudang pendingin untuk menjaga kesegaran hasil panen",
      "Kapasitas gudang pendingin di Garut dan Karo pasti jauh lebih besar dibandingkan kapasitas gudang di Magelang dan Enrekang"
    ],
    "answer": "C",
    "explanation": "Data menyajikan perbandingan terkontrol antara dua pasang sentra dengan kapasitas gudang pendingin yang sama: Garut & Karo (gudang pendingin + jadwal distribusi rutin -> susut turun ke 9%–11%) vs Magelang & Enrekang (gudang pendingin tanpa jadwal distribusi teratur -> susut tetap 21%–24%). Variabel pembeda kuncinya adalah sinergi infrastruktur penyimpanan dengan manajemen jadwal distribusi.",
    "tip": "Ketika soal membandingkan dua kelompok dengan hasil kontras, cari elemen pembeda yang hadir di kelompok berhasil tetapi absen di kelompok kurang berhasil."
  },
  {
    "id": "tiu-ind-029",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "sulit",
    "prompt": "Empat perguruan tinggi negeri mengevaluasi program inkubasi wirausaha mahasiswa selama dua tahun. Pada dua kampus yang menggabungkan hibah modal awal Rp25 juta dengan pendampingan mentor bisnis bulanan selama 12 bulan, sebanyak 68% hingga 74% rintisan usaha masih aktif beroperasi dan mencatat arus kas positif pada tahun kedua. Sementara itu, pada dua kampus lain yang menyalurkan hibah modal Rp25 juta tanpa pendampingan mentor berkala, hanya 21% hingga 25% usaha yang masih bertahan pada tahun kedua.\nGeneralisasi induktif yang paling tajam dari hasil evaluasi tersebut adalah ...",
    "options": [
      "Mahasiswa yang menerima hibah modal tanpa mentor pasti menggunakan dana hibah tersebut untuk keperluan pribadi",
      "Besaran hibah modal Rp25 juta terbukti terlalu kecil sehingga tidak mungkin menghasilkan usaha yang bertahan di kampus mana pun",
      "Pendampingan mentor bisnis saja tanpa modal awal apa pun sudah cukup menjamin lebih dari 70% usaha mahasiswa pasti sukses",
      "Kegagalan rintisan usaha di dua kampus kedua semata-mata disebabkan oleh kurangnya minat belajar mahasiswa di kampus tersebut",
      "Keberlanjutan rintisan usaha dalam program inkubasi cenderung jauh lebih tinggi ketika dukungan modal awal disertai pendampingan bisnis berkelanjutan"
    ],
    "answer": "E",
    "explanation": "Dengan besaran modal awal yang identik (Rp25 juta), perbedaan tingkat keberlanjutan usaha pada tahun kedua sangat tajam (68%–74% dibanding 21%–25%) antara kelompok dengan pendampingan mentor berkala dan kelompok tanpa pendampingan. Maka, generalisasi yang paling tepat adalah pentingnya kombinasi dukungan modal dan pendampingan berkelanjutan.",
    "tip": "Jangan membuang variabel yang tetap hadir di kelompok berhasil; rumuskan simpulan yang menangkap efek sinergi dari variabel pembeda."
  },
  {
    "id": "tiu-ind-030",
    "subPattern": "generalisasi-pola-dan-fakta",
    "difficulty": "sulit",
    "prompt": "Badan penanggulangan bencana mengevaluasi empat kabupaten rawan banjir bandang yang sama-sama telah memasang sensor tinggi muka air di hulu dan sirene peringatan di desa. Di Kabupaten A, B, dan C—yang rutin menggelar simulasi jalur evakuasi warga setiap tahun—ketika banjir bandang datang pada malam hari, warga berhasil mengungsi dalam 20 menit dengan nol korban jiwa. Di Kabupaten D—yang memasang perangkat sensor dan sirene identik tetapi tidak pernah mengadakan simulasi warga—sirene yang berbunyi justru memicu kebingungan rute sehingga evakuasi terlambat dan timbul korban luka.\nPrinsip umum induktif yang paling tepat ditarik dari keempat kasus tersebut adalah ...",
    "options": [
      "Teknologi sensor hulu dan sirene peringatan dini tidak lagi relevan untuk mitigasi banjir bandang di daerah rawan",
      "Efektivitas sistem peringatan dini bencana cenderung bergantung tidak hanya pada ketersediaan perangkat teknologi, tetapi juga pada kesiapsiagaan warga melalui latihan berkala",
      "Banjir bandang yang melanda Kabupaten D pasti memiliki debit air jauh lebih besar dibandingkan banjir di Kabupaten A, B, dan C",
      "Simulasi evakuasi warga dapat menggantikan sepenuhnya fungsi sensor tinggi muka air pada kejadian bencana malam hari",
      "Seluruh daerah yang melaksanakan simulasi evakuasi tahunan dipastikan tidak akan pernah mengalami kerusakan bangunan akibat banjir"
    ],
    "answer": "B",
    "explanation": "Keempat kabupaten memiliki perangkat keras yang identik (sensor hulu dan sirene), tetapi hasil keselamatan berbeda tajam antara tiga kabupaten yang rutin berlatih simulasi (evakuasi cepat 20 menit, nol korban) dan satu kabupaten tanpa simulasi (bingung rute, evakuasi terlambat). Artinya, perangkat teknologi harus dibarengi kesiapsiagaan manusia melalui latihan berkala.",
    "tip": "Perhatikan faktor yang sama di semua kasus dan faktor yang berbeda; prinsip umum yang kuat menjelaskan mengapa faktor teknologi saja tidak cukup."
  },
  {
    "id": "tiu-ind-031",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "mudah",
    "prompt": "Catatan operasional jaringan listrik di sebuah wilayah perkotaan selama empat tahun berturut-turut (2022–2025) memperlihatkan pola musiman yang konsisten: setiap memasuki puncak kemarau pada bulan September hingga Oktober, beban puncak listrik harian selalu naik 6% hingga 8% di atas rata-rata bulan lainnya akibat lonjakan pemakaian pendingin ruangan. Prakiraan cuaca nasional menyatakan suhu udara pada September–Oktober 2026 akan sama teriknya dengan empat tahun terakhir.\nPerkiraan yang paling berpeluang benar untuk periode September–Oktober 2026 adalah ...",
    "options": [
      "Konsumsi listrik rumah tangga di wilayah tersebut akan turun drastis karena warga mematikan seluruh peralatan elektronik",
      "Beban puncak listrik pasti meningkat tepat sebesar 7,0% pada setiap hari di bulan September dan Oktober",
      "Seluruh wilayah tersebut dipastikan mengalami pemadaman listrik total sepanjang dua bulan puncak kemarau",
      "Wilayah tersebut berpeluang besar kembali mengalami kenaikan beban puncak listrik harian di kisaran 6%–8% dibanding rata-rata bulan lain",
      "Penggunaan pendingin ruangan tidak lagi memengaruhi beban jaringan listrik mulai tahun 2026"
    ],
    "answer": "D",
    "explanation": "Tren historis empat tahun berturut-turut (6%–8% kenaikan saat puncak kemarau September–Oktober) yang didukung kondisi prakiraan suhu serupa mendukung prediksi probabilistik bahwa beban puncak listrik tahun ini berpeluang meningkat dalam rentang serupa, tanpa klaim deterministik (\"pasti tepat 7,0% setiap hari\") maupun spekulasi pemadaman total.",
    "tip": "Dalam prediksi induktif, pilih perkiraan yang sejalan dengan rentang tren historis dan menggunakan bahasa peluang, bukan angka tunggal yang kaku."
  },
  {
    "id": "tiu-ind-032",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "mudah",
    "prompt": "Data penjualan tiket kereta api antarkota selama periode 2021–2025 menunjukkan dua tren stabil: pertama, lonjakan permintaan selalu memuncak pada H-4 hingga H-2 menjelang libur panjang nasional; kedua, porsi pembelian tiket melalui aplikasi ponsel terus naik berturut-turut dari 52% (2021), 64% (2022), 75% (2023), 83% (2024), hingga 89% (2025).\nBerdasarkan tren tersebut, perkiraan yang paling masuk akal untuk musim libur panjang nasional tahun 2026 adalah ...",
    "options": [
      "Antrean pembelian tiket fisik di loket stasiun akan jauh melampaui transaksi melalui aplikasi ponsel",
      "Sebagian besar transaksi tiket pada periode puncak H-4 hingga H-2 kemungkinan besar kembali didominasi pembelian melalui aplikasi ponsel",
      "Tidak akan ada satu pun penumpang yang membeli tiket kereta api melalui loket stasiun atau mitra gerai ritel",
      "Permintaan tiket kereta api akan bergeser sepenuhnya ke hari H-10 sehingga periode H-4 hingga H-2 menjadi sepi",
      "Harga tiket kereta api antarkota pasti diturunkan sebesar 50% agar transaksi aplikasi mencapai 100%"
    ],
    "answer": "B",
    "explanation": "Tren persentase transaksi aplikasi ponsel yang naik konsisten hingga 89% serta pola puncak musiman H-4 hingga H-2 mendukung perkiraan probabilistik bahwa transaksi puncak tahun 2026 kemungkinan besar kembali didominasi aplikasi ponsel, tanpa klaim mutlak bahwa tidak ada satu pun transaksi di loket fisik.",
    "tip": "Proyeksikan arah tren secara moderat; tren naik hingga 89% menandakan dominasi kuat, bukan kepastian 100%."
  },
  {
    "id": "tiu-ind-033",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "mudah",
    "prompt": "Rekam medis puskesmas di sebuah kota industri selama empat tahun terakhir mencatat pola berulang: setiap kali Indeks Standar Pencemaran Udara (ISPU) bertahan pada kategori tidak sehat selama lebih dari lima hari berturut-turut, kunjungan pasien dengan keluhan Infeksi Saluran Pernapasan Akut (ISPA) melonjak 35%–45% pada dua pekan berikutnya. Data pemantauan terbaru menunjukkan ISPU di kota tersebut telah berada pada kategori tidak sehat selama tujuh hari berturut-turut.\nPerkiraan yang paling berpeluang benar dalam dua pekan ke depan adalah ...",
    "options": [
      "Puskesmas di kota tersebut berpeluang besar menghadapi lonjakan kunjungan pasien dengan keluhan ISPA",
      "Seluruh penduduk kota industri tersebut pasti terjangkit ISPA dan harus dirawat inap di rumah sakit",
      "Kunjungan pasien ISPA akan menurun karena warga telah terbiasa menghirup udara berkategori tidak sehat",
      "Kualitas udara kota dipastikan kembali ke kategori baik tepat pada hari kedelapan tanpa intervensi apa pun",
      "Penyakit menular lain seperti demam berdarah pasti ikut melonjak 45% pada dua pekan mendatang"
    ],
    "answer": "A",
    "explanation": "Syarat pola empiris empat tahun (ISPU tidak sehat > 5 hari berturut-turut) telah terpenuhi (7 hari berturut-turut). Maka prediksi yang paling berpeluang benar adalah lonjakan kunjungan pasien ISPA di puskesmas dalam dua pekan ke depan, bukan klaim ekstrem bahwa seluruh penduduk pasti menjalani rawat inap.",
    "tip": "Cocokkan kondisi terkini dengan pola pemicu historis, lalu pilih prediksi yang tetap berada dalam jenis dampak dan skala yang wajar."
  },
  {
    "id": "tiu-ind-034",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "sedang",
    "prompt": "Panitia uji kompetensi digital nasional mencatat pertumbuhan jumlah peserta selama empat tahun: 12.000 peserta (2022), 16.500 (2023), 21.000 (2024), dan 26.000 (2025). Pada kurun yang sama, proporsi peserta yang memilih sesi ujian akhir pekan meningkat dari 30% menjadi 64%, sehingga server ujian mulai melambat pada sesi Sabtu sejak tahun 2024. Untuk tahun 2026, panitia memperkirakan pendaftar melampaui 30.000 peserta, namun belum ada rencana penambahan kapasitas server maupun pembatasan kuota sesi akhir pekan.\nDampak operasional yang paling berpeluang terjadi pada pelaksanaan tahun 2026 adalah ...",
    "options": [
      "Mayoritas peserta tahun 2026 akan secara sukarela beralih memilih sesi ujian pada hari Selasa dan Rabu",
      "Jumlah peserta ujian pada sesi akhir pekan akan menyusut di bawah 30% seperti kondisi tahun 2022",
      "Server ujian pasti mengalami kerusakan perangkat keras permanen tepat pada hari pertama pendaftaran dibuka",
      "Tingkat kelulusan peserta uji kompetensi tahun 2026 dipastikan meningkat tajam dibandingkan tahun sebelumnya",
      "Risiko kepadatan akses dan gangguan kelambatan server pada sesi akhir pekan berpeluang semakin meningkat"
    ],
    "answer": "E",
    "explanation": "Dua tren berjalan ke arah yang sama: total peserta naik konsisten (>30.000 pada 2026) dan preferensi sesi akhir pekan terus meningkat (30% -> 64%). Tanpa tambahan kapasitas server atau pembatasan kuota sesi, tekanan beban pada akhir pekan berpeluang makin tinggi sehingga risiko gangguan kelambatan meningkat.",
    "tip": "Gabungkan dua tren yang saling menguatkan dan perhatikan apakah ada atau tidaknya langkah mitigasi untuk menilai risiko ke depan."
  },
  {
    "id": "tiu-ind-035",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "sedang",
    "prompt": "Data hidrologi Waduk Kedung Sari selama lima tahun menunjukkan keteraturan: setiap kali curah hujan periode Februari–Maret berada minimal 20% di bawah rata-rata normal, elevasi air waduk pada bulan Agustus selalu turun mendekati batas minimum irigasi sehingga petani di hilir perlu mengganti musim tanam padi ketiga dengan tanaman palawija hemat air. Laporan meteorologi tahun ini mencatat curah hujan Februari–Maret di daerah tangkapan waduk berada 24% di bawah normal.\nPerkiraan yang paling logis untuk periode Agustus tahun ini adalah ...",
    "options": [
      "Waduk Kedung Sari pasti meluap pada bulan Agustus karena curah hujan Februari–Maret lebih rendah dari biasanya",
      "Petani di hilir dipastikan tetap dapat menanam padi tiga kali tanpa risiko kekurangan air irigasi",
      "Elevasi air waduk berpeluang besar mendekati batas minimum irigasi sehingga penyesuaian pola tanam ke palawija sangat mungkin kembali diperlukan",
      "Seluruh sektor pertanian di provinsi tersebut akan berhenti beroperasi total sepanjang semester kedua tahun ini",
      "Harga benih padi di seluruh Indonesia pasti turun drastis mulai bulan April akibat rendahnya curah hujan lokal"
    ],
    "answer": "C",
    "explanation": "Kondisi tahun ini (curah hujan 24% di bawah normal) telah melewati ambang batas pola historis lima tahun (minimal 20% di bawah normal). Oleh karena itu, prediksi paling berpeluang benar adalah elevasi waduk mendekati batas minimum pada Agustus dan perlunya penyesuaian pola tanam ke palawija.",
    "tip": "Bandingkan angka aktual saat ini dengan ambang batas (threshold) yang disebut dalam pola data historis."
  },
  {
    "id": "tiu-ind-036",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "sedang",
    "prompt": "Laporan industri perdagangan daring nasional tahun 2021–2025 menunjukkan bahwa laju pertumbuhan tahunan (year-on-year) nilai transaksi melambat secara bertahap, yakni 34% (2021), 25% (2022), 18% (2023), 13% (2024), dan 9% (2025). Meskipun laju pertumbuhannya melandai, total nilai transaksi tetap mencetak rekor baru setiap tahun dan rata-rata nilai belanja per transaksi terus meningkat pada kategori kebutuhan rumah tangga serta produk lokal bersertifikat.\nPerkiraan tren tahun 2026 yang paling tepat berdasarkan pola data tersebut adalah ...",
    "options": [
      "Total nilai transaksi perdagangan daring pada 2026 pasti anjlok lebih rendah dibandingkan tahun 2021 karena pertumbuhannya melambat",
      "Nilai transaksi perdagangan daring berpeluang tetap tumbuh positif dengan laju yang lebih moderat, ditopang kategori kebutuhan rutin dan produk bersertifikat",
      "Laju pertumbuhan tahunan pada 2026 pasti kembali melonjak di atas 35% seperti pada masa awal 2021",
      "Masyarakat Indonesia mulai meninggalkan transaksi daring secara massal dan kembali berbelanja tunai di pasar fisik",
      "Kategori kebutuhan rumah tangga akan berhenti tumbuh pada 2026 karena seluruh produk lokal sudah terjual habis"
    ],
    "answer": "B",
    "explanation": "Perlambatan laju pertumbuhan (34% -> 25% -> 18% -> 13% -> 9%) berarti pertumbuhan masih positif (total transaksi tetap naik), hanya kurvanya mulai matang/melandai. Jadi prediksi yang paling akurat adalah pertumbuhan positif dengan laju moderat yang tetap ditopang kategori penggeraknya, bukan penurunan total transaksi absolut.",
    "tip": "Bedakan dengan teliti antara 'perlambatan laju pertumbuhan' (tetap naik, hanya lebih pelan) dengan 'penurunan nilai absolut' (pertumbuhan negatif)."
  },
  {
    "id": "tiu-ind-037",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "sedang",
    "prompt": "Pengelola kawasan wisata pegunungan mencatat dua tren okupansi penginapan yang kontras selama periode 2022–2025. Tingkat hunian pada akhir pekan (Jumat–Minggu) bertahan tinggi dan stabil di kisaran 82%–88% berkat wisatawan keluarga. Sebaliknya, tingkat hunian hari kerja (Senin–Kamis) terus merosot dari 51% (2022), 44% (2023), 38% (2024), menjadi 31% (2025) seiring berkurangnya agenda rapat luring instansi dan perusahaan.\nApabila pengelola penginapan tidak melakukan inovasi paket pasar hari kerja, perkiraan yang paling berpeluang terjadi pada 2026 adalah ...",
    "options": [
      "Tingkat hunian akhir pekan akan ikut jatuh di bawah 30% karena tren hari kerja selalu menarik turun akhir pekan",
      "Tingkat hunian hari kerja akan melonjak otomatis kembali di atas 55% tanpa perlu perubahan strategi pemasaran",
      "Wisatawan keluarga akan berhenti mengunjungi kawasan pegunungan pada hari libur dan beralih ke wisata bahari",
      "Seluruh penginapan di kawasan tersebut pasti tutup permanen pada kuartal pertama tahun 2026",
      "Kesenjangan okupansi antara akhir pekan dan hari kerja cenderung bertahan lebar, dengan hunian hari kerja berisiko tetap rendah atau melemah lagi"
    ],
    "answer": "E",
    "explanation": "Data menunjukkan pemisahan dua segmen: akhir pekan stabil tinggi (82%–88%) dan hari kerja turun bertahap 6–7 poin persentase per tahun (51% -> 31%). Tanpa intervensi strategi pasar hari kerja, skenario yang paling berpeluang terjadi adalah kesenjangan tetap lebar dan hunian hari kerja tetap rendah atau melemah lebih lanjut.",
    "tip": "Jika data memisahkan dua sub-tren yang berbeda arah, jangan pukul rata keduanya dalam prediksi."
  },
  {
    "id": "tiu-ind-038",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "sulit",
    "prompt": "Analisis data pangan selama enam tahun di tiga sentra beras utama memperlihatkan pola siklus tanam dan harga yang berulang: setiap kali awal musim tanam rendeng mundur sekitar satu bulan akibat keterlambatan hujan, puncak panen raya bergeser dari Maret ke April. Pergeseran tersebut secara konsisten diikuti kenaikan harga beras sebesar 8%–12% pada periode Februari–Maret akibat menipisnya pasokan, sebelum harga kembali melandai pada bulan Mei saat pasokan panen raya membanjiri pasar. Tahun ini, laporan dinas pertanian mengonfirmasi jadwal tanam di ketiga sentra mundur empat pekan.\nPerkiraan dinamika harga beras yang paling masuk akal berdasarkan pola tersebut adalah ...",
    "options": [
      "Harga beras berpeluang mengalami tekanan naik pada Februari–Maret sebelum cenderung melandai kembali memasuki bulan Mei",
      "Harga beras akan bertahan tinggi secara permanen sepanjang tahun tanpa pernah mengalami penurunan pada pertengahan tahun",
      "Harga beras dipastikan turun tajam pada bulan Februari karena petani menunda pembelian pupuk",
      "Puncak panen raya tahun ini akan maju ke bulan Februari sehingga pasokan beras melimpah lebih awal",
      "Kenaikan harga beras pada Februari–Maret pasti menembus lebih dari 40% di seluruh pasar tradisional"
    ],
    "answer": "A",
    "explanation": "Jadwal tanam yang mundur empat pekan (satu bulan) persis mengaktifkan pola siklus enam tahun: puncak panen bergeser ke April -> tekanan harga naik sementara di Februari–Maret -> harga cenderung melandai kembali di Mei saat panen raya masuk pasar.",
    "tip": "Pada data bersiklus (naik lalu turun), pastikan prediksi mencakup seluruh fase siklus secara runtut, bukan memotong separuhnya saja."
  },
  {
    "id": "tiu-ind-039",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "sulit",
    "prompt": "Evaluasi adopsi sepeda motor listrik di sebuah provinsi selama empat tahun (2022–2025) memperlihatkan disparitas tajam. Di kawasan metropolitan yang memiliki jaringan stasiun penukaran baterai memadai (rasio 1 stasiun per 120 pengguna), jumlah pengguna tumbuh rata-rata 45% per tahun. Sebaliknya, di empat kabupaten penyangga yang minim stasiun penukaran baterai, pertumbuhan pengguna nyaris stagnan di angka 3% per tahun meski nominal subsidi pembelian kendaraan bernilai sama persis di seluruh provinsi. Tahun depan, pemerintah berencana memperpanjang subsidi pembelian dengan nominal yang sama tanpa menambah pembangunan stasiun penukaran baterai di kabupaten penyangga.\nPerkiraan yang paling berpeluang benar atas kebijakan tahun depan tersebut adalah ...",
    "options": [
      "Pertumbuhan pengguna motor listrik di empat kabupaten penyangga akan langsung menyamai laju 45% seperti kawasan metropolitan",
      "Jumlah pengguna motor listrik di kawasan metropolitan akan menurun drastis karena subsidi tidak ditambah nominalnya",
      "Kesenjangan adopsi antara kawasan metropolitan dan kabupaten penyangga cenderung terus berlanjut karena kendala infrastruktur baterai belum teratasi",
      "Seluruh penduduk di kabupaten penyangga pasti menolak menggunakan segala jenis kendaraan listrik meskipun suatu hari stasiun baterai dibangun",
      "Stasiun penukaran baterai tidak berpengaruh terhadap keputusan pembelian kendaraan listrik dibandingkan besaran subsidi"
    ],
    "answer": "C",
    "explanation": "Dengan subsidi yang sama persis di kedua wilayah, perbedaan pertumbuhan (45% vs 3%) menunjukkan bahwa ketersediaan infrastruktur penukaran baterai merupakan faktor penentu kunci yang membatasi adopsi di kabupaten penyangga. Jika tahun depan hanya subsidi yang diperpanjang tanpa pembangunan stasiun baterai, kesenjangan adopsi berpeluang besar terus berlanjut.",
    "tip": "Identifikasi faktor penghambat utama (bottleneck) dalam tren; jika faktor penghambat tidak diubah, arah tren di wilayah terdampak cenderung tetap sama."
  },
  {
    "id": "tiu-ind-040",
    "subPattern": "tren-dan-prediksi-probabilistik",
    "difficulty": "sulit",
    "prompt": "Data pelaporan pajak tahunan selama lima tahun terakhir menunjukkan bahwa meskipun 92% wajib pajak orang pribadi telah menggunakan layanan lapor daring, sebanyak 58% hingga 63% laporan selalu masuk pada tujuh hari terakhir sebelum batas waktu 31 Maret. Penumpukan tersebut rutin memicu antrean layanan bantuan daring melonjak hingga tiga kali lipat pada pekan terakhir Maret. Pada tahun ini, instansi hanya menambah jam operasional petugas bantuan daring pada minggu pertama Maret, sementara tenggat pelaporan dan skema insentif tidak diubah.\nPerkiraan yang paling realistis untuk pekan terakhir Maret tahun ini adalah ...",
    "options": [
      "Mayoritas wajib pajak pasti beralih melaporkan pajaknya pada minggu pertama Maret sehingga pekan terakhir menjadi lengang",
      "Proporsi wajib pajak yang menggunakan layanan lapor daring akan turun drastis dari 92% menjadi di bawah 50%",
      "Antrean layanan bantuan daring pada pekan terakhir Maret dipastikan hilang sepenuhnya karena tambahan jam layanan di minggu pertama",
      "Lonjakan pelaporan dan kepadatan antrean bantuan daring pada tujuh hari terakhir menjelang 31 Maret berpeluang besar tetap terjadi",
      "Seluruh wajib pajak di negara tersebut tidak akan sempat melapor sebelum batas waktu 31 Maret"
    ],
    "answer": "D",
    "explanation": "Perilaku penumpukan pelaporan di tujuh hari terakhir (58%–63%) adalah pola konsisten lima tahun yang dipicu kedekatan dengan tenggat 31 Maret. Menambah jam layanan hanya di minggu pertama Maret tidak menyentuh akar perilaku menunda maupun beban puncak di minggu terakhir, sehingga lonjakan pelaporan dan antrean bantuan di pekan terakhir Maret berpeluang besar tetap terjadi.",
    "tip": "Uji apakah intervensi baru benar-benar menyasar waktu atau penyebab utama tren; jika meleset, pola lama kemungkinan besar berulang."
  },
  {
    "id": "tiu-ind-041",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "mudah",
    "prompt": "Kawasan Kota Lama A merupakan distrik cagar budaya dengan jalan sempit, trotoar terbatas, dan sebelumnya sering macet oleh parkir kendaraan di bahu jalan. Setelah pemerintah kota menyediakan kantong parkir terpadu di tepi kawasan dan memberlakukan zona khusus pejalan kaki pada akhir pekan, kunjungan wisatawan naik 38% dan omzet usaha kuliner lokal meningkat signifikan. Kawasan Kota Lama B di provinsi lain memiliki lebar jalan, kepadatan bangunan bersejarah, serta persoalan parkir bahu jalan yang sangat mirip dengan Kota Lama A.\nProyeksi analogi induktif yang paling masuk akal untuk Kawasan Kota Lama B adalah ...",
    "options": [
      "Kunjungan wisatawan di Kota Lama B dipastikan meningkat tepat 38% sejak pekan pertama kebijakan diberlakukan",
      "Penataan kantong parkir tepi kawasan yang disertai zona pejalan kaki akhir pekan berpeluang besar meningkatkan daya tarik kunjungan dan aktivitas ekonomi lokal di Kota Lama B",
      "Kota Lama B cukup melarang seluruh kendaraan masuk setiap hari tanpa perlu menyiapkan kantong parkir pengganti",
      "Seluruh bangunan bersejarah di Kota Lama B harus diubah fungsinya menjadi restoran agar omzet kuliner meningkat",
      "Wisatawan di Kota Lama B terbukti lebih menyukai berjalan kaki dibandingkan wisatawan di Kota Lama A"
    ],
    "answer": "B",
    "explanation": "Kemiripan variabel struktural (distrik cagar budaya, jalan sempit, masalah parkir bahu jalan) mendukung proyeksi analogis bahwa paket kebijakan yang sama (kantong parkir tepi kawasan + zona pejalan kaki akhir pekan) berpeluang besar memberi dampak positif serupa pada kunjungan dan ekonomi lokal di Kota Lama B, tanpa mengklaim angka pasti tepat 38%.",
    "tip": "Pada analogi kebijakan, pastikan seluruh komponen pendukung keberhasilan ikut dipindahkan dan gunakan simpulan bersifat peluang."
  },
  {
    "id": "tiu-ind-042",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "mudah",
    "prompt": "Perhatikan tiga praktik keselamatan berikut: (1) Dalam penerbangan komersial, pilot dan kopilot wajib membacakan daftar periksa (checklist) praterbang secara berurutan guna menekan kelalaian prosedural; (2) Di kamar bedah rumah sakit, tim dokter dan perawat menjalankan daftar periksa keselamatan operasi untuk mencegah insiden medis yang dapat dihindari; (3) Pada pemeliharaan gardu listrik tegangan tinggi, teknisi diwajibkan melengkapi lembar verifikasi penguncian arus sebelum menyentuh peralatan.\nPrinsip umum induktif yang paling tepat merangkum ketiga fenomena tersebut adalah ...",
    "options": [
      "Seluruh kecelakaan kerja di semua profesi pasti disebabkan oleh peralatan modern yang sudah usang",
      "Hanya tenaga profesional di bidang penerbangan, kedokteran, dan kelistrikan yang memerlukan standar kerja tertulis",
      "Penggunaan daftar periksa prosedural hanya dibutuhkan oleh pekerja baru yang belum berpengalaman",
      "Kecepatan penyelesaian pekerjaan selalu lebih utama dibandingkan ketelitian mengikuti urutan langkah keselamatan",
      "Penerapan verifikasi langkah terstruktur melalui daftar periksa cenderung efektif mengurangi risiko kesalahan manusia pada pekerjaan berisiko tinggi"
    ],
    "answer": "E",
    "explanation": "Ketiga bidang berbeda (penerbangan, bedah medis, kelistrikan tegangan tinggi) sama-sama merupakan aktivitas berisiko tinggi yang mengandalkan daftar periksa terstruktur (checklist) untuk mencegah kelalaian manusia pada prosedur kritis, termasuk bagi praktisi berpengalaman.",
    "tip": "Untuk menarik prinsip umum dari beberapa contoh lintas bidang, cari fungsi inti yang selalu sama meski profesi dan lokasinya berbeda."
  },
  {
    "id": "tiu-ind-043",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "mudah",
    "prompt": "Kecamatan X berada di wilayah cekungan perkotaan dengan tutupan lahan beton lebih dari 80% sehingga kerap tergenang air hingga 6 jam setelah hujan lebat. Setelah pemerintah daerah membangun kombinasi kolam retensi mikro di taman lingkungan dan ratusan sumur resapan komunal, rata-rata lama genangan menyusut menjadi sekitar 1,5 jam. Kecamatan Y memiliki topografi cekungan, persentase tutupan beton, dan pola curah hujan yang sebanding dengan Kecamatan X.\nSimpulan analogi induktif yang paling tepat adalah ...",
    "options": [
      "Pembangunan kolam retensi mikro di Kecamatan Y pasti menghilangkan genangan air hingga nol menit saat hujan ekstrem",
      "Kecamatan Y tidak memerlukan sumur resapan komunal karena satu taman lingkungan saja sudah cukup menyerap seluruh air hujan",
      "Pembangunan kombinasi kolam retensi mikro dan sumur resapan komunal berpotensi mempercepat surutnya genangan hujan di Kecamatan Y",
      "Seluruh jalan beraspal di Kecamatan Y harus dibongkar menjadi tanah lapang agar banjir dapat teratasi",
      "Curah hujan tahunan di Kecamatan Y akan berkurang drastis setelah sumur resapan selesai dibangun"
    ],
    "answer": "C",
    "explanation": "Kecamatan X dan Kecamatan Y memiliki kesamaan faktor penyebab genangan yang relevan (topografi cekungan, tutupan beton tinggi, pola curah hujan). Oleh sebab itu, replikasi paket intervensi kombinasi (kolam retensi mikro + sumur resapan komunal) berpotensi memberikan efek serupa berupa percepatan surutnya genangan, tanpa klaim mutlak nol menit.",
    "tip": "Pastikan simpulan analogi tetap realistis (memperbaiki/mengurangi, bukan menihilkan secara ajaib) dan tidak menyalahi hukum alam."
  },
  {
    "id": "tiu-ind-044",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "sedang",
    "prompt": "Amati tiga kasus penataan layanan berikut: (1) Jadwal pengangkutan sampah organik dan anorganik pada hari berbeda meningkatkan kepatuhan warga dalam memilah sampah sejak dari rumah; (2) Pemisahan loket berkas lengkap dari loket konsultasi kendala di kantor pertanahan memangkas waktu tunggu pemohon hingga 40%; (3) Penyediaan lajur khusus kendaraan angkutan berat pada ruas tol utama menurunkan rasio kecelakaan akibat perbedaan kecepatan kendaraan.\nPrinsip umum induktif yang paling tepat dari ketiga kasus tersebut adalah ...",
    "options": [
      "Pemisahan alur, waktu, atau kategori layanan sesuai karakteristik operasionalnya cenderung meningkatkan keteraturan, efisiensi, dan keselamatan sistem",
      "Menambah jumlah petugas dan memperlebar gedung merupakan satu-satunya cara memperbaiki kualitas pelayanan publik",
      "Setiap layanan publik harus selalu dibagi menjadi minimal lima loket terpisah tanpa memandang volume pengguna",
      "Penggabungan seluruh jenis layanan dalam satu antrean tunggal terbukti selalu lebih cepat dan aman bagi masyarakat",
      "Aturan lalu lintas jalan tol dapat diterapkan secara langsung untuk mengatur jadwal kerja petugas kantor pertanahan"
    ],
    "answer": "A",
    "explanation": "Ketiga kasus berasal dari ranah berbeda (persampahan, layanan pertanahan, transportasi jalan tol), tetapi memakai satu mekanisme konseptual yang sama: segregasi/pemisahan alur atau jadwal berdasarkan perbedaan karakter objek/pengguna untuk mencegah hambatan dan meningkatkan efisiensi serta keselamatan.",
    "tip": "Saat diminta menarik prinsip umum lintas bidang, angkat polanya ke level konsep abstrak yang berlaku di semua contoh tanpa terlalu sempit."
  },
  {
    "id": "tiu-ind-045",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "sedang",
    "prompt": "Provinsi K yang terdiri atas gugusan pulau kecil sebelumnya kesulitan mempertahankan dokter puskesmas di daerah terpencil, dengan tingkat retensi di atas dua tahun hanya 42%. Setelah pemerintah daerah menerapkan paket kebijakan terpadu berupa tunjangan kemahalan kompetitif, penyediaan rumah dinas layak huni, dan jalur prioritas beasiswa pendidikan dokter spesialis, tingkat retensi meningkat menjadi 79%. Provinsi L memiliki karakter geografis kepulauan dan persoalan rendahnya retensi dokter puskesmas yang sangat mirip, lalu merancang paket insentif terpadu dengan tiga komponen serupa.\nSimpulan analogi induktif yang paling logis adalah ...",
    "options": [
      "Seluruh dokter di kota besar pasti segera pindah bertugas ke puskesmas pulau kecil di Provinsi L",
      "Tingkat retensi dokter di Provinsi L pasti mencapai angka tepat 79% dalam waktu kurang dari satu tahun",
      "Penyediaan rumah dinas saja tanpa tunjangan maupun jalur beasiswa sudah cukup menaikkan retensi dokter di Provinsi L hingga dua kali lipat",
      "Penerapan paket insentif finansial, fasilitas hunian layak, dan prospek pengembangan karier tersebut berpeluang besar meningkatkan retensi dokter puskesmas di Provinsi L",
      "Kualitas fasilitas alat medis di seluruh puskesmas Provinsi L akan langsung setara dengan rumah sakit rujukan nasional"
    ],
    "answer": "D",
    "explanation": "Provinsi K dan Provinsi L berbagi karakteristik geografis kepulauan dan persoalan yang relevan, serta menerapkan ketiga pilar kebijakan yang sama (finansial, hunian, pengembangan karier). Simpulan analogis yang paling masuk akal dan proporsional adalah meningkatnya peluang retensi tenaga medis di wilayah terpencil Provinsi L tanpa menetapkan angka dan durasi secara mutlak.",
    "tip": "Periksa kesesuaian antara komponen paket kebijakan pada kasus rujukan dengan kasus target sebelum memilih simpulan."
  },
  {
    "id": "tiu-ind-046",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "sedang",
    "prompt": "Perhatikan empat fenomena ekonomi dan infrastruktur berikut: (1) Petani yang menerapkan tumpang sari antara kopi dan hortikultura tetap memiliki pendapatan saat harga satu komoditas jatuh; (2) Sistem kelistrikan daerah yang memadukan pembangkit air, surya, dan gas tidak langsung padam ketika pasokan satu jenis bahan bakar terganggu; (3) Daerah wisata yang mengembangkan wisata budaya, kuliner, dan ekowisata tetap bertahan ketika tren wisata pantai sedang lesu; (4) Eksportir yang memasarkan produk ke beberapa kawasan benua lebih tahan menghadapi resesi di satu negara tujuan.\nPrinsip umum induktif yang paling tepat menggambarkan keempat fenomena tersebut adalah ...",
    "options": [
      "Konsentrasi seluruh sumber daya pada satu produk unggulan selalu menghasilkan keuntungan paling aman dalam jangka panjang",
      "Sektor pertanian, kelistrikan, pariwisata, dan ekspor pasti mengalami penurunan kinerja pada waktu yang bersamaan",
      "Gangguan harga komoditas dan resesi ekonomi hanya dapat dicegah melalui pemberian subsidi penuh dari pemerintah",
      "Setiap pelaku usaha wajib menguasai sektor energi dan pariwisata sekaligus agar tidak mengalami kebangkrutan",
      "Diversifikasi sumber, produk, atau pasar cenderung meningkatkan ketahanan suatu sistem dalam menghadapi guncangan pada salah satu elemennya"
    ],
    "answer": "E",
    "explanation": "Keempat contoh dari sektor berbeda menunjukkan satu prinsip ketahanan sistem yang sama: tidak bergantung pada satu sumber, komoditas, atau pasar tunggal (diversifikasi) membuat sistem tetap bertahan saat satu elemen terkena guncangan.",
    "tip": "Cari kata kunci konseptual yang menyatukan seluruh variasi contoh (misalnya diversifikasi, standardisasi, atau segmentasi)."
  },
  {
    "id": "tiu-ind-047",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "sedang",
    "prompt": "Kabupaten M merupakan daerah asal pekerja migran dengan pola kiriman uang (remitansi) yang sebelumnya sebagian besar habis untuk konsumsi jangka pendek. Melalui program literasi keuangan yang mewajibkan keterlibatan pasangan atau keluarga penerima remitansi di kampung halaman sejak sebelum pekerja berangkat, porsi remitansi yang dialokasikan ke tabungan dan usaha produktif keluarga naik dari 19% menjadi 41% dalam dua tahun. Kabupaten N memiliki profil pekerja migran, pola kiriman dana, dan kecenderungan pengeluaran konsumtif yang serupa, lalu mengadopsi model pelatihan keuangan berbasis keluarga yang sama.\nProyeksi analogi induktif yang paling tepat untuk Kabupaten N adalah ...",
    "options": [
      "Seluruh keluarga pekerja migran di Kabupaten N pasti menjadi pengusaha besar dalam waktu dua tahun",
      "Pekerja migran asal Kabupaten N tidak lagi perlu mengirimkan uang ke kampung halaman setelah mengikuti pelatihan",
      "Pelibatan keluarga penerima remitansi dalam literasi keuangan sejak pra-keberangkatan berpotensi mendorong peningkatan alokasi dana ke pos produktif di Kabupaten N",
      "Kenaikan porsi dana produktif di Kabupaten N dipastikan melebihi 60% karena belajar dari pengalaman Kabupaten M",
      "Pelatihan keuangan hanya bermanfaat bagi pasangan pekerja migran dan sama sekali tidak berguna bagi pekerja migrannya sendiri"
    ],
    "answer": "C",
    "explanation": "Kemiripan konteks sosial-ekonomi Kabupaten M dan N serta penerapan mekanisme kunci yang sama (pelibatan keluarga penerima remitansi sejak pra-keberangkatan) mendukung proyeksi analogis yang moderat bahwa literasi keuangan dan ketahanan ekonomi keluarga pekerja migran di Kabupaten N berpeluang meningkat, tanpa klaim pasti atau ekstrem.",
    "tip": "Analogi yang baik menjaga skala hasil tetap wajar—hindari kata 'menjadi pengusaha besar' atau persentase lebih tinggi tanpa alasan empiris."
  },
  {
    "id": "tiu-ind-048",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "sulit",
    "prompt": "Kota S berpenduduk 400 ribu jiwa, memiliki kontur wilayah datar, suhu udara sejuk, dan rata-rata jarak perjalanan kerja warga hanya 5–6 km. Setelah membangun jaringan jalur sepeda terpadu yang aman, Kota S berhasil mengalihkan 24% pengguna kendaraan pribadi menjadi pesepeda harian. Pemerintah Kota T—yang berpenduduk 3,2 juta jiwa, bertopografi perbukitan curam, bersuhu panas terik, dengan rata-rata jarak perjalanan kerja 22 km—menyimpulkan bahwa pembangunan jalur sepeda serupa akan langsung mengalihkan seperempat komuter Kota T tanpa perlu memperluas angkutan umum massal.\nEvaluasi paling tepat terhadap penalaran analogi Pemerintah Kota T adalah ...",
    "options": [
      "Analogi tersebut sangat kuat karena baik Kota S maupun Kota T sama-sama merupakan kawasan perkotaan dengan pengguna kendaraan pribadi",
      "Analogi tersebut sahih secara mutlak asalkan jalur sepeda di Kota T dicat dengan warna dan lebar yang identik dengan Kota S",
      "Analogi tersebut keliru semata-mata karena jumlah penduduk Kota T lebih besar daripada Kota S, bukan karena kondisi perjalanan",
      "Analogi tersebut lemah karena terdapat perbedaan krusial pada jarak tempuh komuter, topografi perbukitan, dan iklim yang sangat memengaruhi kelayakan bersepeda harian",
      "Analogi tersebut membuktikan bahwa jalur sepeda tidak memiliki manfaat sama sekali di kota berpenduduk di atas satu juta jiwa"
    ],
    "answer": "D",
    "explanation": "Kekuatan analogi bergantung pada kesamaan variabel yang relevan langsung dengan target kesimpulan. Untuk bersepeda harian menuju tempat kerja, jarak 22 km (vs 5–6 km), kontur perbukitan curam (vs datar), dan suhu panas terik (vs sejuk) merupakan perbedaan krusial yang melemahkan klaim pengalihan langsung 24% komuter tanpa angkutan massal.",
    "tip": "Pada soal evaluasi analogi, identifikasi variabel fisik atau struktural yang langsung menentukan berhasil tidaknya suatu solusi."
  },
  {
    "id": "tiu-ind-049",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "sulit",
    "prompt": "Perhatikan tiga temuan evaluasi kinerja berikut: (1) Ketika pusat layanan pelanggan hanya menilai petugas dari durasi panggilan tersingkat, banyak petugas terburu-buru menutup telepon sebelum persoalan pelanggan benar-benar tuntas; (2) Ketika proyek pemeliharaan jalan hanya diukur dari panjang kilometer yang diaspal tanpa audit mutu ketebalan, kontraktor mengejar panjang jalan sehingga aspal cepat rusak; (3) Ketika insentif peneliti semata-mata dihitung dari jumlah makalah yang terbit per tahun, banyak peneliti memecah satu riset dangkal menjadi beberapa artikel terpisah.\nPrinsip umum induktif yang paling tepat disimpulkan dari ketiga kasus tersebut adalah ...",
    "options": [
      "Penilaian kinerja berbasis angka dan target kuantitatif sebaiknya dihapus sepenuhnya dari seluruh organisasi",
      "Penggunaan satu indikator kuantitatif tunggal sebagai dasar insentif cenderung memicu perilaku menyiasati ukuran yang justru mengorbankan kualitas tujuan utama",
      "Petugas layanan pelanggan, kontraktor jalan, dan peneliti terbukti tidak dapat bekerja jujur tanpa pengawasan kamera setiap saat",
      "Semakin panjang durasi panggilan pelanggan, semakin tinggi kualitas pelayanan yang diberikan sebuah perusahaan",
      "Kualitas hasil kerja selalu berbanding terbalik dengan kecepatan dan volume pekerjaan dalam kondisi apa pun"
    ],
    "answer": "B",
    "explanation": "Ketiga kasus menggambarkan pola terkenal dalam evaluasi kinerja (Goodhart’s Law / perverse incentive): ketika insentif atau penilaian hanya bertumpu pada satu metrik kuantitatif sempit (durasi singkat, panjang kilometer, jumlah makalah), pelaku cenderung mengejar angka indikator tersebut dengan mengorbankan esensi kualitas.",
    "tip": "Perhatikan pola sebab-akibat tersembunyi di balik kasus-kasus yang tampak berbeda: ketiganya menyoroti cacat desain indikator kinerja tunggal."
  },
  {
    "id": "tiu-ind-050",
    "subPattern": "analogi-induktif-dan-prinsip-umum",
    "difficulty": "sulit",
    "prompt": "Universitas X menyelenggarakan program pendampingan sebaya (peer mentoring) tatap muka yang mempertemukan mahasiswa baru dan senior setiap pekan di asrama kampus. Program ini sukses menurunkan angka putus kuliah mahasiswa tahun pertama sebesar 32% karena terbangun ikatan sosial harian dan jadwal belajar bersama yang teratur. Lembaga Pendidikan Y yang menyelenggarakan kuliah daring penuh bagi karyawan paruh waktu lintas zona waktu berencana menyalin persis format pertemuan mingguan tetap ala Universitas X tanpa penyesuaian fleksibilitas daring, lalu memperkirakan angka putus kuliah akan langsung turun sekitar 30%.\nPenilaian paling tepat terhadap argumen analogi Lembaga Pendidikan Y adalah ...",
    "options": [
      "Analogi tersebut lemah karena perbedaan karakter peserta pekerja paruh waktu dan ekosistem belajar daring lintas zona waktu menuntut adaptasi mekanisme pendampingan agar tetap efektif",
      "Analogi tersebut sangat kuat karena sasaran kedua lembaga sama-sama mahasiswa tahun pertama yang rentan putus kuliah",
      "Analogi tersebut pasti berhasil menurunkan putus kuliah lebih dari 32% karena mahasiswa karyawan umumnya lebih dewasa secara usia",
      "Analogi tersebut membuktikan bahwa program pendampingan sebaya mustahil diterapkan pada sistem pendidikan jarak jauh dalam bentuk apa pun",
      "Analogi tersebut keliru semata-mata karena nama programnya menggunakan istilah bahasa asing"
    ],
    "answer": "A",
    "explanation": "Keberhasilan Universitas X sangat ditopang oleh konteks asrama tatap muka dan ketersediaan waktu bersama mahasiswa penuh waktu. Meniru persis jadwal tetap tanpa adaptasi untuk mahasiswa pekerja paruh waktu lintas zona waktu mengabaikan perbedaan relevan yang menentukan tingkat partisipasi.",
    "tip": "Analogi lintas konteks melemah jika mekanisme implementasinya menuntut kondisi (seperti tatap muka dan jadwal seragam) yang tidak dimiliki kasus target."
  },
  {
    "id": "tiu-ind-051",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "mudah",
    "prompt": "Data statistik kesehatan nasional menunjukkan bahwa kota-kota besar yang memiliki lebih dari 20 rumah sakit secara konsisten mencatat jumlah kematian penduduk per tahun jauh lebih tinggi dibandingkan kabupaten kecil yang hanya memiliki 1 atau 2 rumah sakit. Berdasarkan data tersebut, seorang komentator menyimpulkan bahwa semakin banyak rumah sakit di suatu daerah, semakin besar risiko kematian penduduknya akibat layanan rumah sakit.\nEvaluasi penalaran induktif yang paling tepat terhadap simpulan komentator tersebut adalah ...",
    "options": [
      "Simpulan komentator tersebut benar karena data statistik nasional diambil dari seluruh kota dan kabupaten",
      "Pemerintah sebaiknya mengurangi jumlah rumah sakit di kota besar agar angka kematian tahunan langsung menurun",
      "Kabupaten kecil terbukti memiliki tenaga medis yang jauh lebih terampil dibandingkan dokter di kota besar",
      "Jumlah rumah sakit di suatu daerah tidak memiliki kaitan apa pun dengan jumlah penduduk yang tinggal di wilayah tersebut",
      "Simpulan tersebut keliru menyamakan korelasi dengan kausalitas karena mengabaikan faktor ketiga seperti besarnya jumlah penduduk kota serta rujukan pasien kritis dari daerah sekitar"
    ],
    "answer": "E",
    "explanation": "Banyaknya rumah sakit dan tingginya jumlah kematian absolut di kota besar sama-sama berkaitan dengan faktor ketiga (confounding variable), yakni populasi penduduk kota yang jauh lebih besar serta fungsi rumah sakit kota sebagai pusat rujukan pasien berat dari kabupaten sekitar.",
    "tip": "Saat melihat korelasi aneh antar angka absolut antarwilayah, periksa variabel dasar seperti jumlah populasi atau peran rujukan wilayah."
  },
  {
    "id": "tiu-ind-052",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "mudah",
    "prompt": "Dinas Pertanian menjalankan program pendampingan pemupukan berimbang dan penyediaan pupuk organik cair pada lima kelompok tani bawang merah di Kecamatan Timur selama satu musim tanam. Hasil panen kelima kelompok tani tersebut meningkat rata-rata 22% dibandingkan musim panen tahun sebelumnya. Kepala dinas menyimpulkan bahwa program pendampingan pemupukan berimbang efektif meningkatkan produktivitas bawang merah.\nPernyataan manakah yang PALING MEMPERKUAT simpulan kepala dinas tersebut?",
    "options": [
      "Harga jual bawang merah di pasar induk regional sedang mengalami kenaikan pada akhir musim panen tahun ini",
      "Seluruh anggota lima kelompok tani tersebut mengenakan seragam baru saat menghadiri acara panen raya",
      "Pada musim tanam yang sama, lima kelompok tani bawang merah lain di hamparan lahan dan kondisi cuaca serupa yang tidak mengikuti program tidak mengalami peningkatan hasil panen berarti",
      "Curah hujan pada musim tanam tahun ini jauh lebih ideal di seluruh kecamatan dibandingkan tahun sebelumnya yang dilanda kekeringan",
      "Sebagian petani di Kecamatan Timur juga menanam cabai rawit di pematang sawah sebagai tanaman selingan"
    ],
    "answer": "C",
    "explanation": "Argumen sebab-akibat induktif paling kuat diperkokoh oleh kelompok pembanding (kontrol) pada lahan, waktu, dan cuaca yang sama tanpa intervensi program yang hasilnya tidak meningkat. Ini menyingkirkan faktor cuaca atau tren umum sebagai penyebab kenaikan produktivitas 22%.",
    "tip": "Untuk memperkuat klaim efektivitas program, cari bukti kelompok pembanding berkarakteristik sama yang tidak menerima program."
  },
  {
    "id": "tiu-ind-053",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "mudah",
    "prompt": "Pengembang aplikasi kebugaran berjalan kaki mempromosikan klaim bahwa pengguna aplikasi mereka rata-rata berhasil menurunkan berat badan sebesar 4 kg dalam tiga bulan. Klaim tersebut disusun dari data 180 pengguna yang secara sukarela mengirimkan laporan berat badan akhir melalui formulir apresiasi di dalam aplikasi, dari total 15.000 pengguna aktif yang mendaftar pada periode yang sama.\nFakta manakah yang PALING MELEMAHKAN generalisasi klaim pengembang aplikasi tersebut?",
    "options": [
      "Aplikasi kebugaran tersebut dapat menghitung langkah harian secara otomatis menggunakan sensor ponsel pintar",
      "Formulir apresiasi berat badan diisi oleh pengguna dari berbagai kota besar di Indonesia",
      "Tampilan grafik mingguan pada aplikasi mendapat rating tinggi dari para pengulas desain antarmuka",
      "Mayoritas dari 15.000 pengguna yang tidak mengalami penurunan berat badan cenderung berhenti memakai aplikasi atau enggan mengisi formulir laporan sukarela",
      "Sebagian dari 180 pengguna yang melapor berhasil menurunkan berat badan lebih dari 5 kg dalam tiga bulan"
    ],
    "answer": "D",
    "explanation": "Klaim pengembang menderita bias seleksi mandiri (self-selection bias): hanya 180 dari 15.000 pengguna (1,2%) yang melapor sukarela, dan orang yang berhasil jauh lebih mungkin mengirim testimoni dibanding mayoritas yang gagal atau berhenti. Ini langsung meruntuhkan klaim tentang rata-rata pengguna aplikasi.",
    "tip": "Pada klaim berbasis survei atau laporan sukarela, selalu periksa apakah responden yang tidak melapor memiliki hasil yang sangat berbeda."
  },
  {
    "id": "tiu-ind-054",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "sedang",
    "prompt": "Sebuah kajian internal di perusahaan BUMN menemukan bahwa pegawai yang rutin hadir dalam rapat koordinasi lintas divisi rata-rata memperoleh promosi jabatan dua tahun lebih cepat dibandingkan pegawai yang jarang mengikuti rapat tersebut. Seorang analis menyimpulkan bahwa memperbanyak kehadiran dalam rapat lintas divisi secara langsung menyebabkan pegawai lebih cepat dipromosikan.\nPernyataan manakah yang PALING MELEMAHKAN simpulan kausalitas analis tersebut?",
    "options": [
      "Rapat koordinasi lintas divisi umumnya diselenggarakan setiap hari Selasa pagi di ruang rapat utama",
      "Pegawai yang sejak awal berkinerja unggul dan memang telah diproyeksikan pimpinan untuk naik jabatan jauh lebih sering ditugaskan mewakili divisi dalam rapat lintas divisi",
      "Sebagian besar peserta rapat lintas divisi selalu membawa catatan kerja dan menyampaikan laporan perkembangan proyek",
      "Kajian internal tersebut mencakup data promosi pegawai dari lima kantor cabang selama tiga tahun terakhir",
      "Perusahaan BUMN tersebut juga memiliki program pelatihan kepemimpinan daring bagi pegawai baru"
    ],
    "answer": "B",
    "explanation": "Fakta bahwa pegawai berkinerja unggul dan diproyeksikan naik jabatan sejak awal lebih sering diundang ke rapat lintas divisi mengungkap kekeliruan arah sebab-akibat (reverse causality / seleksi awal): bukan kehadiran rapat yang menyebabkan promosi, melainkan kualitas kinerja awalnya.",
    "tip": "Dalam mengevaluasi argumen sebab-akibat, uji kemungkinan kausalitas terbalik: mungkinkah 'akibat' atau bakat awal justru memicu 'sebab'?"
  },
  {
    "id": "tiu-ind-055",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "sedang",
    "prompt": "Setelah kamera tilang elektronik (ETLE) dipasang di sepanjang ruas Jalan Protokol Utama pada bulan Juli, jumlah pelanggaran menerobos lampu merah di ruas tersebut turun 58% selama Agustus hingga Oktober. Berdasarkan data itu, dinas perhubungan menyimpulkan bahwa kesadaran disiplin berlalu lintas pengendara di seluruh kota telah meningkat secara menyeluruh.\nFakta baru manakah yang PALING MELEMAHKAN simpulan dinas perhubungan tersebut?",
    "options": [
      "Pada periode Agustus hingga Oktober, pelanggaran lampu merah dan arus kendaraan di ruas jalan alternatif sekitar Jalan Protokol Utama justru melonjak tajam karena pengendara menghindari ruas berkamera",
      "Kamera tilang elektronik di Jalan Protokol Utama mampu merekam pelat nomor kendaraan dengan jelas pada siang maupun malam hari",
      "Surat konfirmasi tilang elektronik dikirimkan ke alamat pemilik kendaraan rata-rata dalam waktu tiga hari kerja",
      "Jumlah rambu peringatan keberadaan kamera ETLE di Jalan Protokol Utama ditambah pada akhir bulan September",
      "Sebagian besar warga kota mengetahui informasi pemasangan kamera ETLE melalui pemberitaan media lokal"
    ],
    "answer": "A",
    "explanation": "Dinas menggeneralisasi penurunan pelanggaran di satu ruas berkamera menjadi peningkatan kesadaran disiplin di seluruh kota. Bukti bahwa pengendara hanya memindahkan rute dan pelanggarannya ke ruas jalan alternatif tanpa kamera (displacement effect) mematahkan simpulan kesadaran menyeluruh tersebut secara telak.",
    "tip": "Periksa apakah perbaikan di satu titik pengawasan hanya terjadi karena masalahnya berpindah ke titik lain yang tidak diawasi."
  },
  {
    "id": "tiu-ind-056",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "sedang",
    "prompt": "Manajemen sebuah rumah sakit daerah merenovasi bangsal rawat inap bedah di lantai 3 dengan memaksimalkan pencahayaan alami, meredam kebisingan koridor, dan menambahkan akses pandangan ke taman penyembuhan. Selama enam bulan pascarenovasi, rata-rata lama rawat pasien pascaoperasi di lantai 3 turun 1,2 hari dibandingkan tahun sebelumnya. Manajemen menyimpulkan bahwa perbaikan tata ruang lingkungan rawat berkontribusi nyata terhadap percepatan pemulihan pasien.\nPernyataan manakah yang PALING MEMPERKUAT simpulan manajemen tersebut?",
    "options": [
      "Biaya renovasi bangsal lantai 3 lebih hemat 10% dibandingkan anggaran awal yang diajukan kontraktor",
      "Sebagian besar pengunjung pasien menyatakan ruang tunggu di lantai 3 kini terasa lebih estetik untuk difoto",
      "Rumah sakit daerah tersebut baru saja menambah jumlah tempat parkir kendaraan roda empat di halaman depan",
      "Pada periode enam bulan yang sama, bangsal bedah di lantai 2 yang menangani jenis operasi, protokol obat, dan tim dokter yang sama tetapi belum direnovasi tidak mengalami penurunan lama rawat",
      "Pada enam bulan pascarenovasi, seluruh dokter bedah mulai memakai obat bius generasi baru yang memang dikenal mempercepat masa pemulihan pasien"
    ],
    "answer": "D",
    "explanation": "Kehadiran kelompok pembanding langsung (bangsal lantai 2) dengan variabel medis terkontrol (jenis operasi, protokol obat, dan tim dokter sama) yang tidak direnovasi dan lama rawatnya stagnan sangat menguatkan bahwa faktor pembeda (renovasi tata ruang) berkontribusi nyata terhadap penurunan lama rawat.",
    "tip": "Bedakan opsi penguat dan opsi pelemah dengan cermat: penyebab alternatif medis akan melemahkan, sementara kelompok kontrol tanpa perubahan akan menguatkan."
  },
  {
    "id": "tiu-ind-057",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "sedang",
    "prompt": "Pada awal semester ganjil, SMA Nusantara secara bersamaan menerapkan tiga kebijakan baru: memundurkan jam masuk sekolah dari pukul 07.00 menjadi pukul 07.30, menyediakan sarapan bergizi gratis bagi seluruh siswa sebelum jam pertama, serta mewajibkan penyimpanan ponsel di loker selama pelajaran berlangsung. Pada akhir semester, rata-rata skor asesmen akhir siswa naik 9 poin dibandingkan semester sebelumnya. Kepala sekolah pun menyimpulkan bahwa pemunduran jam masuk 30 menit terbukti menjadi penyebab tunggal kenaikan prestasi belajar siswa.\nKelemahan paling mendasar dari argumen kepala sekolah tersebut adalah ...",
    "options": [
      "Tiga kebijakan diterapkan secara bersamaan dalam semester yang sama sehingga dampak pemunduran jam masuk tidak dapat dipisahkan secara tunggal dari pengaruh sarapan bergizi dan pembatasan ponsel",
      "Kenaikan skor asesmen sebesar 9 poin tidak mungkin terjadi pada siswa sekolah menengah atas dalam satu semester",
      "Pemunduran jam masuk 30 menit tidak pernah memberikan manfaat apa pun terhadap kebugaran tidur remaja",
      "Siswa sekolah menengah seharusnya tidak diperbolehkan menerima sarapan di lingkungan sekolah",
      "Evaluasi hasil belajar hanya boleh dilakukan setelah kebijakan berjalan minimal sepuluh tahun berturut-turut"
    ],
    "answer": "A",
    "explanation": "Ketika tiga intervensi yang sama-sama berpotensi meningkatkan konsentrasi belajar (jam masuk lebih siang, sarapan bergizi, pembatasan ponsel) dijalankan serentak, kontribusi masing-masing variabel menjadi tercampur (confounded). Mengklaim salah satunya sebagai penyebab tunggal tanpa pengujian terpisah adalah cacat penalaran induktif yang mendasar.",
    "tip": "Setiap kali beberapa perubahan diterapkan bersamaan lalu satu pihak mengklaim satu penyebab tunggal, identifikasi masalah variabel yang bercampur (confounding)."
  },
  {
    "id": "tiu-ind-058",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "sulit",
    "prompt": "Rekapitulasi kecelakaan lalu lintas di sebuah kabupaten sepanjang tahun 2025 mencatat bahwa 78% pengendara sepeda motor yang terlibat kecelakaan sedang mengenakan helm, sedangkan hanya 22% yang tidak mengenakan helm. Berdasarkan data tersebut, seorang penulis kolom opini menyimpulkan bahwa mengenakan helm justru membuat pengendara sepeda motor lebih berisiko mengalami kecelakaan lalu lintas.\nFakta manakah yang PALING MELEMAHKAN simpulan penulis kolom opini tersebut?",
    "options": [
      "Sebagian besar helm yang dijual di toko perlengkapan otomotif kabupaten tersebut telah memenuhi standar nasional",
      "Lebih dari 92% dari seluruh pengendara sepeda motor yang melintas di jalanan kabupaten tersebut mengenakan helm, sehingga secara proporsional tingkat kecelakaan pada pengendara tanpa helm justru lebih tinggi",
      "Kepolisian daerah menggelar operasi ketertiban lalu lintas selama dua pekan setiap menjelang hari raya",
      "Mayoritas kecelakaan sepeda motor di kabupaten tersebut terjadi pada ruas jalan antar-kecamatan saat jam berangkat kerja",
      "Pengendara sepeda motor yang mengenakan helm umumnya juga menyalakan lampu utama kendaraan pada siang hari"
    ],
    "answer": "B",
    "explanation": "Penulis kolom terjebak kekeliruan mengabaikan ukuran populasi dasar (base rate fallacy). Jika >92% pengendara di jalan mengenakan helm tetapi hanya menyumbang 78% kecelakaan, sementara <8% pengendara tanpa helm menyumbang 22% kecelakaan, maka secara rasio per pengguna risiko kecelakaan pada pengendara tanpa helm justru hampir tiga kali lipat lebih tinggi.",
    "tip": "Hati-hati terhadap persentase kasus tanpa mengetahui proporsi populasi dasarnya (base rate); angka absolut besar bisa jadi berasal dari kelompok populasi yang jauh lebih besar."
  },
  {
    "id": "tiu-ind-059",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "sulit",
    "prompt": "Dinas Koperasi menjalankan program digitalisasi pembukuan dan sistem peringatan dini cicilan bagi 12 koperasi simpan pinjam binaan selama dua tahun. Hasilnya, rata-rata rasio kredit macet di ke-12 koperasi tersebut turun dari 8,5% menjadi 3,9%. Dinas menyimpulkan bahwa sistem digitalisasi pembukuan dan peringatan dini cicilan tersebut berperan utama dalam menekan kredit macet koperasi.\nPernyataan manakah yang PALING MEMPERKUAT simpulan dinas tersebut?",
    "options": [
      "Selama dua tahun tersebut, koperasi binaan menghapus seluruh pinjaman usaha mikro berisiko tinggi dan hanya melayani pegawai berpenghasilan tetap",
      "Pemerintah pusat meluncurkan bantuan pelunasan utang bagi seluruh debitur usaha kecil di kabupaten tersebut pada tahun pertama program",
      "Perangkat lunak pembukuan digital yang digunakan ke-12 koperasi binaan dikembangkan oleh perguruan tinggi lokal dengan tampilan sederhana",
      "Jumlah pengurus yang hadir dalam upacara peluncuran program digitalisasi mencapai lebih dari 200 orang",
      "Selama dua tahun yang sama, ke-12 koperasi binaan tetap menyalurkan pinjaman ke segmen anggota yang sama di tengah ekonomi lokal yang stagnan, sementara koperasi non-binaan di kabupaten tersebut masih mencatat rasio kredit macet di atas 8%"
    ],
    "answer": "E",
    "explanation": "Bukti bahwa tidak ada perubahan segmen debitur maupun ledakan ekonomi lokal disertai kelompok pembanding (koperasi non-binaan di kabupaten yang sama) yang rasio kredit macetnya tetap di atas 8% memperkuat argumen dari dua sisi sekaligus: menyingkirkan penyebab alternatif dan mengonfirmasi efektivitas pendampingan.",
    "tip": "Penguat terbaik bagi argumen induktif adalah fakta yang menyingkirkan penyebab alternatif sekaligus menunjukkan perbandingan dengan kelompok tanpa perlakuan."
  },
  {
    "id": "tiu-ind-060",
    "subPattern": "evaluasi-kekuatan-argumen-induktif",
    "difficulty": "sulit",
    "prompt": "Sebuah lembaga riset bisnis mewawancarai 80 pemilik kedai kopi independen di kota metropolitan yang berhasil bertahan beroperasi lebih dari lima tahun. Hasilnya menunjukkan 85% dari kedai kopi yang bertahan tersebut mengusung konsep interior minimalis serba putih. Peneliti menyimpulkan bahwa pemilihan konsep interior minimalis serba putih merupakan faktor kunci penentu daya tahan bisnis kedai kopi.\nPernyataan manakah yang PALING MELEMAHKAN argumen induktif peneliti tersebut?",
    "options": [
      "Sebagian besar pelanggan kedai kopi berusia 20 hingga 35 tahun menyukai suasana tempat duduk yang terang untuk bekerja dengan laptop",
      "Biaya cat dan perawatan interior minimalis serba putih relatif mudah ditemukan di pasar material bangunan kota",
      "Penelitian tersebut tidak memasukkan data ratusan kedai kopi yang bangkrut sebelum tahun kelima, padahal sekitar 85% dari kedai kopi yang tutup tersebut juga mengusung konsep interior minimalis serba putih",
      "Sebanyak 15% kedai kopi yang bertahan lebih dari lima tahun tersebut mengusung konsep interior bernuansa kayu tradisional",
      "Wawancara terhadap 80 pemilik kedai kopi dilakukan secara langsung oleh tim peneliti terlatih selama tiga bulan"
    ],
    "answer": "C",
    "explanation": "Argumen peneliti mengandung bias kelangsungan hidup (survivorship bias): hanya meneliti sampel yang berhasil bertahan tanpa memeriksa kelompok yang gagal. Bukti bahwa proporsi interior minimalis serba putih pada kedai yang bangkrut sama tingginya (~85%) meruntuhkan kesimpulan karena menunjukkan desain minimalis sekadar tren umum industri dan bukan pembeda daya tahan bisnis.",
    "tip": "Jika suatu argumen hanya mengamati pihak yang 'berhasil/bertahan' lalu menunjuk satu ciri umum sebagai kunci sukses, periksa apakah pihak yang 'gagal' juga memiliki ciri yang sama."
  }
];
