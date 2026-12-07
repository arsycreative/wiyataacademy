import type { TkpQuestionDraft } from "@/modules/question-bank/domain/question";

export const tikBatch4AdaptasiEtisDrafts: readonly TkpQuestionDraft[] = [
  {
    id: "tkp-tik-096",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "mudah",
    prompt:
      "Instansi Anda baru saja mengintegrasikan lima aplikasi layanan internal ke dalam satu portal GovTech berbasis Single Sign-On (SSO). Pada pekan pertama penerapan, beberapa rekan senior kesulitan menavigasi menu baru sehingga rekap laporan bulanan seksi mulai melambat. Sebagai ASN yang lebih cepat menguasai antarmuka portal tersebut, tindakan paling tepat Anda adalah ...",
    options: [
      "Mempelajari tuntas alur portal baru, menyusun lembar panduan ringkas bergambar yang mudah dibaca, lalu menginisiasi sesi pendampingan praktik bersama rekan senior agar seluruh tim dapat bekerja mandiri secara tepat waktu.",
      "Membantu menyelesaikan sebagian tugas input laporan milik rekan senior yang paling tertinggal terlebih dahulu agar target bulanan seksi tidak terlambat, lalu menyarankan mereka menonton video tutorial pusat di waktu luang.",
      "Menyampaikan daftar fitur yang membingungkan kepada tim TI pusat sambil menunggu pembaruan tampilan antarmuka agar lebih ramah bagi seluruh pegawai.",
      "Fokus menuntaskan seluruh target laporan bagian sendiri dengan cepat melalui portal SSO baru agar menjadi contoh nyata bahwa sistem tersebut sebenarnya mudah digunakan.",
      "Menyarankan rekan senior untuk sementara tetap mengolah data di berkas lembar kerja lama lalu menugaskan tenaga magang menyalinnya ke portal baru.",
    ],
    optionScores: [5, 4, 3, 2, 1],
    answer: "A",
    explanation:
      "Skor 5 menunjukkan adaptasi teknologi yang efektif sekaligus kepemimpinan kolaboratif lintas generasi: tidak sekadar cepat menguasai portal SSO untuk diri sendiri, tetapi memberdayakan rekan senior melalui panduan visual praktis dan pendampingan langsung agar kemandirian tim terbentuk. Skor 4 sudah peduli pada ketepatan target unit dengan membantu input sementara, namun mengambil alih pekerjaan belum menyelesaikan akar hambatan literasi digital rekan senior.",
    tip: "Adaptasi sistem baru yang paling efektif memadukan penguasaan cepat secara mandiri dengan pemberdayaan rekan kerja agar seluruh unit ikut naik kelas.",
  },
  {
    id: "tkp-tik-097",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Instansi Anda mewajibkan penggunaan Tanda Tangan Elektronik (TTE) tersertifikasi BSrE untuk seluruh surat keputusan dan disposisi dinas guna mendukung efisiensi SPBE. Namun, atasan langsung Anda yang senior masih meminta setiap surat bertanda tangan elektronik dicetak ulang, dibubuhi tanda tangan basah, lalu dipindai kembali karena khawatir keabsahan TTE dipertanyakan saat pemeriksaan auditor. Sikap paling tepat Anda adalah ...",
    options: [
      "Mengikuti permintaan atasan tanpa sanggahan karena menjaga kelancaran arahan pimpinan lebih penting daripada memperdebatkan prosedur administrasi digital.",
      "Menjelaskan secara sopan bahwa TTE tersertifikasi sudah sah secara hukum di mata auditor sehingga pencetakan ganda hanya memboroskan anggaran kertas, lalu menyerahkan keputusan akhir sepenuhnya kepada atasan.",
      "Memaparkan secara santun dasar hukum keabsahan TTE tersertifikasi BSrE sesuai regulasi SPBE dan UU ITE, lalu mendampingi atasan mempraktikkan verifikasi kode QR dokumen TTE serta menawarkan uji koordinasi singkat bersama inspektorat agar beliau yakin beralih penuh tanpa cetak ganda.",
      "Menolak mencetak ulang dokumen tersebut secara tegas dengan melampirkan surat edaran kewajiban TTE agar atasan mematuhi ketentuan instansi.",
      "Tetap menerbitkan surat ber-TTE sesuai aturan SPBE dan membiarkan bagian tata usaha yang mengurus permintaan tanda tangan basah jika atasan masih bersikeras.",
    ],
    optionScores: [1, 4, 5, 3, 2],
    answer: "C",
    explanation:
      "Skor 5 mengedepankan komunikasi persuasif berbasis regulasi, empati terhadap kekhawatiran risiko audit pimpinan, serta pendampingan teknis langsung cara verifikasi dokumen TTE sehingga transisi digital berjalan tuntas tanpa konflik hierarki. Skor 4 sudah santun menyampaikan dasar hukum dan efisiensi anggaran, tetapi belum memberi pembuktian praktis maupun pendampingan yang meredakan kekhawatiran atasan.",
    tip: "Atasi keraguan pimpinan terhadap sistem digital baru dengan dasar regulasi yang santun, demonstrasi verifikasi langsung, dan pendekatan kolaboratif.",
  },
  {
    id: "tkp-tik-098",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Satu minggu sebelum batas akhir pengisian Sasaran Kinerja Pegawai (SKP), aplikasi e-Kinerja terintegrasi SPBE merilis pembaruan besar pada struktur indikator dan tata letak pengisian. Di ruang kerja, muncul keluhan lintas generasi yang saling menyalahkan pengembang sistem dan berencana menunda pengisian hingga hari terakhir sambil berharap ada perpanjangan tenggat. Respons paling konstruktif Anda adalah ...",
    options: [
      "Ikut menunggu pengumuman resmi perpanjangan tenggat karena pembaruan mendadak memang berisiko menyebabkan kesalahan pengisian massal.",
      "Segera menyelesaikan pengisian SKP pribadi Anda secepat mungkin dan menyimpannya sebagai bukti kepatuhan jika nanti terjadi gangguan jaringan menjelang tenggat.",
      "Mengusulkan kepada kepala bagian agar segera mengirim surat protes resmi ke pengelola aplikasi supaya antarmuka dikembalikan ke versi sebelumnya.",
      "Mencoba mengisi SKP lebih awal untuk memetakan perubahan struktur indikator, lalu membagikan catatan singkat mengenai letak menu baru di grup kerja agar rekan lain lebih mudah memulai.",
      "Mengeksplorasi pembaruan struktur indikator lebih awal, mengonfirmasi poin yang rancu ke pengelola kepegawaian, lalu merangkum panduan langkah demi langkah serta membuka sesi klinik singkat di unit agar seluruh pegawai selesai tepat waktu tanpa panik.",
    ],
    optionScores: [1, 2, 3, 4, 5],
    answer: "E",
    explanation:
      "Skor 5 mengubah situasi keluhan kolektif menjadi aksi adaptif terstruktur: proaktif menguji pembaruan, memvalidasi ketentuan rancu ke unit berwenang agar tidak menyebarkan tafsir keliru, serta memfasilitasi pendampingan bersama demi ketepatan tenggat seluruh unit. Skor 4 sudah inisiatif memetakan fitur baru dan berbagi catatan di grup, namun belum memvalidasi bagian yang rancu maupun mendampingi rekan yang kesulitan praktik.",
    tip: "Saat pembaruan sistem memicu kepanikan menjelang tenggat, jadilah pemecah masalah dengan memvalidasi aturan ke sumber resmi lalu memandu tim bergerak bersama.",
  },
  {
    id: "tkp-tik-099",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Melalui kebijakan integrasi portal ASN Digital berbasis SSO, seluruh pegawai diwajibkan memutakhirkan data kepegawaian dan mengajukan layanan cuti secara mandiri. Seorang rekan pranata senior di unit kecamatan terpencil mengaku kesulitan memindai dokumen dan melakukan verifikasi wajah, sehingga berniat menyerahkan kata sandi akunnya kepada jasa pengetikan daring di luar kantor agar segera beres. Tindakan paling tepat Anda adalah ...",
    options: [
      "Menolak rencana tersebut karena berbahaya bagi keamanan akun, lalu menyarankan beliau langsung menelepon layanan bantuan (helpdesk) kepegawaian pusat untuk dipandu.",
      "Menjelaskan secara ramah bahaya menyerahkan kredensial SSO kepada pihak luar, lalu meluangkan waktu mendampingi beliau secara daring melalui panggilan video langkah demi langkah—termasuk cara memindai berkas lewat ponsel—hingga pemutakhiran berhasil mandiri.",
      "Meminta beliau mengirimkan seluruh berkas pindaian dan kode OTP sementara kepada Anda saja agar jauh lebih aman dibandingkan diserahkan ke jasa luar kantor.",
      "Mengingatkan beliau untuk tidak memakai jasa luar kantor karena melanggar etika keamanan data, lalu mengirimkan tautan buku panduan resmi berbentuk PDF untuk dipelajari pelan-pelan.",
      "Membiarkan pilihan beliau menggunakan jasa pengetikan luar kantor asalkan segera mengganti kata sandi setelah berkas kepegawaiannya selesai diunggah.",
    ],
    optionScores: [3, 5, 2, 4, 1],
    answer: "B",
    explanation:
      "Skor 5 memadukan ketegasan prinsip keamanan kredensial dengan kepedulian nyata menjembatani kesenjangan akses rekan di wilayah terpencil melalui pendampingan video langsung hingga beliau benar-benar mandiri. Skor 4 sudah tepat mencegah risiko kebocoran akun dan membagikan rujukan resmi, tetapi sekadar mengirim dokumen PDF sering kali belum cukup membantu pegawai yang terkendala teknis di lapangan.",
    tip: "Cegah praktik menitipkan akun SSO ke pihak luar maupun sesama rekan; dampingi langsung sampai rekan mampu mengoperasikannya secara mandiri.",
  },
  {
    id: "tkp-tik-100",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Pada hari pertama penerapan penuh versi terbaru aplikasi persuratan elektronik (SRIKANDI), muncul galat (bug) pada fitur disposisi berjenjang untuk surat berkategori sangat segera. Beberapa pegawai langsung mendesak agar unit kembali ke surat kertas manual secara permanen, padahal ada surat koordinasi penanggulangan bencana yang wajib terkirim dan tercatat sah hari ini. Sebagai koordinator tata naskah unit, langkah paling tepat Anda adalah ...",
    options: [
      "Menyetujui usulan kembali ke tata persuratan manual selama sebulan penuh sembari menunggu kepastian seluruh fitur pembaruan aplikasi bebas dari galat.",
      "Memaksa seluruh surat hari ini tetap menunggu perbaikan fitur disposisi di aplikasi meski surat koordinasi bencana melewati batas waktu pengiriman.",
      "Segera melaporkan galat fitur disposisi ke tim TI disertai bukti teknis dan mengirim surat koordinasi bencana lewat jalur surat manual bernomor resmi agar tepat waktu, namun belum menjadwalkan sinkronisasi arsip digitalnya kembali setelah sistem pulih.",
      "Mengaktifkan prosedur kontinjensi resmi yang sah dan terdokumentasi untuk mengirim surat mendesak tepat waktu, mendokumentasikan bukti galat teknis untuk dilaporkan ke tim pengelola aplikasi, serta mensinkronkan pencatatan digital kembali begitu perbaikan selesai tanpa mundur dari komitmen transformasi digital.",
      "Mengirimkan surat koordinasi bencana tersebut secara informal melalui pesan WhatsApp terlebih dahulu tanpa nomor registrasi agar cepat sampai, lalu melupakan pencatatan di sistem persuratan.",
    ],
    optionScores: [3, 2, 4, 5, 1],
    answer: "D",
    explanation:
      "Skor 5 mencerminkan ketangguhan adaptasi teknologi (business continuity) yang utuh: menjaga layanan krusial tetap berjalan sah lewat prosedur kontinjensi resmi, berkontribusi pada perbaikan sistem dengan laporan galat terstruktur, serta menjamin sinkronisasi arsip digital begitu sistem pulih tanpa mundur dari transformasi digital. Skor 4 sudah sigap melaporkan galat ke tim TI dan menjaga ketepatan waktu surat bencana lewat jalur resmi, namun melewatkan sinkronisasi arsip digital sehingga kesinambungan data SPBE terputus.",
    tip: "Saat sistem baru mengalami gangguan di tengah urusan mendesak, jalankan prosedur kontinjensi yang sah, laporkan galat secara teknis, dan sinkronkan ulang begitu pulih.",
  },
  {
    id: "tkp-tik-101",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Anda ditunjuk sebagai penggerak interoperabilitas Satu Data untuk menghubungkan data terstruktur antarbidang melalui antarmuka pertukaran data (API) resmi. Namun, seorang kepala seksi senior di bidang mitra menolak membuka akses data terstruktur dan bersikeras hanya mengirim rekap dalam format PDF pindaian karena khawatir data bidangnya disalahgunakan atau kehilangan kendali otoritas. Sikap paling tepat Anda adalah ...",
    options: [
      "Mendengarkan kekhawatiran beliau dengan hormat, memaparkan mekanisme tata kelola hak akses terbatas, jejak audit (log), dan perjanjian berbagi data dalam kerangka Satu Data, lalu mengusulkan uji coba terbatas pada satu dataset prioritas bersama pimpinan agar kepercayaan terbangun secara nyata.",
      "Melaporkan sikap penolakan kepala seksi tersebut secara langsung kepada pimpinan tertinggi agar segera diterbitkan surat teguran untuk membuka seluruh akses data.",
      "Menerima pengiriman berkas PDF pindaian tersebut untuk sementara waktu sembari menjelaskan manfaat jangka panjang integrasi data agar hubungan kerja antarbidang tetap harmonis.",
      "Menyampaikan secara tegas bahwa pengiriman PDF pindaian melanggar kebijakan Satu Data dan meminta bidang Anda menunda seluruh kerja sama hingga data terstruktur diserahkan.",
      "Meminta staf junior mengetik ulang seluruh angka dari berkas PDF pindaian setiap bulan tanpa perlu berdiskusi ulang dengan kepala seksi tersebut agar pekerjaan cepat selesai.",
    ],
    optionScores: [5, 2, 4, 1, 3],
    answer: "A",
    explanation:
      "Skor 5 mengatasi resistensi birokrasi secara strategis dan etis: mengakui kekhawatiran otoritas data, menjelaskan pagar keamanan teknis (hak akses terbatas dan log audit), serta menawarkan uji coba terkendali guna membangun kepercayaan lintas generasi. Skor 4 menjaga harmoni kerja sama dan tetap mengedukasi manfaat integrasi, tetapi belum menghadirkan mekanisme transisi konkret untuk menghapus ketergantungan pada format PDF pindaian.",
    tip: "Resistensi terhadap integrasi data sering berakar pada kekhawatiran keamanan; jawab dengan jaminan tata kelola akses, log audit, dan proyek rintisan bertahap.",
  },
  {
    id: "tkp-tik-102",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "mudah",
    prompt:
      "Anda memanfaatkan perangkat AI pembuat gambar resmi untuk mempercepat produksi materi kampanye kepatuhan pajak daerah. Setelah dihasilkan, Anda melihat salah satu ilustrasi tampak sangat menyerupai gaya gambar khas seorang ilustrator lokal terkenal serta memuat teks kecil yang ejaannya kacau dan logo lembaga yang terdistorsi. Langkah paling tepat Anda adalah ...",
    options: [
      "Memperbaiki ejaan teks dan logo yang terdistorsi saja menggunakan perangkat penyunting gambar agar materi dapat segera naik tayang sesuai jadwal.",
      "Menolak menayangkan gambar tersebut, merevisi perintah (prompt) memakai gaya visual generik bebas pelanggaran hak cipta atau memanfaatkan aset desain resmi instansi, memeriksa ulang seluruh teks dan logo, serta mencantumkan keterbukaan penggunaan alat bantu sesuai pedoman publikasi.",
      "Menghapus seluruh hasil gambar AI dan memutuskan kembali memesan desain dari pihak ketiga meski berisiko melewati jadwal kampanye yang sudah diumumkan.",
      "Tetap menayangkan ilustrasi tersebut di media sosial karena gambar dihasilkan oleh mesin AI sehingga dianggap tidak melanggar hak cipta secara langsung.",
      "Mengubah warna latar belakang ilustrasi tersebut sedikit berbeda dari karya ilustrator lokal agar kemiripannya tidak mudah dikenali warganet.",
    ],
    optionScores: [3, 5, 4, 1, 2],
    answer: "B",
    explanation:
      "Skor 5 menunjukkan pemanfaatan AI generatif yang cerdas sekaligus berintegritas: menolak meniru karya berhak cipta, menjaga ketepatan identitas resmi instansi melalui penyuntingan menyeluruh, serta menerapkan transparansi publikasi tanpa kehilangan kecepatan kerja. Skor 4 sangat menjaga etika hak cipta dengan membatalkan materi bermasalah, tetapi kaku meninggalkan solusi teknologi yang etis sehingga jadwal layanan berisiko terhambat.",
    tip: "Pastikan materi visual berbantuan AI bebas dari peniruan gaya berhak cipta, akurat pada teks serta identitas resmi, dan patuh pada standar etika publikasi.",
  },
  {
    id: "tkp-tik-103",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Tim perencana unit Anda memanfaatkan model analitik data dan skrip penilaian otomatis untuk menyusun peringkat prioritas penerima bantuan permodalan UMKM. Saat menguji hasilnya, Anda menemukan pelaku usaha mikro di wilayah pedesaan secara sistematis mendapat skor sangat rendah hanya karena variabel riwayat transaksi QRIS berbobot besar, padahal banyak desa masih bergantung pada transaksi tunai. Tindakan paling tepat Anda adalah ...",
    options: [
      "Mengusulkan penghapusan total penilaian berbasis analitik data lalu mengembalikan seluruh seleksi UMKM ke metode wawancara manual.",
      "Menambahkan catatan kaki pada laporan hasil seleksi bahwa pelaku usaha pedesaan kurang memenuhi kriteria digitalisasi keuangan daerah.",
      "Menyampaikan temuan ketimpangan tersebut kepada ketua tim dan mengusulkan pengecekan manual tambahan khusus bagi pendaftar asal pedesaan yang mengajukan keberatan.",
      "Menghentikan penetapan daftar sementara, memaparkan bukti bias algoritmik pada variabel QRIS kepada tim dan pimpinan, lalu mengkalibrasi ulang bobot indikator dengan memasukkan bukti usaha luring yang adil sebelum validasi lapangan dilakukan.",
      "Tetap menggunakan peringkat hasil model analitik apa adanya karena perhitungan otomatis dianggap lebih objektif dan bebas campur tangan manusia.",
    ],
    optionScores: [2, 3, 4, 5, 1],
    answer: "D",
    explanation:
      "Skor 5 menerapkan prinsip keadilan algoritmik (algorithmic fairness) secara menyeluruh: menyadari bahwa data dan bobot yang timpang menghasilkan keputusan diskriminatif, lalu memperbaiki rancangan indikator sejak hulu sebelum kebijakan ditetapkan. Skor 4 peka terhadap ketimpangan dan memberi jalur koreksi bagi warga yang protes, namun masih reaktif karena membiarkan bias sistem tetap merugikan warga desa yang tidak mengajukan keberatan.",
    tip: "Otomasi analitik tidak otomatis netral; selalu audit potensi bias variabel terhadap kelompok minim akses digital sebelum hasil dijadikan dasar kebijakan.",
  },
  {
    id: "tkp-tik-104",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Rekan kerja Anda merancang alur otomasi penyusunan draf surat keterangan berbasis mail-merge dan asisten teks AI yang memangkas waktu kerja hingga empat kali lipat. Saat hendak mendaftarkan inovasi tersebut pada kompetisi ASN Berinovasi tingkat kementerian, ia berniat menyembunyikan peran AI agar terkesan murni pemrograman manual sekaligus melewatkan uji coba pada kasus data anomali demi cepat mendaftar. Sikap paling tepat Anda adalah ...",
    options: [
      "Mengapresiasi inovasi efisiensinya, lalu mengajaknya bersikap transparan mengenai peran AI dalam dokumentasi karya, menguji keandalan alur pada kasus data anomali, serta menambahkan mekanisme verifikasi manusia (human-in-the-loop) sebelum didaftarkan.",
      "Mengingatkan rekan secara pribadi bahwa menyembunyikan penggunaan AI melanggar integritas kompetisi dan menyarankan agar ia menuliskan keterangan penggunaan AI dengan jujur di berkas pendaftaran.",
      "Menyarankan rekan tetap mendaftarkan inovasinya sesuai jadwal saat ini, lalu baru menambahkan penjelasan peran AI jika dewan juri menanyakannya saat presentasi.",
      "Mendukung penuh pendaftaran inovasi tersebut apa adanya karena yang terpenting bagi instansi adalah dampak percepatan layanan dan peluang meraih penghargaan.",
      "Melaporkan rencana ketidakjujuran rekan tersebut secara diam-diam ke panitia kompetisi agar nama baik instansi tidak tercoreng di kemudian hari.",
    ],
    optionScores: [5, 4, 3, 1, 2],
    answer: "A",
    explanation:
      "Skor 5 memadukan apresiasi terhadap inovasi dengan keteguhan etika transparansi dan mutu teknis: mendorong keterbukaan penggunaan AI sekaligus memastikan keandalan sistem pada kasus tepi dan pengawasan manusia sebelum disebarluaskan. Skor 4 sudah tegas menegakkan kejujuran dalam pelaporan karya, tetapi belum mengajak rekan menyempurnakan aspek pengujian anomali dan kontrol kualitas manusianya.",
    tip: "Inovasi berbasis AI yang unggul bersifat transparan tentang perannya, teruji pada data anomali, dan selalu menjaga kendali verifikasi di tangan manusia.",
  },
  {
    id: "tkp-tik-105",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Anda ditugaskan menerjemahkan dan menyusun ringkasan eksekutif pedoman teknis kerja sama internasional berbahasa Inggris setebal 80 halaman dalam dua hari kerja. Anda memanfaatkan mesin penerjemah AI untuk mempercepat draf awal. Melihat hasil terjemahannya sudah mengalir lancar, rekan tim menyarankan agar berkas tersebut langsung diedarkan ke seluruh OPD agar tidak membuang waktu. Sikap paling tepat Anda adalah ...",
    options: [
      "Langsung mengedarkan hasil terjemahan AI tersebut ke seluruh OPD karena tata bahasanya sudah rapi dan tenggat waktu sangat sempit.",
      "Mengedarkan terjemahan mentah AI terlebih dahulu disertai imbauan agar masing-masing OPD memeriksa sendiri istilah teknis yang terasa janggal.",
      "Mengusulkan penundaan distribusi hingga minggu depan agar seluruh 80 halaman diterjemahkan ulang dari nol secara manual tanpa bantuan AI sama sekali.",
      "Meninjau ulang bagian ringkasan eksekutifnya saja secara manual sebelum diedarkan, sementara bagian lampiran teknis dibiarkan mengikuti terjemahan AI.",
      "Memanfaatkan draf AI sebagai percepatan awal, lalu memverifikasi seluruh istilah hukum, angka, dan klausul teknis krusial terhadap naskah asli bersama rekan/ahli terkait serta menambahkan keterangan revisi sebelum naskah final diedarkan.",
    ],
    optionScores: [1, 2, 4, 3, 5],
    answer: "E",
    explanation:
      "Skor 5 memaksimalkan efisiensi AI secara bertanggung jawab melalui prinsip human-in-the-loop: memakai AI untuk mempercepat draf awal, lalu mengaudit presisi terminologi hukum, angka, dan klausul vital agar tidak memicu salah tafsir kebijakan antar-OPD. Skor 4 menunjukkan kehati-hatian tinggi terhadap akurasi naskah, tetapi menolak manfaat percepatan AI sehingga mengorbankan ketepatan tenggat kerja.",
    tip: "Bahasa terjemahan AI yang tampak lancar tetap rawan meleset pada istilah hukum dan teknis; selalu lakukan verifikasi substansi terhadap naskah sumber.",
  },
  {
    id: "tkp-tik-106",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Instansi Anda mulai menguji coba sistem penyaringan otomatis berbasis AI untuk mengelompokkan ribuan proposal hibah kegiatan masyarakat. Saat melakukan pemantauan, Anda mendapati algoritma menolak otomatis sejumlah proposal sah dari komunitas adat karena struktur bahasa dan format uraian mereka tidak seragam dengan sampel dokumen perkotaan yang digunakan saat melatih AI. Langkah paling tepat Anda adalah ...",
    options: [
      "Menerima hasil penyaringan AI tersebut sebagai standar baru yang mendorong komunitas adat segera menyesuaikan format proposalnya pada tahun anggaran berikutnya.",
      "Mengirimkan surat pemberitahuan penolakan otomatis kepada komunitas adat tersebut disertai tautan templat proposal baku agar mereka mendaftar ulang jika masih sempat.",
      "Menahan status penolakan otomatis tersebut, meninjau substansi proposal komunitas adat secara manual berdasarkan kriteria regulasi resmi, serta melaporkan temuan bias representasi data latih kepada tim pengembang agar algoritma disempurnakan dan jalur verifikasi manusia tetap dipertahankan.",
      "Memasukkan kembali seluruh proposal komunitas adat yang tertolak ke tahap berikutnya tanpa pemeriksaan substansi sebagai bentuk kompensasi atas kesalahan sistem AI.",
      "Meminta pimpinan menonaktifkan seluruh sistem penyaringan AI secara permanen dan mengembalikan pemeriksaan ribuan proposal secara manual sepenuhnya.",
    ],
    optionScores: [1, 2, 5, 3, 4],
    answer: "C",
    explanation:
      "Skor 5 menegakkan keadilan pelayanan publik sekaligus memperbaiki tata kelola teknologi: mencegah warga tersingkir akibat bias data latih, menilai proposal berdasarkan substansi regulasi, dan menindaklanjuti perbaikan sistem serta menjaga kendali verifikasi manusia. Skor 4 berpihak pada keadilan warga dengan menghentikan sistem yang bias, tetapi langkah mematikan otomasi secara total tanpa upaya kalibrasi menghilangkan manfaat efisiensi untuk ribuan berkas lain.",
    tip: "Jangan biarkan keputusan otomatis AI menggugurkan hak warga tanpa tinjauan manusia; koreksi kasus terdampak sekaligus perbaiki bias data latih sistemnya.",
  },
  {
    id: "tkp-tik-107",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Anda mengembangkan skrip otomasi analitik untuk mengolah ribuan baris data pemantauan harga pangan harian dari seluruh pasar daerah menjadi rekomendasi cepat. Melihat demonstrasi awalnya yang impresif, pimpinan langsung meminta hasil keluaran skrip tersebut dipakai sebagai dasar keputusan operasi pasar besok pagi, padahal skrip Anda belum melewati pengujian rekan sejawat (peer review), validasi data anomali, dan dokumentasi rumus yang memadai. Sikap paling profesional Anda adalah ...",
    options: [
      "Langsung menyerahkan hasil keluaran skrip tersebut malam ini demi memenuhi ekspektasi cepat pimpinan, lalu diam-diam memperbaiki skripnya di akhir pekan.",
      "Menyampaikan secara jujur dan santun kepada pimpinan mengenai status skrip yang masih tahap uji coba, melakukan verifikasi silang cepat terhadap angka kunci pasar bersama analis senior untuk kebutuhan rapat besok, serta menjadwalkan validasi teknis dan dokumentasi penuh sebelum dijadikan sistem resmi.",
      "Menolak menggunakan hasil skrip sama sekali untuk rapat besok dan meminta pimpinan menunda keputusan operasi pasar hingga pengujian teknis selesai pekan depan.",
      "Menyerahkan hasil keluaran skrip tersebut kepada pimpinan dengan menyisipkan catatan tertulis di sampul laporan bahwa angka masih bersifat estimasi awal.",
      "Menjalankan skrip berulang kali pada perangkat pribadi Anda untuk memastikan tidak ada pesan galat program, lalu mengirimkannya ke pimpinan tanpa melibatkan analis lain.",
    ],
    optionScores: [1, 5, 3, 4, 2],
    answer: "B",
    explanation:
      "Skor 5 menunjukkan akuntabilitas ilmiah dan ketangkasan kerja ASN: jujur atas keterbatasan perangkat otomasi baru agar kebijakan publik tidak meleset, tetap menyediakan data terverifikasi lewat pengecekan silang bersama analis senior demi ketepatan waktu operasi pasar, serta merancang standar tata kelola pengujian penuh. Skor 4 sudah transparan memberi catatan batasan pada pimpinan, namun tetap menyerahkan angka yang belum tervalidasi untuk keputusan berdampak luas.",
    tip: "Otomasi data untuk kebijakan publik wajib melewati validasi anomali dan tinjauan sejawat; jujurlah soal kesiapan alat sembari memberi solusi verifikasi cepat yang aman.",
  },
  {
    id: "tkp-tik-108",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "mudah",
    prompt:
      "Saat menjalankan pola kerja fleksibel (hybrid) di sebuah ruang publik sambil menunggu jadwal koordinasi dinas luar, Anda perlu segera meninjau dokumen daftar peserta seleksi jabatan internal berstatus terbatas melalui ruang kerja awan (cloud) instansi. Sinyal seluler di tempat tersebut lemah, sedangkan tersedia jaringan Wi-Fi gratis ruang publik tanpa kata sandi. Tindakan paling aman dan efektif Anda adalah ...",
    options: [
      "Menunda peninjauan dokumen tersebut sepenuhnya hingga kembali ke kantor keesokan harinya meski melewati waktu pembahasan rapat sore ini.",
      "Tetap memakai Wi-Fi publik gratis tersebut asalkan Anda menggunakan mode penyamaran (incognito) pada peramban agar jejak akses tidak tersimpan.",
      "Tidak mengakses dokumen terbatas lewat Wi-Fi publik terbuka, berpindah ke titik dengan sinyal seluler lebih stabil menggunakan tethering pribadi serta koneksi VPN resmi instansi, dan mengatur posisi layar agar tidak terlihat orang sekitar.",
      "Menggunakan Wi-Fi publik sebentar khusus untuk mengunduh berkas ke laptop terlebih dahulu, lalu segera memutus jaringan saat membaca isinya.",
      "Menghubungkan laptop ke Wi-Fi publik gratis tersebut agar pekerjaan cepat selesai karena situs ruang kerja awan instansi sudah menggunakan alamat HTTPS.",
    ],
    optionScores: [4, 2, 5, 3, 1],
    answer: "C",
    explanation:
      "Skor 5 menerapkan keamanan siber adaptif secara utuh dalam kerja hybrid: menghindari risiko penyadapan jaringan terbuka, aktif mencari koneksi seluler aman berbalut VPN resmi agar tugas tetap selesai tepat waktu, sekaligus menjaga keamanan fisik layar (shoulder surfing). Skor 4 patuh melindungi kerahasiaan data dengan menghindari Wi-Fi terbuka, namun kurang adaptif mencari alternatif koneksi aman sehingga mengganggu jadwal kerja.",
    tip: "Saat bekerja hybrid di ruang publik, hindari Wi-Fi terbuka untuk dokumen terbatas; gunakan koneksi pribadi dengan VPN resmi dan jaga privasi layar.",
  },
  {
    id: "tkp-tik-109",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Untuk memudahkan koordinasi tim lapangan selama kerja hybrid, seorang rekan mengunggah satu folder berisi pindaian sertifikat tanah warga dan fotokopi KTP pemohon ke layanan penyimpanan awan (cloud) pribadi gratis dengan pengaturan tautan 'siapa saja yang memiliki tautan dapat melihat'. Saat tautan dibagikan di grup tim, tindakan paling tepat Anda adalah ...",
    options: [
      "Mengunduh berkas yang Anda perlukan saja dari tautan tersebut dan mengingatkan rekan agar tidak meneruskan tautannya ke grup luar.",
      "Membiarkannya karena tautan penyimpanan awan tersebut cukup acak dan hanya dibagikan di dalam grup WhatsApp internal tim lapangan.",
      "Meminta rekan segera mengubah pengaturan tautan menjadi hanya dapat diakses oleh alamat surel anggota tim di layanan cloud pribadi tersebut.",
      "Menegur rekan secara sopan agar segera menonaktifkan tautan terbuka dan menghapus data warga dari akun cloud pribadi karena melanggar ketentuan UU PDP.",
      "Segera menghubungi rekan untuk menutup akses publik dan menghapus data warga dari cloud pribadi sesuai UU PDP, lalu membantunya memindahkan folder ke penyimpanan awan resmi instansi dengan pembatasan hak akses berbasis akun dinas dan masa berlaku akses.",
    ],
    optionScores: [2, 1, 3, 4, 5],
    answer: "E",
    explanation:
      "Skor 5 bertindak cepat memitigasi risiko kebocoran data pribadi warga di cloud pribadi sesuai UU PDP sekaligus menyediakan solusi migrasi yang aman dan praktis di infrastruktur resmi instansi agar kerja tim lapangan tetap lancar. Skor 4 tegas menegakkan kepatuhan penghapusan data dari cloud pribadi secara santun, tetapi belum membantu menyediakan saluran berbagi dokumen lapangan yang aman sebagai penggantinya.",
    tip: "Dokumen identitas warga tidak boleh disimpan di cloud pribadi bertautan terbuka; segera tutup aksesnya dan migrasikan ke repositori resmi berizin terbatas.",
  },
  {
    id: "tkp-tik-110",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Instansi Anda baru saja mengaktifkan autentikasi multifaktor (MFA) berbasis notifikasi aplikasi pada akun SSO dinas. Pada pukul 22.30 malam saat Anda sedang beristirahat dan tidak membuka sistem apa pun, ponsel Anda menerima tiga notifikasi permintaan persetujuan masuk secara berturut-turut dalam dua menit. Respons paling tepat Anda adalah ...",
    options: [
      "Menolak seluruh permintaan persetujuan MFA tersebut, menandainya sebagai aktivitas mencurigakan, segera mengganti kata sandi SSO karena menandakan kredensial awal kemungkinan telah bocor, serta melaporkan indikasi serangan MFA fatigue ke tim keamanan TI esok pagi atau lewat kanal insiden.",
      "Menolak seluruh permintaan notifikasi MFA tersebut lalu mematikan sementara koneksi internet ponsel agar tidak terganggu hingga pagi hari.",
      "Membiarkan notifikasi tersebut kedaluwarsa dengan sendirinya dan baru mengganti kata sandi jika kejadian serupa terulang pada minggu depan.",
      "Menyetujui salah satu notifikasi karena mengira sistem pusat sedang melakukan sinkronisasi data otomatis rutin pada malam hari.",
      "Menolak dua notifikasi pertama, namun karena notifikasi ketiga terus muncul, Anda menyetujuinya agar peringatan berhenti lalu segera memeriksa riwayat masuk besok pagi.",
    ],
    optionScores: [5, 4, 3, 1, 2],
    answer: "A",
    explanation:
      "Skor 5 memahami pola serangan MFA fatigue secara mendalam: menolak akses ilegal, menyadari bahwa munculnya permintaan MFA berarti kata sandi tahap pertama sudah dikuasai pihak luar sehingga wajib segera diganti, serta melapor ke tim TI untuk pemeriksaan log serangan. Skor 4 sudah tepat menolak akses tak sah, namun belum melakukan langkah pemulihan kata sandi dan pelaporan insiden.",
    tip: "Notifikasi MFA beruntun yang tidak Anda picu berarti kata sandi Anda mungkin sudah bocor; tolak semua permintaan, segera ganti sandi, dan lapor ke tim TI.",
  },
  {
    id: "tkp-tik-111",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Saat menjadi narasumber rapat daring terbuka bersama mitra eksternal dari perangkat kerja hybrid, Anda akan membagikan layar (screen share) paparan statistik layanan publik. Sesaat sebelum menekan tombol berbagi layar, Anda menyadari jendela obrolan internal dan tabel daftar identitas pelapor pelanggaran (whistleblower) masih terbuka di belakang jendela presentasi. Langkah paling tepat Anda adalah ...",
    options: [
      "Tetap membagikan seluruh layar (entire screen) karena jendela presentasi sudah berada di lapisan paling depan sehingga jendela lain dianggap tertutup.",
      "Memperkecil jendela obrolan dan tabel pelapor ke bilah tugas (taskbar) terlebih dahulu, lalu membagikan seluruh layar dengan berhati-hati agar tidak salah menekan tombol.",
      "Menutup tabel daftar pelapor pelanggaran terlebih dahulu, tetapi membiarkan aplikasi obrolan internal tetap menyala karena mungkin ada pesan penting dari pimpinan.",
      "Menutup sepenuhnya tabel whistleblower dan menonaktifkan notifikasi pesan pop-up, lalu memilih mode berbagi khusus satu jendela presentasi (window share) saja sebelum memulai paparan.",
      "Menunda paparan selama sepuluh menit dan meminta rekan lain menggantikan Anda mempresentasikan salindia karena khawatir terjadi kebocoran layar.",
    ],
    optionScores: [1, 3, 2, 5, 4],
    answer: "D",
    explanation:
      "Skor 5 menerapkan kebiasaan higienitas keamanan digital (cyber hygiene) yang presisi: menutup dokumen sensitif, mematikan notifikasi pop-up yang berisiko memunculkan pesan rahasia secara tiba-tiba, dan membatasi berbagi layar pada satu jendela presentasi saja. Skor 4 mengutamakan perlindungan identitas pelapor, tetapi menyerahkan tugas paparan secara mendadak kurang mencerminkan adaptasi teknis yang sigap.",
    tip: "Sebelum berbagi layar pada rapat daring, tutup berkas sensitif, senyapkan notifikasi pop-up, dan pilih fitur berbagi jendela aplikasi tertentu saja.",
  },
  {
    id: "tkp-tik-112",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Anda menerima pesan WhatsApp dari nomor baru yang memasang foto profil logo resmi dan gaya bahasa mirip teknisi vendor TI instansi. Pengirim melampirkan berkas instalasi pembaruan (.exe) dan mendesak Anda segera memasangnya di laptop dinas dalam waktu satu jam agar akun aplikasi layanan tidak terkunci secara otomatis. Tindakan paling tepat Anda adalah ...",
    options: [
      "Menanyakan nama lengkap teknisi dan nomor kontrak pengadaan vendor melalui pesan WhatsApp tersebut sebelum memutuskan mengunduh berkasnya.",
      "Tidak mengunduh maupun memasang berkas tersebut, memverifikasi langsung melalui kanal resmi tim TI internal dan pejabat pembuat komitmen terkait, serta melaporkan nomor dan berkas mencurigakan itu sebagai percobaan rekayasa sosial agar unit lain segera diperingatkan.",
      "Mengunduh berkas tersebut terlebih dahulu untuk dipindai menggunakan antivirus bawaan laptop dinas sebelum memutuskan apakah aman dipasang.",
      "Menolak memasang berkas tersebut dan langsung memblokir nomor pengirim karena meyakini pembaruan aplikasi dinas tidak pernah dikirim melalui WhatsApp.",
      "Segera memasang berkas pembaruan tersebut karena khawatir layanan masyarakat di meja Anda terhenti apabila sistem benar-benar terkunci dalam satu jam.",
    ],
    optionScores: [2, 5, 3, 4, 1],
    answer: "B",
    explanation:
      "Skor 5 menerapkan pertahanan siber berlapis terhadap serangan rekayasa sosial berkedok patch darurat: menolak eksekusi berkas tak terverifikasi, memeriksa kebenaran lewat saluran resmi internal, dan melaporkannya agar perlindungan meluas ke seluruh pegawai. Skor 4 sudah bijak melindungi perangkat pribadinya dengan memblokir pengirim, tetapi belum melapor sehingga rekan kerja lain tetap berpotensi menjadi korban serangan serupa.",
    tip: "Pembaruan perangkat lunak resmi tidak dikirim lewat berkas mentah di pesan instan; jangan diunduh, verifikasi ke tim TI resmi, dan laporkan indikasi penipuan.",
  },
  {
    id: "tkp-tik-113",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Saat menata folder ruang kerja awan (cloud) kolaboratif unit, Anda menemukan akun seorang mantan pegawai kontrak yang telah berakhir masa kerjanya tiga bulan lalu masih tercatat aktif dengan hak akses 'editor' pada folder berisi basis data kontak pemohon layanan dan arsip nota dinas internal. Sikap paling tepat Anda adalah ...",
    options: [
      "Menghubungi mantan pegawai kontrak tersebut secara pribadi untuk memintanya tidak lagi membuka folder unit karena masa kerjanya sudah berakhir.",
      "Membiarkan daftar akses tersebut hingga dilakukan audit tahunan oleh tim TI karena selama tiga bulan terakhir tidak terlihat perubahan mencurigakan pada berkas.",
      "Mengubah hak akses akun mantan pegawai tersebut dari 'editor' menjadi 'pengamat' (viewer) saja sambil menunggu arahan resmi dari atasan langsung.",
      "Segera mencabut hak akses akun mantan pegawai tersebut dari folder yang Anda kelola agar data unit tidak lagi dapat dibukanya.",
      "Segera mencabut hak akses akun tersebut sesuai prinsip hak akses minimal (least privilege), memeriksa riwayat aktivitas (audit log) sejak tanggal berhenti, melaporkan temuan ke atasan serta tim TI untuk pencabutan menyeluruh lintas sistem, dan mengusulkan daftar periksa pencabutan akses (offboarding) baku bagi unit.",
    ],
    optionScores: [2, 1, 3, 4, 5],
    answer: "E",
    explanation:
      "Skor 5 menyelesaikan celah keamanan akses secara menyeluruh dan preventif: langsung memutus akses ilegal, mengecek log audit guna memastikan tidak ada kebocoran data selama tiga bulan, berkoordinasi dengan TI untuk penutupan akun lintas sistem, serta memperbaiki celah prosedur offboarding. Skor 4 sudah cekatan mencabut akses pada folder yang terlihat, namun belum mengecek riwayat akses maupun menutup potensi akses tersisa di aplikasi lain.",
    tip: "Pencabutan hak akses pegawai yang telah berhenti (offboarding) harus tuntas lintas sistem, disertai pemeriksaan log audit dan perbaikan SOP unit.",
  },
  {
    id: "tkp-tik-114",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "mudah",
    prompt:
      "Loket pelayanan administrasi kependudukan di unit Anda telah beralih ke sistem antrean digital berbasis pemindaian kode QR melalui ponsel pintar. Suatu pagi, seorang warga lanjut usia datang jauh-jauh dari pelosok tanpa membawa ponsel pintar dan tampak kebingungan saat petugas pengamanan memintanya mendaftar lewat aplikasi. Sikap paling tepat Anda sebagai petugas layanan adalah ...",
    options: [
      "Menyarankan warga lansia tersebut pulang terlebih dahulu untuk meminta bantuan anak atau tetangganya mendaftarkan antrean daring dari rumah.",
      "Meminta warga lansia tersebut menunggu di bangku luar hingga seluruh pendaftar aplikasi daring selesai dilayani pada sore hari.",
      "Membantu mendaftarkan antrean warga lansia tersebut menggunakan ponsel pribadi Anda pada kesempatan itu tanpa mencatat kebutuhannya untuk perbaikan layanan.",
      "Menyambut beliau dengan ramah, membantu mendaftarkan antreannya melalui perangkat loket berbantuan resmi instansi, mendampingi hingga layanan tuntas, serta mengusulkan jalur prioritas pendaftaran berbantuan bagi warga lansia tanpa gawai.",
      "Menjelaskan secara tegas bahwa pendaftaran antrean digital adalah aturan wajib nasional sehingga semua pemohon tanpa terkecuali harus menggunakan ponsel pintar.",
    ],
    optionScores: [2, 3, 4, 5, 1],
    answer: "D",
    explanation:
      "Skor 5 menegaskan prinsip transformasi digital yang inklusif (no one left behind): memberikan layanan langsung yang ramah melalui perangkat resmi tanpa diskriminasi teknologi sekaligus mendorong penyediaan jalur layanan berbantuan yang terstruktur. Skor 4 sudah menunjukkan empati dengan menolong pendaftaran seketika, tetapi memakai gawai pribadi kurang sesuai tata kelola data dan belum menghasilkan perbaikan aksesibilitas berkelanjutan.",
    tip: "Digitalisasi layanan publik tidak boleh menyingkirkan kelompok rentan; sediakan bantuan registrasi melalui perangkat resmi dan usulkan jalur layanan inklusif.",
  },
  {
    id: "tkp-tik-115",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Instansi Anda baru meluncurkan situs web layanan perizinan dan pengaduan berdesain minimalis dengan warna pastel berkontras rendah, banyak poster infografis tanpa teks alternatif (alt-text), serta tombol formulir yang tidak terbaca oleh perangkat pembaca layar (screen reader). Seorang warga tunanetra menyampaikan masukan bahwa ia tidak dapat mendaftar layanan secara mandiri. Respons paling tepat Anda adalah ...",
    options: [
      "Mengapresiasi masukan warga tersebut, segera menyediakan kanal layanan alternatif ramah aksesibilitas agar kebutuhannya terpenuhi hari ini, lalu mengoordinasikan audit dan perbaikan aksesibilitas web (kontras warna, alt-text, navigasi screen reader) bersama tim TI sesuai standar inklusivitas.",
      "Meminta maaf atas kendala teknis yang dialami warga tunanetra tersebut dan membantu mengisikan formulir perizinannya secara langsung melalui sambungan telepon hingga selesai.",
      "Menyampaikan keluhan warga tersebut pada rapat evaluasi triwulanan mendatang agar dipertimbangkan saat instansi melakukan pembaruan desain situs web tahun depan.",
      "Menyarankan warga tunanetra tersebut untuk didampingi anggota keluarga saat mengakses situs web baru karena tampilan desain minimalis sudah disetujui pimpinan.",
      "Menjelaskan bahwa situs web baru masih dalam tahap penyesuaian sehingga fitur khusus penyandang disabilitas belum dapat disediakan dalam waktu dekat.",
    ],
    optionScores: [5, 4, 3, 1, 2],
    answer: "A",
    explanation:
      "Skor 5 merespons umpan balik penyandang disabilitas secara cepat sekaligus sistemik: menuntaskan hak layanan warga hari itu juga melalui kanal ramah aksesibilitas dan mengawal perbaikan standar aksesibilitas web (WCAG) agar warga tunanetra kelak dapat mengakses secara mandiri. Skor 4 sudah sigap dan empatik membantu pengisian formulir lewat telepon, tetapi belum menindaklanjuti perbaikan cacat aksesibilitas pada situs web itu sendiri.",
    tip: "Layanan digital pemerintah wajib ramah disabilitas; tangani kebutuhan mendesak warga sekaligus dorong perbaikan standar aksesibilitas antarmuka digital.",
  },
  {
    id: "tkp-tik-116",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Pendaftaran program bantuan pendidikan daerah tahun ini diwajibkan melalui formulir daring dengan unggahan pindaian berkas beresolusi tinggi. Dua hari menjelang penutupan jadwal, Anda menerima laporan bahwa warga di tiga desa berstatus blank-spot (minim sinyal internet) berkali-kali gagal mengunggah berkas sehingga terancam kehilangan hak pendaftaran. Langkah paling tepat Anda sebagai anggota panitia pelaksana adalah ...",
    options: [
      "Meminta warga dari ketiga desa tersebut datang bersama-sama ke kantor dinas kabupaten agar dapat menumpang jaringan internet kantor sebelum jadwal ditutup.",
      "Mempertahankan persyaratan unggah daring beresolusi tinggi demi menjaga keseragaman sistem dan menyarankan warga mencari titik sinyal di kecamatan tetangga.",
      "Mengoordinasikan dengan pimpinan dan tim TI untuk menurunkan batas ukuran berkas yang ramah sinyal lemah, sekaligus mengerahkan posko pengumpulan berkas luring/jemput bola bekerja sama dengan perangkat desa agar data warga terunggah resmi tepat waktu.",
      "Menutup pendaftaran sesuai jadwal bagi seluruh wilayah dan mengusulkan kuota susulan pada tahun anggaran berikutnya khusus untuk desa minim sinyal.",
      "Mengusulkan perpanjangan tenggat pendaftaran daring selama dua hari tambahan bagi ketiga desa tersebut tanpa mengubah mekanisme unggah berkas.",
    ],
    optionScores: [4, 2, 5, 1, 3],
    answer: "C",
    explanation:
      "Skor 5 memecahkan kesenjangan infrastruktur digital secara adaptif dan berkeadilan: mengoptimalkan sisi teknis aplikasi agar ramah jaringan rendah sekaligus menggandeng perangkat desa melalui layanan jemput bola luring agar hak warga di wilayah blank-spot tetap terpenuhi tepat waktu. Skor 4 menyediakan akses jaringan kantor sebagai bantuan nyata, tetapi membebani biaya dan jarak tempuh warga desa terpencil.",
    tip: "Ketika kendala sinyal mengancam keadilan akses layanan digital, kombinasikan optimasi teknis ukuran berkas dengan skema layanan luring/jemput bola resmi.",
  },
  {
    id: "tkp-tik-117",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Layanan konsultasi dan verifikasi antrean informasi kesehatan di instansi Anda selama ini sepenuhnya bertumpu pada pusat panggilan suara (call center) dan balasan pesan audio. Komunitas Teman Tuli menyampaikan keluhan bahwa mereka kesulitan mengakses informasi darurat layanan kesehatan melalui kanal yang tersedia. Tindakan paling tepat Anda sebagai koordinator layanan informasi adalah ...",
    options: [
      "Menyarankan anggota komunitas Teman Tuli datang langsung ke meja informasi kantor agar dapat berkomunikasi melalui tulisan di kertas bersama petugas.",
      "Menginisiasi penyediaan kanal layanan berbasis teks dua arah (chat resmi dan formulir respons cepat), melengkapi materi panduan darurat dengan teks tertulis serta video berbahasa isyarat/takarir (subtitle), dan menguji kemudahannya bersama perwakilan komunitas Teman Tuli.",
      "Menambahkan satu nomor layanan pesan teks sederhana untuk jam kerja reguler sambil tetap mempertahankan seluruh informasi darurat pada sistem panggilan suara.",
      "Mengusulkan pelatihan bahasa isyarat dasar bagi petugas loket tatap muka terlebih dahulu tanpa perlu mengubah sistem pusat panggilan digital yang sudah berjalan.",
      "Menjelaskan bahwa sistem pusat panggilan suara merupakan standar operasional yang berlaku umum sehingga komunitas dapat meminta bantuan juru bahasa atau kerabat saat menelepon.",
    ],
    optionScores: [2, 5, 4, 3, 1],
    answer: "B",
    explanation:
      "Skor 5 merancang transformasi komunikasi layanan publik yang benar-benar inklusif dan partisipatif: membuka kanal teks dua arah, menyediakan konten visual bertakarir/bahasa isyarat, serta melibatkan langsung komunitas Teman Tuli dalam pengujian kelayakan layanan. Skor 4 sudah berinisiatif menambahkan layanan pesan teks pada jam kerja, namun masih menyisakan celah serius pada akses informasi darurat.",
    tip: "Desain layanan informasi digital yang inklusif menyediakan alternatif multimodal (teks, visual, takarir/isyarat) dan mengujinya bersama kelompok pengguna terdampak.",
  },
  {
    id: "tkp-tik-118",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Demi mengejar target lonjakan skor indeks SPBE pada triwulan ini, pimpinan mengusulkan penutupan total seluruh loket tatap muka mulai pekan depan agar 100 persen transaksi layanan berpindah ke aplikasi digital. Padahal, data evaluasi unit Anda menunjukkan sekitar 35 persen pengguna layanan adalah petani dan pekerja sektor informal yang belum terbiasa menggunakan aplikasi ponsel. Sikap paling tepat Anda dalam rapat pimpinan adalah ...",
    options: [
      "Mendukung penuh penutupan total loket tatap muka pekan depan agar target indeks SPBE instansi segera tercapai, karena masyarakat lambat laun akan terpaksa beradaptasi.",
      "Menolak seluruh target digitalisasi layanan tersebut dan mengusulkan agar sistem loket tatap muka dipertahankan sebagai kanal utama tanpa target peralihan.",
      "Menyetujui penutupan loket tatap muka sesuai arahan pimpinan, lalu menambahkan spanduk petunjuk unduh aplikasi di depan gedung kantor.",
      "Menyampaikan data bahwa 35 persen warga belum siap beralih digital dan mengusulkan penundaan kebijakan digitalisasi hingga tingkat literasi digital masyarakat meningkat.",
      "Menyajikan data profil pengguna secara objektif kepada pimpinan, lalu mengusulkan peta jalan transisi bertahap berupa konsep layanan hibrida (anjungan mandiri berbantuan petugas di loket, pendampingan literasi digital warga, dan evaluasi berkala) sehingga target SPBE tercapai tanpa mengorbankan hak layanan masyarakat.",
    ],
    optionScores: [1, 2, 3, 4, 5],
    answer: "E",
    explanation:
      "Skor 5 menyeimbangkan ambisi transformasi digital SPBE dengan mandat etis pelayanan publik inklusif: menggunakan data objektif untuk menawarkan strategi transisi hibrida (anjungan berbantuan dan edukasi warga) sehingga adopsi digital meningkat tanpa memutus akses kelompok rentan. Skor 4 berani menyampaikan data kesiapan warga secara jujur, tetapi berhenti pada usulan penundaan pasif tanpa peta jalan transisi yang solutif.",
    tip: "Kejar target digitalisasi melalui strategi transisi hibrida berbasis data pengguna agar efisiensi SPBE berjalan seiring dengan keadilan akses warga.",
  },
  {
    id: "tkp-tik-119",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Aplikasi antrean daring fasilitas kesehatan daerah yang baru diluncurkan ternyata disalahgunakan oleh oknum perantara (calo digital) yang memborong kuota antrean pagi memakai banyak akun ganda. Akibatnya, warga kurang melek teknologi selalu kehabisan kuota dan terpaksa membayar jasa perantara tersebut. Sebagai anggota tim pengelola layanan digital, langkah paling efektif dan etis Anda adalah ...",
    options: [
      "Menghapus aplikasi antrean daring dan kembali memberlakukan sistem antrean nomor kertas manual sejak subuh agar calo digital tidak bisa beroperasi.",
      "Memasang pengumuman besar di aplikasi dan ruang tunggu yang melarang warga menggunakan jasa perantara antrean karena melanggar ketentuan.",
      "Menambah kuota harian layanan secara besar-besaran tanpa mengubah sistem verifikasi akun agar sisa slot masih kebagian oleh warga biasa.",
      "Mengusulkan perbaikan tata kelola sistem bersama tim TI berupa verifikasi identitas tunggal berbasis NIK/satu perangkat, pembatasan transaksi per akun, alokasi kuota khusus loket berbantuan bagi warga rentan/non-digital, serta penindakan tegas terhadap pola akun ganda yang terdeteksi.",
      "Meminta petugas keamanan menertibkan oknum perantara yang terlihat berada di sekitar gedung fasilitas kesehatan sambil mempertahankan sistem aplikasi seperti semula.",
    ],
    optionScores: [2, 3, 1, 5, 4],
    answer: "D",
    explanation:
      "Skor 5 mengatasi penyalahgunaan teknologi dari akar teknis dan sosial sekaligus: menutup celah akun ganda melalui validasi identitas tunggal, menjaga keadilan bagi warga non-digital melalui kuota loket berbantuan, dan menindak pola kecurangan secara sistemik. Skor 4 berusaha menertibkan pelaku di lapangan, tetapi membiarkan celah teknis aplikasi tetap terbuka bagi perantara yang beroperasi dari jarak jauh.",
    tip: "Teknologi layanan publik harus ditutup dari celah penyalahgunaan melalui validasi identitas yang adil sambil tetap menjamin kuota inklusif bagi warga non-digital.",
  },
  {
    id: "tkp-tik-120",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "mudah",
    prompt:
      "Pada pukul 23.00 malam, seorang rekan mengunggah tangkapan layar percakapan pribadi bernada emosional di grup WhatsApp resmi koordinasi lintas bidang untuk menyindir kelambanan bagian lain, lengkap dengan stiker ejekan. Beberapa anggota grup mulai membalas dengan nada tersinggung sehingga suasana koordinasi memanas. Sikap paling tepat Anda sebagai sesama anggota grup adalah ...",
    options: [
      "Ikut menimpali dengan komentar sindiran ringan agar bagian yang lamban segera merasa malu dan memperbaiki kinerjanya besok pagi.",
      "Mengambil tangkapan layar keributan grup tersebut lalu meneruskannya ke grup informal lain sebagai bahan perbincangan antarrekan.",
      "Menegur keras rekan pengunggah secara langsung di grup tersebut agar ia segera menyadari kesalahannya di hadapan seluruh anggota.",
      "Menyampaikan imbauan singkat dan santun di grup agar seluruh pihak menahan diri serta melanjutkan pembahasan kendala kerja secara tenang di jam dinas esok hari.",
      "Meredakan suasana di grup secara santun dengan mengingatkan etika komunikasi digital dan batas jam istirahat, lalu menghubungi rekan pengunggah secara pribadi keesokan pagi untuk memfasilitasi penyelesaian kendala koordinasi lewat jalur resmi antarbidang.",
    ],
    optionScores: [1, 2, 3, 4, 5],
    answer: "E",
    explanation:
      "Skor 5 menerapkan etika komunikasi digital ASN secara matang: meredam eskalasi publik di grup resmi tanpa mempermalukan siapa pun, menghormati batas waktu istirahat, serta menindaklanjuti akar masalah koordinasi secara privat dan konstruktif pada jam kerja. Skor 4 sudah bijak mendinginkan suasana grup dengan sopan, namun belum menindaklanjuti akar persoalan koordinasi yang memicu ketegangan tersebut.",
    tip: "Jaga etika komunikasi digital di grup dinas: redam konflik secara santun di ruang publik, hindari mengumbar aib percakapan pribadi, dan selesaikan akar masalah di jam kerja resmi.",
  },
  {
    id: "tkp-tik-121",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Akun media sosial resmi instansi tempat Anda bertugas dalam tim kehumasan mendadak dibanjiri ratusan komentar marah akibat beredarnya video viral potongan pendek yang menuduh petugas loket melakukan pungutan liar. Setelah ditelusuri cepat bersama tim, video tersebut ternyata rekaman lama tiga tahun lalu dari daerah lain yang diunggah ulang dengan keterangan menyesatkan (disinformasi). Langkah paling tepat Anda adalah ...",
    options: [
      "Langsung menutup kolom komentar seluruh unggahan media sosial instansi selama seminggu hingga emosi warganet mereda dengan sendirinya.",
      "Membalas beberapa komentar warganet yang paling keras dengan nada tegas bahwa mereka telah menyebarkan fitnah dan dapat diproses secara hukum.",
      "Memverifikasi bukti autentik secara cepat bersama pimpinan dan unit terkait, menerbitkan klarifikasi resmi berbasis fakta yang tenang dan empatik lengkap dengan perbandingan bukti konteks asli, mengedukasi kanal pelaporan pungli resmi instansi, serta memantau perkembangan sentimen publik secara berkala.",
      "Mengunggah pernyataan singkat di fitur cerita (story) akun instansi bahwa video yang beredar adalah hoaks tanpa menyertakan penjelasan bukti konteksnya.",
      "Mengabaikan gelombang komentar tersebut karena video itu bukan terjadi di instansi Anda sehingga dianggap akan hilang sendiri dalam beberapa hari.",
    ],
    optionScores: [2, 3, 5, 4, 1],
    answer: "C",
    explanation:
      "Skor 5 menerapkan manajemen krisis informasi digital secara profesional: respons cepat berbasis verifikasi fakta, komunikasi publik yang tenang tanpa defensif, penyajian bukti kontekstual yang jernih, sekaligus memperkuat kepercayaan publik lewat informasi kanal pengaduan resmi. Skor 4 sudah sigap merilis bantahan cepat, tetapi penyampaian tanpa bukti kontekstual di kanal sementara (story) kurang meyakinkan publik untuk mematahkan hoaks.",
    tip: "Tangani disinformasi media sosial instansi secara cepat dengan verifikasi fakta, klarifikasi tenang berbasis bukti kontekstual, dan keterbukaan kanal pengaduan.",
  },
  {
    id: "tkp-tik-122",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Saat membuka media sosial di luar jam kerja, Anda melihat rekan satu unit mengunggah video pendek mengenakan seragam dinas ASN lengkap. Dalam video tersebut, ia menirukan dan menertawakan cara bertanya warga yang kurang memahami istilah birokrasi di loket pelayanan, meski tidak menyebutkan nama warga maupun memunculkan wajahnya. Sikap paling tepat Anda adalah ...",
    options: [
      "Menghubungi rekan secara pribadi dengan santun untuk mengingatkan bahwa konten berseragam dinas yang merendahkan warga bertentangan dengan kode etik ASN serta dapat mencederai kepercayaan publik, lalu menyarankannya segera menghapus video tersebut.",
      "Menghubungi rekan secara pribadi dengan empatik, menjelaskan dampak jejak digital dan kode etik ASN ketika memakai seragam dinas, mendorongnya segera menghapus video sebelum meluas, serta mengajaknya mengalihkan kreativitas kontennya menjadi edukasi istilah layanan yang ramah dan membantu warga.",
      "Menekan tombol suka dan berkomentar lucu di unggahan tersebut karena identitas warga tidak disebutkan dan kontennya dianggap sekadar hiburan pelepas penat.",
      "Melaporkan tautan video rekan tersebut secara langsung kepada bagian kepegawaian dan inspektorat tanpa berbicara sepatah kata pun dengannya terlebih dahulu.",
      "Menuliskan komentar teguran keras di kolom komentar video publik miliknya agar menjadi pelajaran bagi warganet bahwa tidak semua ASN bersikap demikian.",
    ],
    optionScores: [4, 5, 1, 3, 2],
    answer: "B",
    explanation:
      "Skor 5 menjaga kehormatan profesi ASN dan martabat warga secara arif: menegur rekan secara privat agar tidak memperbesar polemik publik, mendorong penghapusan segera demi mitigasi krisis jejak digital, sekaligus mengarahkan bakat kreatifnya ke konten edukasi publik yang bernilai positif. Skor 4 sudah tepat dan santun mengingatkan pelanggaran kode etik secara pribadi, namun belum memberi arahan konstruktif agar kreativitas digital rekan tersalurkan secara sehat.",
    tip: "Seragam dinas di ruang digital melekat pada marwah institusi; tegur pelanggaran etika rekan secara privat dan arahkan konten menjadi edukasi publik yang bermartabat.",
  },
  {
    id: "tkp-tik-123",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sedang",
    prompt:
      "Di akun media sosial pribadi Anda yang mencantumkan identitas sebagai ASN, terjadi perdebatan panas di kolom komentar mengenai kebijakan baru pemerintah daerah yang berkaitan langsung dengan bidang kerja instansi Anda. Seorang warganet menandai akun Anda dan memancing agar Anda membocorkan kelemahan rapat internal dinas sebagai bukti bahwa kebijakan tersebut tergesa-gesa. Sikap paling tepat Anda adalah ...",
    options: [
      "Menjawab pancingan tersebut dengan membeberkan sebagian dinamika rapat internal secara tersirat agar warganet tahu Anda bersikap kritis dan objektif.",
      "Membalas komentar warganet tersebut dengan nada emosional agar ia tidak sembarangan menuduh kinerja instansi tanpa memahami beban kerja pegawai.",
      "Memilih tidak menanggapi pancingan mengenai dinamika rapat internal tersebut dan menjaga privasi percakapan dengan tidak terlibat lebih jauh di kolom komentar.",
      "Tetap tenang dan menjaga kerahasiaan pembahasan internal instansi, menyampaikan penjelasan singkat berbasis informasi publik resmi yang netral atau mengarahkan warganet ke kanal informasi/pengaduan resmi instansi, serta menyampaikan masukan publik yang konstruktif ke forum evaluasi internal.",
      "Menghapus akun media sosial pribadi Anda saat itu juga agar tidak lagi dikaitkan dengan polemik kebijakan publik apa pun.",
    ],
    optionScores: [1, 2, 4, 5, 3],
    answer: "D",
    explanation:
      "Skor 5 mencerminkan kedewasaan jejak digital ASN: teguh menjaga kerahasiaan jabatan dan netralitas di ruang publik, tetap melayani kebutuhan informasi warga melalui rujukan kanal resmi secara santun, serta menyalurkan aspirasi masyarakat ke jalur perbaikan internal yang sah. Skor 4 sudah bijak menghindari jebakan debat dan menjaga kerahasiaan internal, namun melewatkan peran konstruktif untuk mengarahkan warga ke informasi resmi dan menangkap masukan bagi perbaikan kebijakan.",
    tip: "Di media sosial pribadi, jaga batas ketat kerahasiaan internal ASN; tanggapi pancingan secara tenang dengan rujukan informasi publik resmi dan salurkan aspirasi ke jalur internal.",
  },
  {
    id: "tkp-tik-124",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Sebuah tautan situs web palsu dengan tampilan nyaris identik portal resmi instansi menyebar cepat di berbagai grup warga. Situs tersebut mengumumkan pencairan dana bantuan tunai fiktif dan meminta masyarakat mengisi NIK, nama ibu kandung, serta nomor rekening bank. Pagi ini, puluhan warga mulai mendatangi kantor dan menelepon saluran layanan dengan panik. Tindakan paling cepat dan komprehensif Anda bersama tim adalah ...",
    options: [
      "Berkoordinasi cepat dengan pimpinan, tim kehumasan, dan tim TI untuk menerbitkan peringatan bahaya penipuan (phishing) lintas kanal resmi, melayani dan mengedukasi warga yang datang agar tidak mengisi data pribadi, serta melaporkan domain situs tiruan tersebut ke instansi berwenang (Komdigi/CSIRT/kepolisian) agar segera diturunkan (takedown).",
      "Memasang spanduk pengumuman di pintu masuk kantor dan meminta petugas loket menjelaskan kepada setiap warga yang datang bahwa bantuan tunai tersebut tidak benar.",
      "Menerbitkan unggahan bantahan hoaks di akun media sosial resmi instansi dan meminta seluruh pegawai ikut membagikannya di status WhatsApp masing-masing.",
      "Menunggu arahan tertulis dari pimpinan daerah terlebih dahulu sebelum menyampaikan bantahan apa pun agar tidak terjadi kesalahan pernyataan resmi.",
      "Menjelaskan kepada warga bahwa situs tersebut bukan milik instansi sehingga kerugian yang timbul akibat mengisi data di luar portal resmi sepenuhnya tanggung jawab masing-masing warga.",
    ],
    optionScores: [5, 3, 4, 2, 1],
    answer: "A",
    explanation:
      "Skor 5 menjalankan respons krisis siber dan informasi publik secara terpadu: menghentikan korban baru lewat peringatan masif lintas kanal, menenangkan serta mengedukasi warga terdampak di loket, sekaligus memutus sumber ancaman melalui pelaporan takedown domain phishing ke otoritas siber terkait. Skor 4 sudah sigap menyebarkan klarifikasi digital secara luas, tetapi belum menuntaskan langkah teknis penurunan situs tiruan maupun penanganan warga yang panik di kantor.",
    tip: "Saat situs phishing meniru portal instansi dan mengancam data warga, lakukan tiga langkah serentak: peringatkan publik lintas kanal, edukasi warga langsung, dan laporkan domain untuk takedown.",
  },
  {
    id: "tkp-tik-125",
    subPattern: "adaptasi-teknologi-efektif-dan-etis",
    difficulty: "sulit",
    prompt:
      "Ketika sistem layanan daring nasional mengalami gangguan teknis selama empat jam dan memicu banyak keluhan warga di unggahan akun media sosial resmi instansi, atasan langsung meminta Anda sebagai admin media sosial menghapus seluruh komentar keluhan dan mematikan kolom komentar agar citra instansi tetap tampak bersih saat dipantau pimpinan pusat. Sikap paling berintegritas dan profesional Anda adalah ...",
    options: [
      "Mematikan kolom komentar sementara waktu saja tanpa menghapus komentar warga yang sudah masuk agar situasi tetap terkendali sambil menghindari perdebatan dengan atasan.",
      "Langsung melaksanakan perintah atasan menghapus seluruh komentar keluhan dan mematikan kolom komentar demi menjaga loyalitas serta citra baik instansi.",
      "Menyampaikan secara santun kepada atasan bahwa menghapus keluhan warga justru berisiko memicu krisis kepercayaan dan tangkapan layar viral, lalu mengusulkan tetap membuka kanal komunikasi secara transparan dengan merilis pembaruan status pemulihan berkala, permintaan maaf yang empatik, serta solusi layanan alternatif sementara.",
      "Menolak perintah atasan secara terbuka di grup kerja kehumasan dan menegaskan bahwa pembatasan komentar warga melanggar prinsip keterbukaan informasi publik.",
      "Membiarkan kolom komentar tetap terbuka tanpa menjawab keluhan warga sama sekali hingga sistem layanan daring kembali normal agar tidak salah menyampaikan informasi.",
    ],
    optionScores: [4, 1, 5, 3, 2],
    answer: "C",
    explanation:
      "Skor 5 memadukan keberanian etis, komunikasi santun kepada atasan, dan praktik manajemen krisis digital modern: menjelaskan risiko reputasi nyata dari penyensoran keluhan sekaligus menghadirkan solusi transparansi status pemulihan dan layanan alternatif yang justru membangun kepercayaan publik. Skor 4 berupaya menjaga integritas dengan tidak menghapus keluhan warga, tetapi mematikan kolom komentar tetap menutup ruang aspirasi dan kurang solutif memberi kepastian pemulihan.",
    tip: "Transparansi saat gangguan sistem membangun kepercayaan publik lebih kuat daripada menyembunyikan keluhan; beri pembaruan status berkala dan saluran bantuan alternatif.",
  },
];
