import type { QuestionDraft } from "@/modules/question-bank/domain/question";

export const figuralBatch4MatriksDrafts: readonly QuestionDraft[] = [
  {
    "id": "tiu-fig-151",
    "subPattern": "penalaran-matriks",
    "difficulty": "mudah",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #1):\n[FIG:shape=arrow|rot=0|fill=white|corner=NW|dots=1|label=B1-K1] [FIG:shape=arrow|rot=90|fill=striped|corner=NW|dots=2|label=B1-K2] [FIG:shape=arrow|rot=180|fill=black|corner=NW|dots=3|label=B1-K3]\n[FIG:shape=lshape|rot=90|fill=striped|corner=NW|dots=2|label=B2-K1] [FIG:shape=lshape|rot=180|fill=black|corner=NW|dots=3|label=B2-K2] [FIG:shape=lshape|rot=270|fill=white|corner=NW|dots=4|label=B2-K3]\n[FIG:shape=tshape|rot=225|fill=black|corner=NW|dots=2|label=B3-K1] [FIG:shape=tshape|rot=315|fill=white|corner=NW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=tshape|rot=45|fill=striped|corner=NW|dots=4] Bentuk T, arsir, arah 45°, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=tshape|rot=135|fill=striped|corner=NW|dots=4] Bentuk T, arsir, arah 135°, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=tshape|rot=45|fill=black|corner=NW|dots=4] Bentuk T, hitam, arah 45°, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=tshape|rot=45|fill=striped|corner=NW|dots=3] Bentuk T, arsir, arah 45°, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=tshape|rot=225|fill=white|corner=NW|dots=4] Bentuk T, putih, arah 225°, titik di kiri-atas, 4 titik bawah"
    ],
    "answer": "A",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Bentuk T pada Baris 3), (2) arah rotasi berputar +90° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 225° → 315° → 45°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna arsir, dan (4) jumlah titik bawah bertambah +1 tiap kolom (2 → 3 → 4).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-152",
    "subPattern": "penalaran-matriks",
    "difficulty": "mudah",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #2):\n[FIG:shape=lshape|rot=45|fill=striped|corner=NE|dots=2|label=B1-K1] [FIG:shape=lshape|rot=90|fill=black|corner=NE|dots=3|label=B1-K2] [FIG:shape=lshape|rot=135|fill=white|corner=NE|dots=4|label=B1-K3]\n[FIG:shape=tshape|rot=135|fill=black|corner=NE|dots=3|label=B2-K1] [FIG:shape=tshape|rot=180|fill=white|corner=NE|dots=4|label=B2-K2] [FIG:shape=tshape|rot=225|fill=striped|corner=NE|dots=5|label=B2-K3]\n[FIG:shape=arrow|rot=270|fill=white|corner=NE|dots=3|label=B3-K1] [FIG:shape=arrow|rot=315|fill=striped|corner=NE|dots=4|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=arrow|rot=45|fill=black|corner=NE|dots=5] Panah, hitam, arah 45°, titik di kanan-atas, 5 titik bawah",
      "[FIG:shape=arrow|rot=0|fill=black|corner=NE|dots=5] Panah, hitam, arah 0°, titik di kanan-atas, 5 titik bawah",
      "[FIG:shape=arrow|rot=0|fill=white|corner=NE|dots=5] Panah, putih, arah 0°, titik di kanan-atas, 5 titik bawah",
      "[FIG:shape=arrow|rot=0|fill=black|corner=NE|dots=4] Panah, hitam, arah 0°, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=arrow|rot=180|fill=striped|corner=NE|dots=5] Panah, arsir, arah 180°, titik di kanan-atas, 5 titik bawah"
    ],
    "answer": "B",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Panah pada Baris 3), (2) arah rotasi berputar +45° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 270° → 315° → 0°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna hitam, dan (4) jumlah titik bawah bertambah +1 tiap kolom (3 → 4 → 5).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-153",
    "subPattern": "penalaran-matriks",
    "difficulty": "mudah",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #3):\n[FIG:shape=tshape|rot=90|fill=black|corner=SE|dots=1|label=B1-K1] [FIG:shape=tshape|rot=180|fill=white|corner=SE|dots=2|label=B1-K2] [FIG:shape=tshape|rot=270|fill=striped|corner=SE|dots=3|label=B1-K3]\n[FIG:shape=arrow|rot=180|fill=white|corner=SE|dots=2|label=B2-K1] [FIG:shape=arrow|rot=270|fill=striped|corner=SE|dots=3|label=B2-K2] [FIG:shape=arrow|rot=0|fill=black|corner=SE|dots=4|label=B2-K3]\n[FIG:shape=lshape|rot=315|fill=striped|corner=SE|dots=1|label=B3-K1] [FIG:shape=lshape|rot=45|fill=black|corner=SE|dots=2|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=lshape|rot=225|fill=white|corner=SE|dots=3] Bentuk L, putih, arah 225°, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=lshape|rot=135|fill=striped|corner=SE|dots=3] Bentuk L, arsir, arah 135°, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=lshape|rot=135|fill=white|corner=SE|dots=3] Bentuk L, putih, arah 135°, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=lshape|rot=135|fill=white|corner=SE|dots=2] Bentuk L, putih, arah 135°, titik di kanan-bawah, 2 titik bawah",
      "[FIG:shape=lshape|rot=315|fill=black|corner=SE|dots=3] Bentuk L, hitam, arah 315°, titik di kanan-bawah, 3 titik bawah"
    ],
    "answer": "C",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Bentuk L pada Baris 3), (2) arah rotasi berputar +90° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 315° → 45° → 135°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna putih, dan (4) jumlah titik bawah bertambah +1 tiap kolom (1 → 2 → 3).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-154",
    "subPattern": "penalaran-matriks",
    "difficulty": "mudah",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #4):\n[FIG:shape=arrow|rot=135|fill=white|corner=SW|dots=2|label=B1-K1] [FIG:shape=arrow|rot=180|fill=striped|corner=SW|dots=3|label=B1-K2] [FIG:shape=arrow|rot=225|fill=black|corner=SW|dots=4|label=B1-K3]\n[FIG:shape=lshape|rot=225|fill=striped|corner=SW|dots=3|label=B2-K1] [FIG:shape=lshape|rot=270|fill=black|corner=SW|dots=4|label=B2-K2] [FIG:shape=lshape|rot=315|fill=white|corner=SW|dots=5|label=B2-K3]\n[FIG:shape=tshape|rot=0|fill=black|corner=SW|dots=2|label=B3-K1] [FIG:shape=tshape|rot=45|fill=white|corner=SW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=tshape|rot=135|fill=striped|corner=SW|dots=4] Bentuk T, arsir, arah 135°, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=tshape|rot=90|fill=black|corner=SW|dots=4] Bentuk T, hitam, arah 90°, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=tshape|rot=90|fill=striped|corner=SW|dots=3] Bentuk T, arsir, arah 90°, titik di kiri-bawah, 3 titik bawah",
      "[FIG:shape=tshape|rot=90|fill=striped|corner=SW|dots=4] Bentuk T, arsir, arah 90°, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=tshape|rot=270|fill=white|corner=SW|dots=4] Bentuk T, putih, arah 270°, titik di kiri-bawah, 4 titik bawah"
    ],
    "answer": "D",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Bentuk T pada Baris 3), (2) arah rotasi berputar +45° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 0° → 45° → 90°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna arsir, dan (4) jumlah titik bawah bertambah +1 tiap kolom (2 → 3 → 4).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-155",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #5):\n[FIG:shape=lshape|rot=180|fill=striped|corner=NW|dots=1|label=B1-K1] [FIG:shape=lshape|rot=270|fill=black|corner=NW|dots=2|label=B1-K2] [FIG:shape=lshape|rot=0|fill=white|corner=NW|dots=3|label=B1-K3]\n[FIG:shape=tshape|rot=270|fill=black|corner=NW|dots=2|label=B2-K1] [FIG:shape=tshape|rot=0|fill=white|corner=NW|dots=3|label=B2-K2] [FIG:shape=tshape|rot=90|fill=striped|corner=NW|dots=4|label=B2-K3]\n[FIG:shape=arrow|rot=45|fill=white|corner=NW|dots=3|label=B3-K1] [FIG:shape=arrow|rot=135|fill=striped|corner=NW|dots=4|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=arrow|rot=315|fill=black|corner=NW|dots=5] Panah, hitam, arah 315°, titik di kiri-atas, 5 titik bawah",
      "[FIG:shape=arrow|rot=225|fill=white|corner=NW|dots=5] Panah, putih, arah 225°, titik di kiri-atas, 5 titik bawah",
      "[FIG:shape=arrow|rot=225|fill=black|corner=NW|dots=4] Panah, hitam, arah 225°, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=arrow|rot=45|fill=striped|corner=NW|dots=5] Panah, arsir, arah 45°, titik di kiri-atas, 5 titik bawah",
      "[FIG:shape=arrow|rot=225|fill=black|corner=NW|dots=5] Panah, hitam, arah 225°, titik di kiri-atas, 5 titik bawah"
    ],
    "answer": "E",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Panah pada Baris 3), (2) arah rotasi berputar +90° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 45° → 135° → 225°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna hitam, dan (4) jumlah titik bawah bertambah +1 tiap kolom (3 → 4 → 5).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-156",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #6):\n[FIG:shape=tshape|rot=225|fill=black|corner=NE|dots=2|label=B1-K1] [FIG:shape=tshape|rot=270|fill=white|corner=NE|dots=3|label=B1-K2] [FIG:shape=tshape|rot=315|fill=striped|corner=NE|dots=4|label=B1-K3]\n[FIG:shape=arrow|rot=315|fill=white|corner=NE|dots=3|label=B2-K1] [FIG:shape=arrow|rot=0|fill=striped|corner=NE|dots=4|label=B2-K2] [FIG:shape=arrow|rot=45|fill=black|corner=NE|dots=5|label=B2-K3]\n[FIG:shape=lshape|rot=90|fill=striped|corner=NE|dots=1|label=B3-K1] [FIG:shape=lshape|rot=135|fill=black|corner=NE|dots=2|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=lshape|rot=180|fill=white|corner=NE|dots=3] Bentuk L, putih, arah 180°, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=lshape|rot=225|fill=white|corner=NE|dots=3] Bentuk L, putih, arah 225°, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=lshape|rot=180|fill=striped|corner=NE|dots=3] Bentuk L, arsir, arah 180°, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=lshape|rot=180|fill=white|corner=NE|dots=2] Bentuk L, putih, arah 180°, titik di kanan-atas, 2 titik bawah",
      "[FIG:shape=lshape|rot=0|fill=black|corner=NE|dots=3] Bentuk L, hitam, arah 0°, titik di kanan-atas, 3 titik bawah"
    ],
    "answer": "A",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Bentuk L pada Baris 3), (2) arah rotasi berputar +45° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 90° → 135° → 180°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna putih, dan (4) jumlah titik bawah bertambah +1 tiap kolom (1 → 2 → 3).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-157",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #7):\n[FIG:shape=arrow|rot=270|fill=white|corner=SE|dots=1|label=B1-K1] [FIG:shape=arrow|rot=0|fill=striped|corner=SE|dots=2|label=B1-K2] [FIG:shape=arrow|rot=90|fill=black|corner=SE|dots=3|label=B1-K3]\n[FIG:shape=lshape|rot=0|fill=striped|corner=SE|dots=2|label=B2-K1] [FIG:shape=lshape|rot=90|fill=black|corner=SE|dots=3|label=B2-K2] [FIG:shape=lshape|rot=180|fill=white|corner=SE|dots=4|label=B2-K3]\n[FIG:shape=tshape|rot=135|fill=black|corner=SE|dots=2|label=B3-K1] [FIG:shape=tshape|rot=225|fill=white|corner=SE|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=tshape|rot=45|fill=striped|corner=SE|dots=4] Bentuk T, arsir, arah 45°, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=tshape|rot=315|fill=striped|corner=SE|dots=4] Bentuk T, arsir, arah 315°, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=tshape|rot=315|fill=black|corner=SE|dots=4] Bentuk T, hitam, arah 315°, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=tshape|rot=315|fill=striped|corner=SE|dots=3] Bentuk T, arsir, arah 315°, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=tshape|rot=135|fill=white|corner=SE|dots=4] Bentuk T, putih, arah 135°, titik di kanan-bawah, 4 titik bawah"
    ],
    "answer": "B",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Bentuk T pada Baris 3), (2) arah rotasi berputar +90° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 135° → 225° → 315°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna arsir, dan (4) jumlah titik bawah bertambah +1 tiap kolom (2 → 3 → 4).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-158",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #8):\n[FIG:shape=lshape|rot=315|fill=striped|corner=SW|dots=2|label=B1-K1] [FIG:shape=lshape|rot=0|fill=black|corner=SW|dots=3|label=B1-K2] [FIG:shape=lshape|rot=45|fill=white|corner=SW|dots=4|label=B1-K3]\n[FIG:shape=tshape|rot=45|fill=black|corner=SW|dots=3|label=B2-K1] [FIG:shape=tshape|rot=90|fill=white|corner=SW|dots=4|label=B2-K2] [FIG:shape=tshape|rot=135|fill=striped|corner=SW|dots=5|label=B2-K3]\n[FIG:shape=arrow|rot=180|fill=white|corner=SW|dots=3|label=B3-K1] [FIG:shape=arrow|rot=225|fill=striped|corner=SW|dots=4|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=arrow|rot=315|fill=black|corner=SW|dots=5] Panah, hitam, arah 315°, titik di kiri-bawah, 5 titik bawah",
      "[FIG:shape=arrow|rot=270|fill=white|corner=SW|dots=5] Panah, putih, arah 270°, titik di kiri-bawah, 5 titik bawah",
      "[FIG:shape=arrow|rot=270|fill=black|corner=SW|dots=5] Panah, hitam, arah 270°, titik di kiri-bawah, 5 titik bawah",
      "[FIG:shape=arrow|rot=270|fill=black|corner=SW|dots=4] Panah, hitam, arah 270°, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=arrow|rot=90|fill=striped|corner=SW|dots=5] Panah, arsir, arah 90°, titik di kiri-bawah, 5 titik bawah"
    ],
    "answer": "C",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Panah pada Baris 3), (2) arah rotasi berputar +45° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 180° → 225° → 270°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna hitam, dan (4) jumlah titik bawah bertambah +1 tiap kolom (3 → 4 → 5).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-159",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #9):\n[FIG:shape=tshape|rot=0|fill=black|corner=NW|dots=1|label=B1-K1] [FIG:shape=tshape|rot=90|fill=white|corner=NW|dots=2|label=B1-K2] [FIG:shape=tshape|rot=180|fill=striped|corner=NW|dots=3|label=B1-K3]\n[FIG:shape=arrow|rot=90|fill=white|corner=NW|dots=2|label=B2-K1] [FIG:shape=arrow|rot=180|fill=striped|corner=NW|dots=3|label=B2-K2] [FIG:shape=arrow|rot=270|fill=black|corner=NW|dots=4|label=B2-K3]\n[FIG:shape=lshape|rot=225|fill=striped|corner=NW|dots=1|label=B3-K1] [FIG:shape=lshape|rot=315|fill=black|corner=NW|dots=2|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=lshape|rot=135|fill=white|corner=NW|dots=3] Bentuk L, putih, arah 135°, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=lshape|rot=45|fill=striped|corner=NW|dots=3] Bentuk L, arsir, arah 45°, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=lshape|rot=45|fill=white|corner=NW|dots=2] Bentuk L, putih, arah 45°, titik di kiri-atas, 2 titik bawah",
      "[FIG:shape=lshape|rot=45|fill=white|corner=NW|dots=3] Bentuk L, putih, arah 45°, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=lshape|rot=225|fill=black|corner=NW|dots=3] Bentuk L, hitam, arah 225°, titik di kiri-atas, 3 titik bawah"
    ],
    "answer": "D",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Bentuk L pada Baris 3), (2) arah rotasi berputar +90° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 225° → 315° → 45°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna putih, dan (4) jumlah titik bawah bertambah +1 tiap kolom (1 → 2 → 3).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-160",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Perhatikan pola perubahan mendatar (per baris) pada matriks figural 3×3 berikut (Matriks Baris #10):\n[FIG:shape=arrow|rot=45|fill=white|corner=NE|dots=2|label=B1-K1] [FIG:shape=arrow|rot=90|fill=striped|corner=NE|dots=3|label=B1-K2] [FIG:shape=arrow|rot=135|fill=black|corner=NE|dots=4|label=B1-K3]\n[FIG:shape=lshape|rot=135|fill=striped|corner=NE|dots=3|label=B2-K1] [FIG:shape=lshape|rot=180|fill=black|corner=NE|dots=4|label=B2-K2] [FIG:shape=lshape|rot=225|fill=white|corner=NE|dots=5|label=B2-K3]\n[FIG:shape=tshape|rot=270|fill=black|corner=NE|dots=2|label=B3-K1] [FIG:shape=tshape|rot=315|fill=white|corner=NE|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk mengisi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=tshape|rot=45|fill=striped|corner=NE|dots=4] Bentuk T, arsir, arah 45°, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=tshape|rot=0|fill=black|corner=NE|dots=4] Bentuk T, hitam, arah 0°, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=tshape|rot=0|fill=striped|corner=NE|dots=3] Bentuk T, arsir, arah 0°, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=tshape|rot=180|fill=white|corner=NE|dots=4] Bentuk T, putih, arah 180°, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=tshape|rot=0|fill=striped|corner=NE|dots=4] Bentuk T, arsir, arah 0°, titik di kanan-atas, 4 titik bawah"
    ],
    "answer": "E",
    "explanation": "Jika dibaca dari kiri ke kanan pada setiap baris: (1) bangun tetap sama di tiap baris (Bentuk T pada Baris 3), (2) arah rotasi berputar +45° searah jarum jam di setiap langkah sehingga Baris 3 menjadi 270° → 315° → 0°, (3) warna arsiran berotasi siklus putih → arsir → hitam sehingga kotak terakhir berwarna arsir, dan (4) jumlah titik bawah bertambah +1 tiap kolom (2 → 3 → 4).",
    "tip": "Baca per baris kiri ke kanan lalu pecah menjadi tiga elemen: pertambahan sudut rotasi, siklus warna arsiran, dan jumlah titik bawah."
  },
  {
    "id": "tiu-fig-161",
    "subPattern": "penalaran-matriks",
    "difficulty": "mudah",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #1):\n[FIG:shape=triangle|fill=white|inner=dot|corner=NW|dots=1|label=B1-K1] [FIG:shape=square|fill=striped|inner=plus|corner=NE|dots=1|label=B1-K2] [FIG:shape=square|fill=black|inner=cross|corner=SE|dots=1|label=B1-K3]\n[FIG:shape=square|fill=white|inner=dot|corner=NE|dots=2|label=B2-K1] [FIG:shape=pentagon|fill=striped|inner=plus|corner=SE|dots=2|label=B2-K2] [FIG:shape=pentagon|fill=black|inner=cross|corner=SW|dots=2|label=B2-K3]\n[FIG:shape=pentagon|fill=white|inner=dot|corner=SE|dots=3|label=B3-K1] [FIG:shape=hexagon|fill=striped|inner=plus|corner=SW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=hexagon|fill=black|inner=cross|corner=NE|dots=3] Segienam, hitam, isi tanda silang, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=pentagon|fill=black|inner=cross|corner=NW|dots=3] Segilima, hitam, isi tanda silang, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=black|inner=cross|corner=NW|dots=3] Segienam, hitam, isi tanda silang, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=cross|corner=NW|dots=3] Segienam, putih, isi tanda silang, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=black|inner=dot|corner=NW|dots=3] Segienam, hitam, isi titik hitam, titik di kiri-atas, 3 titik bawah"
    ],
    "answer": "C",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna hitam dengan isi tanda silang, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Persegi → Segilima → Segienam, (3) titik sudut bergeser 1 pojok searah jarum jam tiap baris sehingga berakhir di kiri-atas, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 3 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-162",
    "subPattern": "penalaran-matriks",
    "difficulty": "mudah",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #2):\n[FIG:shape=square|fill=striped|inner=plus|corner=NE|dots=1|label=B1-K1] [FIG:shape=triangle|fill=black|inner=cross|corner=SE|dots=1|label=B1-K2] [FIG:shape=triangle|fill=white|inner=circle|corner=SW|dots=1|label=B1-K3]\n[FIG:shape=pentagon|fill=striped|inner=plus|corner=NW|dots=2|label=B2-K1] [FIG:shape=square|fill=black|inner=cross|corner=NE|dots=2|label=B2-K2] [FIG:shape=square|fill=white|inner=circle|corner=SE|dots=2|label=B2-K3]\n[FIG:shape=hexagon|fill=striped|inner=plus|corner=SW|dots=3|label=B3-K1] [FIG:shape=pentagon|fill=black|inner=cross|corner=NW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=pentagon|fill=white|inner=circle|corner=SE|dots=3] Segilima, putih, isi lingkaran, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=circle|corner=NE|dots=3] Segienam, putih, isi lingkaran, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=pentagon|fill=striped|inner=circle|corner=NE|dots=3] Segilima, arsir, isi lingkaran, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=pentagon|fill=white|inner=circle|corner=NE|dots=3] Segilima, putih, isi lingkaran, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=pentagon|fill=white|inner=plus|corner=NE|dots=3] Segilima, putih, isi tanda tambah, titik di kanan-atas, 3 titik bawah"
    ],
    "answer": "D",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna putih dengan isi lingkaran, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Segitiga → Persegi → Segilima, (3) titik sudut bergeser 1 pojok berlawanan arah jarum jam tiap baris sehingga berakhir di kanan-atas, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 3 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-163",
    "subPattern": "penalaran-matriks",
    "difficulty": "mudah",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #3):\n[FIG:shape=triangle|fill=black|inner=cross|corner=SE|dots=1|label=B1-K1] [FIG:shape=square|fill=white|inner=circle|corner=SW|dots=1|label=B1-K2] [FIG:shape=square|fill=striped|inner=dot|corner=NW|dots=1|label=B1-K3]\n[FIG:shape=square|fill=black|inner=cross|corner=SW|dots=2|label=B2-K1] [FIG:shape=pentagon|fill=white|inner=circle|corner=NW|dots=2|label=B2-K2] [FIG:shape=pentagon|fill=striped|inner=dot|corner=NE|dots=2|label=B2-K3]\n[FIG:shape=pentagon|fill=black|inner=cross|corner=NW|dots=3|label=B3-K1] [FIG:shape=hexagon|fill=white|inner=circle|corner=NE|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=hexagon|fill=striped|inner=dot|corner=SW|dots=3] Segienam, arsir, isi titik hitam, titik di kiri-bawah, 3 titik bawah",
      "[FIG:shape=pentagon|fill=striped|inner=dot|corner=SE|dots=3] Segilima, arsir, isi titik hitam, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=hexagon|fill=black|inner=dot|corner=SE|dots=3] Segienam, hitam, isi titik hitam, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=hexagon|fill=striped|inner=cross|corner=SE|dots=3] Segienam, arsir, isi tanda silang, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=hexagon|fill=striped|inner=dot|corner=SE|dots=3] Segienam, arsir, isi titik hitam, titik di kanan-bawah, 3 titik bawah"
    ],
    "answer": "E",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna arsir dengan isi titik hitam, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Persegi → Segilima → Segienam, (3) titik sudut bergeser 1 pojok searah jarum jam tiap baris sehingga berakhir di kanan-bawah, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 3 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-164",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #4):\n[FIG:shape=square|fill=white|inner=circle|corner=SW|dots=1|label=B1-K1] [FIG:shape=triangle|fill=striped|inner=dot|corner=NW|dots=1|label=B1-K2] [FIG:shape=triangle|fill=black|inner=plus|corner=NE|dots=1|label=B1-K3]\n[FIG:shape=pentagon|fill=white|inner=circle|corner=SE|dots=2|label=B2-K1] [FIG:shape=square|fill=striped|inner=dot|corner=SW|dots=2|label=B2-K2] [FIG:shape=square|fill=black|inner=plus|corner=NW|dots=2|label=B2-K3]\n[FIG:shape=hexagon|fill=white|inner=circle|corner=NE|dots=3|label=B3-K1] [FIG:shape=pentagon|fill=striped|inner=dot|corner=SE|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=pentagon|fill=black|inner=plus|corner=SW|dots=3] Segilima, hitam, isi tanda tambah, titik di kiri-bawah, 3 titik bawah",
      "[FIG:shape=pentagon|fill=black|inner=plus|corner=NW|dots=3] Segilima, hitam, isi tanda tambah, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=black|inner=plus|corner=SW|dots=3] Segienam, hitam, isi tanda tambah, titik di kiri-bawah, 3 titik bawah",
      "[FIG:shape=pentagon|fill=white|inner=plus|corner=SW|dots=3] Segilima, putih, isi tanda tambah, titik di kiri-bawah, 3 titik bawah",
      "[FIG:shape=pentagon|fill=black|inner=circle|corner=SW|dots=3] Segilima, hitam, isi lingkaran, titik di kiri-bawah, 3 titik bawah"
    ],
    "answer": "A",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna hitam dengan isi tanda tambah, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Segitiga → Persegi → Segilima, (3) titik sudut bergeser 1 pojok berlawanan arah jarum jam tiap baris sehingga berakhir di kiri-bawah, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 3 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-165",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #5):\n[FIG:shape=triangle|fill=striped|inner=dot|corner=NW|dots=1|label=B1-K1] [FIG:shape=square|fill=black|inner=plus|corner=NE|dots=1|label=B1-K2] [FIG:shape=square|fill=white|inner=cross|corner=SE|dots=1|label=B1-K3]\n[FIG:shape=square|fill=striped|inner=dot|corner=NE|dots=2|label=B2-K1] [FIG:shape=pentagon|fill=black|inner=plus|corner=SE|dots=2|label=B2-K2] [FIG:shape=pentagon|fill=white|inner=cross|corner=SW|dots=2|label=B2-K3]\n[FIG:shape=pentagon|fill=striped|inner=dot|corner=SE|dots=3|label=B3-K1] [FIG:shape=hexagon|fill=black|inner=plus|corner=SW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=hexagon|fill=white|inner=cross|corner=NE|dots=3] Segienam, putih, isi tanda silang, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=cross|corner=NW|dots=3] Segienam, putih, isi tanda silang, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=pentagon|fill=white|inner=cross|corner=NW|dots=3] Segilima, putih, isi tanda silang, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=striped|inner=cross|corner=NW|dots=3] Segienam, arsir, isi tanda silang, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=dot|corner=NW|dots=3] Segienam, putih, isi titik hitam, titik di kiri-atas, 3 titik bawah"
    ],
    "answer": "B",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna putih dengan isi tanda silang, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Persegi → Segilima → Segienam, (3) titik sudut bergeser 1 pojok searah jarum jam tiap baris sehingga berakhir di kiri-atas, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 3 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-166",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #6):\n[FIG:shape=square|fill=black|inner=plus|corner=NE|dots=1|label=B1-K1] [FIG:shape=triangle|fill=white|inner=cross|corner=SE|dots=1|label=B1-K2] [FIG:shape=triangle|fill=striped|inner=circle|corner=SW|dots=2|label=B1-K3]\n[FIG:shape=pentagon|fill=black|inner=plus|corner=NW|dots=2|label=B2-K1] [FIG:shape=square|fill=white|inner=cross|corner=NE|dots=2|label=B2-K2] [FIG:shape=square|fill=striped|inner=circle|corner=SE|dots=3|label=B2-K3]\n[FIG:shape=hexagon|fill=black|inner=plus|corner=SW|dots=3|label=B3-K1] [FIG:shape=pentagon|fill=white|inner=cross|corner=NW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=pentagon|fill=striped|inner=circle|corner=SE|dots=4] Segilima, arsir, isi lingkaran, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=hexagon|fill=striped|inner=circle|corner=NE|dots=4] Segienam, arsir, isi lingkaran, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=pentagon|fill=striped|inner=circle|corner=NE|dots=4] Segilima, arsir, isi lingkaran, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=pentagon|fill=black|inner=circle|corner=NE|dots=4] Segilima, hitam, isi lingkaran, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=pentagon|fill=striped|inner=plus|corner=NE|dots=4] Segilima, arsir, isi tanda tambah, titik di kanan-atas, 4 titik bawah"
    ],
    "answer": "C",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna arsir dengan isi lingkaran, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Segitiga → Persegi → Segilima, (3) titik sudut bergeser 1 pojok berlawanan arah jarum jam tiap baris sehingga berakhir di kanan-atas, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 4 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-167",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #7):\n[FIG:shape=triangle|fill=white|inner=cross|corner=SE|dots=1|label=B1-K1] [FIG:shape=square|fill=striped|inner=circle|corner=SW|dots=1|label=B1-K2] [FIG:shape=square|fill=black|inner=dot|corner=NW|dots=2|label=B1-K3]\n[FIG:shape=square|fill=white|inner=cross|corner=SW|dots=2|label=B2-K1] [FIG:shape=pentagon|fill=striped|inner=circle|corner=NW|dots=2|label=B2-K2] [FIG:shape=pentagon|fill=black|inner=dot|corner=NE|dots=3|label=B2-K3]\n[FIG:shape=pentagon|fill=white|inner=cross|corner=NW|dots=3|label=B3-K1] [FIG:shape=hexagon|fill=striped|inner=circle|corner=NE|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=hexagon|fill=black|inner=dot|corner=SW|dots=4] Segienam, hitam, isi titik hitam, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=pentagon|fill=black|inner=dot|corner=SE|dots=4] Segilima, hitam, isi titik hitam, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=dot|corner=SE|dots=4] Segienam, putih, isi titik hitam, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=hexagon|fill=black|inner=dot|corner=SE|dots=4] Segienam, hitam, isi titik hitam, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=hexagon|fill=black|inner=cross|corner=SE|dots=4] Segienam, hitam, isi tanda silang, titik di kanan-bawah, 4 titik bawah"
    ],
    "answer": "D",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna hitam dengan isi titik hitam, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Persegi → Segilima → Segienam, (3) titik sudut bergeser 1 pojok searah jarum jam tiap baris sehingga berakhir di kanan-bawah, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 4 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-168",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #8):\n[FIG:shape=square|fill=striped|inner=circle|corner=SW|dots=1|label=B1-K1] [FIG:shape=triangle|fill=black|inner=dot|corner=NW|dots=1|label=B1-K2] [FIG:shape=triangle|fill=white|inner=plus|corner=NE|dots=2|label=B1-K3]\n[FIG:shape=pentagon|fill=striped|inner=circle|corner=SE|dots=2|label=B2-K1] [FIG:shape=square|fill=black|inner=dot|corner=SW|dots=2|label=B2-K2] [FIG:shape=square|fill=white|inner=plus|corner=NW|dots=3|label=B2-K3]\n[FIG:shape=hexagon|fill=striped|inner=circle|corner=NE|dots=3|label=B3-K1] [FIG:shape=pentagon|fill=black|inner=dot|corner=SE|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=pentagon|fill=white|inner=plus|corner=NW|dots=4] Segilima, putih, isi tanda tambah, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=plus|corner=SW|dots=4] Segienam, putih, isi tanda tambah, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=pentagon|fill=striped|inner=plus|corner=SW|dots=4] Segilima, arsir, isi tanda tambah, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=pentagon|fill=white|inner=circle|corner=SW|dots=4] Segilima, putih, isi lingkaran, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=pentagon|fill=white|inner=plus|corner=SW|dots=4] Segilima, putih, isi tanda tambah, titik di kiri-bawah, 4 titik bawah"
    ],
    "answer": "E",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna putih dengan isi tanda tambah, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Segitiga → Persegi → Segilima, (3) titik sudut bergeser 1 pojok berlawanan arah jarum jam tiap baris sehingga berakhir di kiri-bawah, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 4 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-169",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #9):\n[FIG:shape=triangle|fill=black|inner=dot|corner=NW|dots=1|label=B1-K1] [FIG:shape=square|fill=white|inner=plus|corner=NE|dots=1|label=B1-K2] [FIG:shape=square|fill=striped|inner=cross|corner=SE|dots=2|label=B1-K3]\n[FIG:shape=square|fill=black|inner=dot|corner=NE|dots=2|label=B2-K1] [FIG:shape=pentagon|fill=white|inner=plus|corner=SE|dots=2|label=B2-K2] [FIG:shape=pentagon|fill=striped|inner=cross|corner=SW|dots=3|label=B2-K3]\n[FIG:shape=pentagon|fill=black|inner=dot|corner=SE|dots=3|label=B3-K1] [FIG:shape=hexagon|fill=white|inner=plus|corner=SW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=hexagon|fill=striped|inner=cross|corner=NW|dots=4] Segienam, arsir, isi tanda silang, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=hexagon|fill=striped|inner=cross|corner=NE|dots=4] Segienam, arsir, isi tanda silang, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=pentagon|fill=striped|inner=cross|corner=NW|dots=4] Segilima, arsir, isi tanda silang, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=hexagon|fill=black|inner=cross|corner=NW|dots=4] Segienam, hitam, isi tanda silang, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=hexagon|fill=striped|inner=dot|corner=NW|dots=4] Segienam, arsir, isi titik hitam, titik di kiri-atas, 4 titik bawah"
    ],
    "answer": "A",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna arsir dengan isi tanda silang, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Persegi → Segilima → Segienam, (3) titik sudut bergeser 1 pojok searah jarum jam tiap baris sehingga berakhir di kiri-atas, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 4 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-170",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Perhatikan pola perubahan vertikal (per kolom, dari atas ke bawah) pada matriks figural 3×3 berikut (Matriks Kolom #10):\n[FIG:shape=square|fill=white|inner=plus|corner=NE|dots=1|label=B1-K1] [FIG:shape=triangle|fill=striped|inner=cross|corner=SE|dots=1|label=B1-K2] [FIG:shape=triangle|fill=black|inner=circle|corner=SW|dots=2|label=B1-K3]\n[FIG:shape=pentagon|fill=white|inner=plus|corner=NW|dots=2|label=B2-K1] [FIG:shape=square|fill=striped|inner=cross|corner=NE|dots=2|label=B2-K2] [FIG:shape=square|fill=black|inner=circle|corner=SE|dots=3|label=B2-K3]\n[FIG:shape=hexagon|fill=white|inner=plus|corner=SW|dots=3|label=B3-K1] [FIG:shape=pentagon|fill=striped|inner=cross|corner=NW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=pentagon|fill=black|inner=circle|corner=SE|dots=4] Segilima, hitam, isi lingkaran, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=pentagon|fill=black|inner=circle|corner=NE|dots=4] Segilima, hitam, isi lingkaran, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=hexagon|fill=black|inner=circle|corner=NE|dots=4] Segienam, hitam, isi lingkaran, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=pentagon|fill=white|inner=circle|corner=NE|dots=4] Segilima, putih, isi lingkaran, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=pentagon|fill=black|inner=plus|corner=NE|dots=4] Segilima, hitam, isi tanda tambah, titik di kanan-atas, 4 titik bawah"
    ],
    "answer": "B",
    "explanation": "Amati pola dari atas ke bawah pada setiap kolom: (1) warna arsiran dan simbol dalam tetap seragam pada satu kolom, sehingga Kolom 3 tetap berwarna hitam dengan isi lingkaran, (2) jumlah sisi poligon bertambah +1 tiap turun satu baris sehingga Kolom 3 bergerak Segitiga → Persegi → Segilima, (3) titik sudut bergeser 1 pojok berlawanan arah jarum jam tiap baris sehingga berakhir di kanan-atas, dan (4) jumlah titik bawah bertambah +1 per baris menjadi 4 titik.",
    "tip": "Jika membaca mendatar belum terlihat seragam, segera alihkan sudut pandang secara vertikal per kolom dari Baris 1 ke Baris 3."
  },
  {
    "id": "tiu-fig-171",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #1):\n[FIG:shape=triangle|fill=white|inner=dot|corner=NW|dots=1|label=B1-K1] [FIG:shape=triangle|fill=striped|inner=plus|corner=NE|dots=2|label=B1-K2] [FIG:shape=triangle|fill=black|inner=cross|corner=SE|dots=3|label=B1-K3]\n[FIG:shape=square|fill=white|inner=plus|corner=NE|dots=2|label=B2-K1] [FIG:shape=square|fill=striped|inner=cross|corner=SE|dots=3|label=B2-K2] [FIG:shape=square|fill=black|inner=dot|corner=SW|dots=5|label=B2-K3]\n[FIG:shape=circle|fill=white|inner=cross|corner=SE|dots=3|label=B3-K1] [FIG:shape=circle|fill=striped|inner=dot|corner=SW|dots=1|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=circle|fill=striped|inner=plus|corner=NW|dots=4] Lingkaran, arsir, isi tanda tambah, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=circle|fill=black|inner=plus|corner=NW|dots=3] Lingkaran, hitam, isi tanda tambah, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=circle|fill=black|inner=plus|corner=SE|dots=4] Lingkaran, hitam, isi tanda tambah, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=circle|fill=black|inner=dot|corner=NW|dots=4] Lingkaran, hitam, isi titik hitam, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=circle|fill=black|inner=plus|corner=NW|dots=4] Lingkaran, hitam, isi tanda tambah, titik di kiri-atas, 4 titik bawah"
    ],
    "answer": "E",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Lingkaran), (2) Warna arsiran mengikuti Kolom (Kolom 3 = hitam), (3) simbol dalam melengkapi pola Latin Square (baris & kolom tanpa pengulangan) yaitu isi tanda tambah, (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kiri-atas, dan (5) jumlah titik bawah pada Kolom 3 merupakan hasil penjumlahan Kolom 1 + Kolom 2 di tiap baris (3 + 1 = 4 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  },
  {
    "id": "tiu-fig-172",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #2):\n[FIG:shape=diamond|fill=striped|inner=plus|corner=NE|dots=2|label=B1-K1] [FIG:shape=diamond|fill=black|inner=cross|corner=SE|dots=3|label=B1-K2] [FIG:shape=diamond|fill=white|inner=circle|corner=SW|dots=1|label=B1-K3]\n[FIG:shape=pentagon|fill=striped|inner=cross|corner=SE|dots=1|label=B2-K1] [FIG:shape=pentagon|fill=black|inner=circle|corner=SW|dots=2|label=B2-K2] [FIG:shape=pentagon|fill=white|inner=plus|corner=NW|dots=3|label=B2-K3]\n[FIG:shape=hexagon|fill=striped|inner=circle|corner=SW|dots=3|label=B3-K1] [FIG:shape=hexagon|fill=black|inner=plus|corner=NW|dots=5|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=hexagon|fill=white|inner=cross|corner=NE|dots=4] Segienam, putih, isi tanda silang, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=hexagon|fill=black|inner=cross|corner=NE|dots=4] Segienam, hitam, isi tanda silang, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=cross|corner=NE|dots=3] Segienam, putih, isi tanda silang, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=cross|corner=SW|dots=4] Segienam, putih, isi tanda silang, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=plus|corner=NE|dots=4] Segienam, putih, isi tanda tambah, titik di kanan-atas, 4 titik bawah"
    ],
    "answer": "A",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Segienam), (2) Warna arsiran mengikuti Kolom (Kolom 3 = putih), (3) simbol dalam melengkapi pola Latin Square (baris & kolom tanpa pengulangan) yaitu isi tanda silang, (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kanan-atas, dan (5) jumlah titik bawah pada Baris 3 merupakan hasil penjumlahan Baris 1 + Baris 2 di tiap kolom (1 + 3 = 4 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  },
  {
    "id": "tiu-fig-173",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #3):\n[FIG:shape=arrow|rot=90|fill=black|corner=SE|dots=3|label=B1-K1] [FIG:shape=arrow|rot=180|fill=white|corner=SW|dots=1|label=B1-K2] [FIG:shape=arrow|rot=270|fill=striped|corner=NW|dots=4|label=B1-K3]\n[FIG:shape=lshape|rot=180|fill=black|corner=SW|dots=1|label=B2-K1] [FIG:shape=lshape|rot=270|fill=white|corner=NW|dots=2|label=B2-K2] [FIG:shape=lshape|rot=0|fill=striped|corner=NE|dots=3|label=B2-K3]\n[FIG:shape=tshape|rot=270|fill=black|corner=NW|dots=2|label=B3-K1] [FIG:shape=tshape|rot=0|fill=white|corner=NE|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=tshape|rot=90|fill=white|corner=SE|dots=5] Bentuk T, putih, arah 90°, titik di kanan-bawah, 5 titik bawah",
      "[FIG:shape=tshape|rot=90|fill=striped|corner=SE|dots=5] Bentuk T, arsir, arah 90°, titik di kanan-bawah, 5 titik bawah",
      "[FIG:shape=tshape|rot=90|fill=striped|corner=SE|dots=4] Bentuk T, arsir, arah 90°, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=tshape|rot=90|fill=striped|corner=NW|dots=5] Bentuk T, arsir, arah 90°, titik di kiri-atas, 5 titik bawah",
      "[FIG:shape=tshape|rot=180|fill=striped|corner=SE|dots=5] Bentuk T, arsir, arah 180°, titik di kanan-bawah, 5 titik bawah"
    ],
    "answer": "B",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Bentuk T), (2) Warna arsiran mengikuti Kolom (Kolom 3 = arsir), (3) arah rotasi bertambah +90° baik ke kanan maupun ke bawah (sehingga B3-K3 mengarah 90°), (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kanan-bawah, dan (5) jumlah titik bawah pada Kolom 3 merupakan hasil penjumlahan Kolom 1 + Kolom 2 di tiap baris (2 + 3 = 5 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  },
  {
    "id": "tiu-fig-174",
    "subPattern": "penalaran-matriks",
    "difficulty": "sedang",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #4):\n[FIG:shape=triangle|fill=white|inner=circle|corner=SW|dots=1|label=B1-K1] [FIG:shape=triangle|fill=striped|inner=dot|corner=NW|dots=2|label=B1-K2] [FIG:shape=triangle|fill=black|inner=plus|corner=NE|dots=3|label=B1-K3]\n[FIG:shape=square|fill=white|inner=dot|corner=NW|dots=3|label=B2-K1] [FIG:shape=square|fill=striped|inner=plus|corner=NE|dots=1|label=B2-K2] [FIG:shape=square|fill=black|inner=circle|corner=SE|dots=2|label=B2-K3]\n[FIG:shape=circle|fill=white|inner=plus|corner=NE|dots=4|label=B3-K1] [FIG:shape=circle|fill=striped|inner=circle|corner=SE|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=circle|fill=striped|inner=dot|corner=SW|dots=5] Lingkaran, arsir, isi titik hitam, titik di kiri-bawah, 5 titik bawah",
      "[FIG:shape=circle|fill=black|inner=dot|corner=SW|dots=4] Lingkaran, hitam, isi titik hitam, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=circle|fill=black|inner=dot|corner=SW|dots=5] Lingkaran, hitam, isi titik hitam, titik di kiri-bawah, 5 titik bawah",
      "[FIG:shape=circle|fill=black|inner=dot|corner=NE|dots=5] Lingkaran, hitam, isi titik hitam, titik di kanan-atas, 5 titik bawah",
      "[FIG:shape=circle|fill=black|inner=circle|corner=SW|dots=5] Lingkaran, hitam, isi lingkaran, titik di kiri-bawah, 5 titik bawah"
    ],
    "answer": "C",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Lingkaran), (2) Warna arsiran mengikuti Kolom (Kolom 3 = hitam), (3) simbol dalam melengkapi pola Latin Square (baris & kolom tanpa pengulangan) yaitu isi titik hitam, (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kiri-bawah, dan (5) jumlah titik bawah pada Baris 3 merupakan hasil penjumlahan Baris 1 + Baris 2 di tiap kolom (3 + 2 = 5 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  },
  {
    "id": "tiu-fig-175",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #5):\n[FIG:shape=diamond|fill=striped|inner=dot|corner=NW|dots=2|label=B1-K1] [FIG:shape=diamond|fill=black|inner=plus|corner=NE|dots=3|label=B1-K2] [FIG:shape=diamond|fill=white|inner=cross|corner=SE|dots=5|label=B1-K3]\n[FIG:shape=pentagon|fill=striped|inner=plus|corner=NE|dots=3|label=B2-K1] [FIG:shape=pentagon|fill=black|inner=cross|corner=SE|dots=1|label=B2-K2] [FIG:shape=pentagon|fill=white|inner=dot|corner=SW|dots=4|label=B2-K3]\n[FIG:shape=hexagon|fill=striped|inner=cross|corner=SE|dots=1|label=B3-K1] [FIG:shape=hexagon|fill=black|inner=dot|corner=SW|dots=2|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=hexagon|fill=black|inner=plus|corner=NW|dots=3] Segienam, hitam, isi tanda tambah, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=plus|corner=NW|dots=2] Segienam, putih, isi tanda tambah, titik di kiri-atas, 2 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=plus|corner=SE|dots=3] Segienam, putih, isi tanda tambah, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=plus|corner=NW|dots=3] Segienam, putih, isi tanda tambah, titik di kiri-atas, 3 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=dot|corner=NW|dots=3] Segienam, putih, isi titik hitam, titik di kiri-atas, 3 titik bawah"
    ],
    "answer": "D",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Segienam), (2) Warna arsiran mengikuti Kolom (Kolom 3 = putih), (3) simbol dalam melengkapi pola Latin Square (baris & kolom tanpa pengulangan) yaitu isi tanda tambah, (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kiri-atas, dan (5) jumlah titik bawah pada Kolom 3 merupakan hasil penjumlahan Kolom 1 + Kolom 2 di tiap baris (1 + 2 = 3 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  },
  {
    "id": "tiu-fig-176",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #6):\n[FIG:shape=arrow|rot=225|fill=black|corner=NE|dots=3|label=B1-K1] [FIG:shape=arrow|rot=315|fill=white|corner=SE|dots=1|label=B1-K2] [FIG:shape=arrow|rot=45|fill=striped|corner=SW|dots=2|label=B1-K3]\n[FIG:shape=lshape|rot=315|fill=black|corner=SE|dots=2|label=B2-K1] [FIG:shape=lshape|rot=45|fill=white|corner=SW|dots=3|label=B2-K2] [FIG:shape=lshape|rot=135|fill=striped|corner=NW|dots=1|label=B2-K3]\n[FIG:shape=tshape|rot=45|fill=black|corner=SW|dots=5|label=B3-K1] [FIG:shape=tshape|rot=135|fill=white|corner=NW|dots=4|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=tshape|rot=225|fill=white|corner=NE|dots=3] Bentuk T, putih, arah 225°, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=tshape|rot=225|fill=striped|corner=NE|dots=2] Bentuk T, arsir, arah 225°, titik di kanan-atas, 2 titik bawah",
      "[FIG:shape=tshape|rot=225|fill=striped|corner=SW|dots=3] Bentuk T, arsir, arah 225°, titik di kiri-bawah, 3 titik bawah",
      "[FIG:shape=tshape|rot=315|fill=striped|corner=NE|dots=3] Bentuk T, arsir, arah 315°, titik di kanan-atas, 3 titik bawah",
      "[FIG:shape=tshape|rot=225|fill=striped|corner=NE|dots=3] Bentuk T, arsir, arah 225°, titik di kanan-atas, 3 titik bawah"
    ],
    "answer": "E",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Bentuk T), (2) Warna arsiran mengikuti Kolom (Kolom 3 = arsir), (3) arah rotasi bertambah +90° baik ke kanan maupun ke bawah (sehingga B3-K3 mengarah 225°), (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kanan-atas, dan (5) jumlah titik bawah pada Baris 3 merupakan hasil penjumlahan Baris 1 + Baris 2 di tiap kolom (2 + 1 = 3 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  },
  {
    "id": "tiu-fig-177",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #7):\n[FIG:shape=triangle|fill=white|inner=cross|corner=SE|dots=1|label=B1-K1] [FIG:shape=triangle|fill=striped|inner=circle|corner=SW|dots=2|label=B1-K2] [FIG:shape=triangle|fill=black|inner=dot|corner=NW|dots=3|label=B1-K3]\n[FIG:shape=square|fill=white|inner=circle|corner=SW|dots=2|label=B2-K1] [FIG:shape=square|fill=striped|inner=dot|corner=NW|dots=3|label=B2-K2] [FIG:shape=square|fill=black|inner=cross|corner=NE|dots=5|label=B2-K3]\n[FIG:shape=circle|fill=white|inner=dot|corner=NW|dots=3|label=B3-K1] [FIG:shape=circle|fill=striped|inner=cross|corner=NE|dots=1|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=circle|fill=black|inner=circle|corner=SE|dots=4] Lingkaran, hitam, isi lingkaran, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=circle|fill=striped|inner=circle|corner=SE|dots=4] Lingkaran, arsir, isi lingkaran, titik di kanan-bawah, 4 titik bawah",
      "[FIG:shape=circle|fill=black|inner=circle|corner=SE|dots=3] Lingkaran, hitam, isi lingkaran, titik di kanan-bawah, 3 titik bawah",
      "[FIG:shape=circle|fill=black|inner=circle|corner=NW|dots=4] Lingkaran, hitam, isi lingkaran, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=circle|fill=black|inner=cross|corner=SE|dots=4] Lingkaran, hitam, isi tanda silang, titik di kanan-bawah, 4 titik bawah"
    ],
    "answer": "A",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Lingkaran), (2) Warna arsiran mengikuti Kolom (Kolom 3 = hitam), (3) simbol dalam melengkapi pola Latin Square (baris & kolom tanpa pengulangan) yaitu isi lingkaran, (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kanan-bawah, dan (5) jumlah titik bawah pada Kolom 3 merupakan hasil penjumlahan Kolom 1 + Kolom 2 di tiap baris (3 + 1 = 4 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  },
  {
    "id": "tiu-fig-178",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #8):\n[FIG:shape=diamond|fill=striped|inner=circle|corner=SW|dots=2|label=B1-K1] [FIG:shape=diamond|fill=black|inner=dot|corner=NW|dots=3|label=B1-K2] [FIG:shape=diamond|fill=white|inner=plus|corner=NE|dots=1|label=B1-K3]\n[FIG:shape=pentagon|fill=striped|inner=dot|corner=NW|dots=1|label=B2-K1] [FIG:shape=pentagon|fill=black|inner=plus|corner=NE|dots=2|label=B2-K2] [FIG:shape=pentagon|fill=white|inner=circle|corner=SE|dots=3|label=B2-K3]\n[FIG:shape=hexagon|fill=striped|inner=plus|corner=NE|dots=3|label=B3-K1] [FIG:shape=hexagon|fill=black|inner=circle|corner=SE|dots=5|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=hexagon|fill=black|inner=dot|corner=SW|dots=4] Segienam, hitam, isi titik hitam, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=dot|corner=SW|dots=4] Segienam, putih, isi titik hitam, titik di kiri-bawah, 4 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=dot|corner=SW|dots=3] Segienam, putih, isi titik hitam, titik di kiri-bawah, 3 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=dot|corner=NE|dots=4] Segienam, putih, isi titik hitam, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=hexagon|fill=white|inner=circle|corner=SW|dots=4] Segienam, putih, isi lingkaran, titik di kiri-bawah, 4 titik bawah"
    ],
    "answer": "B",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Segienam), (2) Warna arsiran mengikuti Kolom (Kolom 3 = putih), (3) simbol dalam melengkapi pola Latin Square (baris & kolom tanpa pengulangan) yaitu isi titik hitam, (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kiri-bawah, dan (5) jumlah titik bawah pada Baris 3 merupakan hasil penjumlahan Baris 1 + Baris 2 di tiap kolom (1 + 3 = 4 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  },
  {
    "id": "tiu-fig-179",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #9):\n[FIG:shape=arrow|rot=0|fill=black|corner=NW|dots=3|label=B1-K1] [FIG:shape=arrow|rot=90|fill=white|corner=NE|dots=1|label=B1-K2] [FIG:shape=arrow|rot=180|fill=striped|corner=SE|dots=4|label=B1-K3]\n[FIG:shape=lshape|rot=90|fill=black|corner=NE|dots=1|label=B2-K1] [FIG:shape=lshape|rot=180|fill=white|corner=SE|dots=2|label=B2-K2] [FIG:shape=lshape|rot=270|fill=striped|corner=SW|dots=3|label=B2-K3]\n[FIG:shape=tshape|rot=180|fill=black|corner=SE|dots=2|label=B3-K1] [FIG:shape=tshape|rot=270|fill=white|corner=SW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=tshape|rot=0|fill=white|corner=NW|dots=5] Bentuk T, putih, arah 0°, titik di kiri-atas, 5 titik bawah",
      "[FIG:shape=tshape|rot=0|fill=striped|corner=NW|dots=4] Bentuk T, arsir, arah 0°, titik di kiri-atas, 4 titik bawah",
      "[FIG:shape=tshape|rot=0|fill=striped|corner=NW|dots=5] Bentuk T, arsir, arah 0°, titik di kiri-atas, 5 titik bawah",
      "[FIG:shape=tshape|rot=0|fill=striped|corner=SE|dots=5] Bentuk T, arsir, arah 0°, titik di kanan-bawah, 5 titik bawah",
      "[FIG:shape=tshape|rot=90|fill=striped|corner=NW|dots=5] Bentuk T, arsir, arah 90°, titik di kiri-atas, 5 titik bawah"
    ],
    "answer": "C",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Bentuk T), (2) Warna arsiran mengikuti Kolom (Kolom 3 = arsir), (3) arah rotasi bertambah +90° baik ke kanan maupun ke bawah (sehingga B3-K3 mengarah 0°), (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kiri-atas, dan (5) jumlah titik bawah pada Kolom 3 merupakan hasil penjumlahan Kolom 1 + Kolom 2 di tiap baris (2 + 3 = 5 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  },
  {
    "id": "tiu-fig-180",
    "subPattern": "penalaran-matriks",
    "difficulty": "sulit",
    "prompt": "Analisis pola matriks figural 3×3 berikut dari DUA sudut pandang sekaligus (aturan baris dan aturan kolom, Matriks 2D #10):\n[FIG:shape=triangle|fill=white|inner=plus|corner=NE|dots=1|label=B1-K1] [FIG:shape=triangle|fill=striped|inner=cross|corner=SE|dots=2|label=B1-K2] [FIG:shape=triangle|fill=black|inner=circle|corner=SW|dots=3|label=B1-K3]\n[FIG:shape=square|fill=white|inner=cross|corner=SE|dots=3|label=B2-K1] [FIG:shape=square|fill=striped|inner=circle|corner=SW|dots=1|label=B2-K2] [FIG:shape=square|fill=black|inner=plus|corner=NW|dots=2|label=B2-K3]\n[FIG:shape=circle|fill=white|inner=circle|corner=SW|dots=4|label=B3-K1] [FIG:shape=circle|fill=striped|inner=plus|corner=NW|dots=3|label=B3-K2] [FIG:shape=question|label=B3-K3]\nManakah gambar yang tepat untuk melengkapi kotak tanda tanya (?) pada Baris 3 Kolom 3?",
    "options": [
      "[FIG:shape=circle|fill=striped|inner=cross|corner=NE|dots=5] Lingkaran, arsir, isi tanda silang, titik di kanan-atas, 5 titik bawah",
      "[FIG:shape=circle|fill=black|inner=cross|corner=NE|dots=4] Lingkaran, hitam, isi tanda silang, titik di kanan-atas, 4 titik bawah",
      "[FIG:shape=circle|fill=black|inner=cross|corner=SW|dots=5] Lingkaran, hitam, isi tanda silang, titik di kiri-bawah, 5 titik bawah",
      "[FIG:shape=circle|fill=black|inner=cross|corner=NE|dots=5] Lingkaran, hitam, isi tanda silang, titik di kanan-atas, 5 titik bawah",
      "[FIG:shape=circle|fill=black|inner=plus|corner=NE|dots=5] Lingkaran, hitam, isi tanda tambah, titik di kanan-atas, 5 titik bawah"
    ],
    "answer": "D",
    "explanation": "Matriks ini menggabungkan aturan baris dan kolom sekaligus: (1) Bentuk luar mengikuti Baris (Baris 3 = Lingkaran), (2) Warna arsiran mengikuti Kolom (Kolom 3 = hitam), (3) simbol dalam melengkapi pola Latin Square (baris & kolom tanpa pengulangan) yaitu isi tanda silang, (4) Titik pojok bergeser +1 searah jarum jam setiap pindah baris/kolom sehingga berakhir di kanan-atas, dan (5) jumlah titik bawah pada Baris 3 merupakan hasil penjumlahan Baris 1 + Baris 2 di tiap kolom (3 + 2 = 5 titik).",
    "tip": "Pada matriks 2D, pisahkan atribut mana yang dikunci oleh BARIS (misal bentuk) dan atribut mana yang dikunci oleh KOLOM (misal warna), lalu cek operasi jumlah titik."
  }
];
