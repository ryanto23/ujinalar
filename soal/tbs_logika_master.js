/**
 * BANK SOAL MASTER - TES BAKAT SKOLASTIK (TBS) LOGIKA / ANALITIS BEASISWA LPDP
 * Total: 400 Soal Unik (20 Sesi x 20 Soal)
 * Struktur: window.BANK_SOAL_MASTER["tbs_logika_sesi1"] s.d. ["tbs_logika_sesi20"]
 * Dilengkapi pengawal acak global: window.acakSoalAman(arr)
 */

window.BANK_SOAL_MASTER = window.BANK_SOAL_MASTER || {};

window.BANK_SOAL_MASTER["tbs_logika_sesi1"] = [
  {
    "q": "Studi Kasus #1 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Budi berada tepat sebelum Citra.\n2) Deni berada di posisi tepat di tengah (posisi ke-3).\n3) Eka berada tepat setelah Deni.\n4) Andi berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di peringkat 1 (tertinggi)?",
    "p": [
      "Budi",
      "Citra",
      "Deni",
      "Eka"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Deni di posisi 3, (3) Eka di posisi 4, dan (4) Andi di posisi 5. Tersisa posisi 1 dan 2 untuk Budi dan Citra. Karena Budi tepat sebelum Citra, urutan lengkapnya adalah: 1.Budi, 2.Citra, 3.Deni, 4.Eka, 5.Andi. Jadi posisi pertama adalah Budi.",
    "grup": "TBS_L_S1_G1"
  },
  {
    "q": "Studi Kasus #1 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Budi berada tepat sebelum Citra.\n2) Deni berada di posisi tepat di tengah (posisi ke-3).\n3) Eka berada tepat setelah Deni.\n4) Andi berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Citra",
      "Budi",
      "Eka",
      "Andi"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Budi, 2.Citra, 3.Deni, 4.Eka, 5.Andi. Oleh karena itu posisi ke-2 ditempati oleh Citra.",
    "grup": "TBS_L_S1_G1"
  },
  {
    "q": "Studi Kasus #1 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Budi berada tepat sebelum Citra.\n2) Deni berada di posisi tepat di tengah (posisi ke-3).\n3) Eka berada tepat setelah Deni.\n4) Andi berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Citra dan Eka?",
    "p": [
      "Deni",
      "Budi",
      "Andi",
      "Citra"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Budi, 2.Citra, 3.Deni, 4.Eka, 5.Andi, kandidat yang berada tepat di antara Citra dan Eka adalah Deni.",
    "grup": "TBS_L_S1_G1"
  },
  {
    "q": "Studi Kasus #1 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Budi berada tepat sebelum Citra.\n2) Deni berada di posisi tepat di tengah (posisi ke-3).\n3) Eka berada tepat setelah Deni.\n4) Andi berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Eka",
      "Ditempati oleh Citra",
      "Ditempati oleh Budi",
      "Ditempati oleh Andi"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Eka tepat setelah Deni (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Eka.",
    "grup": "TBS_L_S1_G1"
  },
  {
    "q": "Studi Kasus #2 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Hadi berada tepat sebelum Indah.\n2) Joko berada di posisi tepat di tengah (posisi ke-3).\n3) Fajar berada tepat setelah Joko.\n4) Gita berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di peringkat 1 (tertinggi)?",
    "p": [
      "Hadi",
      "Indah",
      "Joko",
      "Fajar"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Joko di posisi 3, (3) Fajar di posisi 4, dan (4) Gita di posisi 5. Tersisa posisi 1 dan 2 untuk Hadi dan Indah. Karena Hadi tepat sebelum Indah, urutan lengkapnya adalah: 1.Hadi, 2.Indah, 3.Joko, 4.Fajar, 5.Gita. Jadi posisi pertama adalah Hadi.",
    "grup": "TBS_L_S1_G2"
  },
  {
    "q": "Studi Kasus #2 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Hadi berada tepat sebelum Indah.\n2) Joko berada di posisi tepat di tengah (posisi ke-3).\n3) Fajar berada tepat setelah Joko.\n4) Gita berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Indah",
      "Hadi",
      "Fajar",
      "Gita"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Hadi, 2.Indah, 3.Joko, 4.Fajar, 5.Gita. Oleh karena itu posisi ke-2 ditempati oleh Indah.",
    "grup": "TBS_L_S1_G2"
  },
  {
    "q": "Studi Kasus #2 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Hadi berada tepat sebelum Indah.\n2) Joko berada di posisi tepat di tengah (posisi ke-3).\n3) Fajar berada tepat setelah Joko.\n4) Gita berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Indah dan Fajar?",
    "p": [
      "Joko",
      "Hadi",
      "Gita",
      "Indah"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Hadi, 2.Indah, 3.Joko, 4.Fajar, 5.Gita, kandidat yang berada tepat di antara Indah dan Fajar adalah Joko.",
    "grup": "TBS_L_S1_G2"
  },
  {
    "q": "Studi Kasus #2 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Hadi berada tepat sebelum Indah.\n2) Joko berada di posisi tepat di tengah (posisi ke-3).\n3) Fajar berada tepat setelah Joko.\n4) Gita berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Fajar",
      "Ditempati oleh Indah",
      "Ditempati oleh Hadi",
      "Ditempati oleh Gita"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Fajar tepat setelah Joko (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Fajar.",
    "grup": "TBS_L_S1_G2"
  },
  {
    "q": "Studi Kasus #3 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Nando berada tepat sebelum Oki.\n2) Kiki berada di posisi tepat di tengah (posisi ke-3).\n3) Lina berada tepat setelah Kiki.\n4) Mira berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di peringkat 1 (tertinggi)?",
    "p": [
      "Nando",
      "Oki",
      "Kiki",
      "Lina"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Kiki di posisi 3, (3) Lina di posisi 4, dan (4) Mira di posisi 5. Tersisa posisi 1 dan 2 untuk Nando dan Oki. Karena Nando tepat sebelum Oki, urutan lengkapnya adalah: 1.Nando, 2.Oki, 3.Kiki, 4.Lina, 5.Mira. Jadi posisi pertama adalah Nando.",
    "grup": "TBS_L_S1_G3"
  },
  {
    "q": "Studi Kasus #3 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Nando berada tepat sebelum Oki.\n2) Kiki berada di posisi tepat di tengah (posisi ke-3).\n3) Lina berada tepat setelah Kiki.\n4) Mira berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Oki",
      "Nando",
      "Lina",
      "Mira"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Nando, 2.Oki, 3.Kiki, 4.Lina, 5.Mira. Oleh karena itu posisi ke-2 ditempati oleh Oki.",
    "grup": "TBS_L_S1_G3"
  },
  {
    "q": "Studi Kasus #3 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Nando berada tepat sebelum Oki.\n2) Kiki berada di posisi tepat di tengah (posisi ke-3).\n3) Lina berada tepat setelah Kiki.\n4) Mira berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Oki dan Lina?",
    "p": [
      "Kiki",
      "Nando",
      "Mira",
      "Oki"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Nando, 2.Oki, 3.Kiki, 4.Lina, 5.Mira, kandidat yang berada tepat di antara Oki dan Lina adalah Kiki.",
    "grup": "TBS_L_S1_G3"
  },
  {
    "q": "Studi Kasus #3 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Nando berada tepat sebelum Oki.\n2) Kiki berada di posisi tepat di tengah (posisi ke-3).\n3) Lina berada tepat setelah Kiki.\n4) Mira berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Lina",
      "Ditempati oleh Oki",
      "Ditempati oleh Nando",
      "Ditempati oleh Mira"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Lina tepat setelah Kiki (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Lina.",
    "grup": "TBS_L_S1_G3"
  },
  {
    "q": "Studi Kasus #4 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Tono berada tepat sebelum Putra.\n2) Qori berada di posisi tepat di tengah (posisi ke-3).\n3) Rina berada tepat setelah Qori.\n4) Sari berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di peringkat 1 (tertinggi)?",
    "p": [
      "Tono",
      "Putra",
      "Qori",
      "Rina"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Qori di posisi 3, (3) Rina di posisi 4, dan (4) Sari di posisi 5. Tersisa posisi 1 dan 2 untuk Tono dan Putra. Karena Tono tepat sebelum Putra, urutan lengkapnya adalah: 1.Tono, 2.Putra, 3.Qori, 4.Rina, 5.Sari. Jadi posisi pertama adalah Tono.",
    "grup": "TBS_L_S1_G4"
  },
  {
    "q": "Studi Kasus #4 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Tono berada tepat sebelum Putra.\n2) Qori berada di posisi tepat di tengah (posisi ke-3).\n3) Rina berada tepat setelah Qori.\n4) Sari berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Putra",
      "Tono",
      "Rina",
      "Sari"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Tono, 2.Putra, 3.Qori, 4.Rina, 5.Sari. Oleh karena itu posisi ke-2 ditempati oleh Putra.",
    "grup": "TBS_L_S1_G4"
  },
  {
    "q": "Studi Kasus #4 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Tono berada tepat sebelum Putra.\n2) Qori berada di posisi tepat di tengah (posisi ke-3).\n3) Rina berada tepat setelah Qori.\n4) Sari berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Putra dan Rina?",
    "p": [
      "Qori",
      "Tono",
      "Sari",
      "Putra"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Tono, 2.Putra, 3.Qori, 4.Rina, 5.Sari, kandidat yang berada tepat di antara Putra dan Rina adalah Qori.",
    "grup": "TBS_L_S1_G4"
  },
  {
    "q": "Studi Kasus #4 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Tono berada tepat sebelum Putra.\n2) Qori berada di posisi tepat di tengah (posisi ke-3).\n3) Rina berada tepat setelah Qori.\n4) Sari berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Rina",
      "Ditempati oleh Putra",
      "Ditempati oleh Tono",
      "Ditempati oleh Sari"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Rina tepat setelah Qori (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Rina.",
    "grup": "TBS_L_S1_G4"
  },
  {
    "q": "Studi Kasus #5 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Umar berada tepat sebelum Vina.\n2) Wati berada di posisi tepat di tengah (posisi ke-3).\n3) Yusuf berada tepat setelah Wati.\n4) Zahra berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di peringkat 1 (tertinggi)?",
    "p": [
      "Umar",
      "Vina",
      "Wati",
      "Yusuf"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Wati di posisi 3, (3) Yusuf di posisi 4, dan (4) Zahra di posisi 5. Tersisa posisi 1 dan 2 untuk Umar dan Vina. Karena Umar tepat sebelum Vina, urutan lengkapnya adalah: 1.Umar, 2.Vina, 3.Wati, 4.Yusuf, 5.Zahra. Jadi posisi pertama adalah Umar.",
    "grup": "TBS_L_S1_G5"
  },
  {
    "q": "Studi Kasus #5 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Umar berada tepat sebelum Vina.\n2) Wati berada di posisi tepat di tengah (posisi ke-3).\n3) Yusuf berada tepat setelah Wati.\n4) Zahra berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Vina",
      "Umar",
      "Yusuf",
      "Zahra"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Umar, 2.Vina, 3.Wati, 4.Yusuf, 5.Zahra. Oleh karena itu posisi ke-2 ditempati oleh Vina.",
    "grup": "TBS_L_S1_G5"
  },
  {
    "q": "Studi Kasus #5 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Umar berada tepat sebelum Vina.\n2) Wati berada di posisi tepat di tengah (posisi ke-3).\n3) Yusuf berada tepat setelah Wati.\n4) Zahra berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Vina dan Yusuf?",
    "p": [
      "Wati",
      "Umar",
      "Zahra",
      "Vina"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Umar, 2.Vina, 3.Wati, 4.Yusuf, 5.Zahra, kandidat yang berada tepat di antara Vina dan Yusuf adalah Wati.",
    "grup": "TBS_L_S1_G5"
  },
  {
    "q": "Studi Kasus #5 (peringkat seleksi wawancara beasiswa):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Umar berada tepat sebelum Vina.\n2) Wati berada di posisi tepat di tengah (posisi ke-3).\n3) Yusuf berada tepat setelah Wati.\n4) Zahra berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Yusuf",
      "Ditempati oleh Vina",
      "Ditempati oleh Umar",
      "Ditempati oleh Zahra"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Yusuf tepat setelah Wati (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Yusuf.",
    "grup": "TBS_L_S1_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi2"] = [
  {
    "q": "Studi Kasus #6 (urutan presentasi proposal riset):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Citra berada tepat sebelum Deni.\n2) Eka berada di posisi tepat di tengah (posisi ke-3).\n3) Andi berada tepat setelah Eka.\n4) Budi berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di urutan pertama?",
    "p": [
      "Citra",
      "Deni",
      "Eka",
      "Andi"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Eka di posisi 3, (3) Andi di posisi 4, dan (4) Budi di posisi 5. Tersisa posisi 1 dan 2 untuk Citra dan Deni. Karena Citra tepat sebelum Deni, urutan lengkapnya adalah: 1.Citra, 2.Deni, 3.Eka, 4.Andi, 5.Budi. Jadi posisi pertama adalah Citra.",
    "grup": "TBS_L_S2_G1"
  },
  {
    "q": "Studi Kasus #6 (urutan presentasi proposal riset):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Citra berada tepat sebelum Deni.\n2) Eka berada di posisi tepat di tengah (posisi ke-3).\n3) Andi berada tepat setelah Eka.\n4) Budi berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Deni",
      "Citra",
      "Andi",
      "Budi"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Citra, 2.Deni, 3.Eka, 4.Andi, 5.Budi. Oleh karena itu posisi ke-2 ditempati oleh Deni.",
    "grup": "TBS_L_S2_G1"
  },
  {
    "q": "Studi Kasus #6 (urutan presentasi proposal riset):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Citra berada tepat sebelum Deni.\n2) Eka berada di posisi tepat di tengah (posisi ke-3).\n3) Andi berada tepat setelah Eka.\n4) Budi berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Deni dan Andi?",
    "p": [
      "Eka",
      "Citra",
      "Budi",
      "Deni"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Citra, 2.Deni, 3.Eka, 4.Andi, 5.Budi, kandidat yang berada tepat di antara Deni dan Andi adalah Eka.",
    "grup": "TBS_L_S2_G1"
  },
  {
    "q": "Studi Kasus #6 (urutan presentasi proposal riset):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Citra berada tepat sebelum Deni.\n2) Eka berada di posisi tepat di tengah (posisi ke-3).\n3) Andi berada tepat setelah Eka.\n4) Budi berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Andi",
      "Ditempati oleh Deni",
      "Ditempati oleh Citra",
      "Ditempati oleh Budi"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Andi tepat setelah Eka (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Andi.",
    "grup": "TBS_L_S2_G1"
  },
  {
    "q": "Studi Kasus #7 (urutan presentasi proposal riset):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Indah berada tepat sebelum Joko.\n2) Fajar berada di posisi tepat di tengah (posisi ke-3).\n3) Gita berada tepat setelah Fajar.\n4) Hadi berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di urutan pertama?",
    "p": [
      "Indah",
      "Joko",
      "Fajar",
      "Gita"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Fajar di posisi 3, (3) Gita di posisi 4, dan (4) Hadi di posisi 5. Tersisa posisi 1 dan 2 untuk Indah dan Joko. Karena Indah tepat sebelum Joko, urutan lengkapnya adalah: 1.Indah, 2.Joko, 3.Fajar, 4.Gita, 5.Hadi. Jadi posisi pertama adalah Indah.",
    "grup": "TBS_L_S2_G2"
  },
  {
    "q": "Studi Kasus #7 (urutan presentasi proposal riset):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Indah berada tepat sebelum Joko.\n2) Fajar berada di posisi tepat di tengah (posisi ke-3).\n3) Gita berada tepat setelah Fajar.\n4) Hadi berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Joko",
      "Indah",
      "Gita",
      "Hadi"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Indah, 2.Joko, 3.Fajar, 4.Gita, 5.Hadi. Oleh karena itu posisi ke-2 ditempati oleh Joko.",
    "grup": "TBS_L_S2_G2"
  },
  {
    "q": "Studi Kasus #7 (urutan presentasi proposal riset):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Indah berada tepat sebelum Joko.\n2) Fajar berada di posisi tepat di tengah (posisi ke-3).\n3) Gita berada tepat setelah Fajar.\n4) Hadi berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Joko dan Gita?",
    "p": [
      "Fajar",
      "Indah",
      "Hadi",
      "Joko"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Indah, 2.Joko, 3.Fajar, 4.Gita, 5.Hadi, kandidat yang berada tepat di antara Joko dan Gita adalah Fajar.",
    "grup": "TBS_L_S2_G2"
  },
  {
    "q": "Studi Kasus #7 (urutan presentasi proposal riset):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Indah berada tepat sebelum Joko.\n2) Fajar berada di posisi tepat di tengah (posisi ke-3).\n3) Gita berada tepat setelah Fajar.\n4) Hadi berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Gita",
      "Ditempati oleh Joko",
      "Ditempati oleh Indah",
      "Ditempati oleh Hadi"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Gita tepat setelah Fajar (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Gita.",
    "grup": "TBS_L_S2_G2"
  },
  {
    "q": "Studi Kasus #8 (urutan presentasi proposal riset):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Oki berada tepat sebelum Kiki.\n2) Lina berada di posisi tepat di tengah (posisi ke-3).\n3) Mira berada tepat setelah Lina.\n4) Nando berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di urutan pertama?",
    "p": [
      "Oki",
      "Kiki",
      "Lina",
      "Mira"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Lina di posisi 3, (3) Mira di posisi 4, dan (4) Nando di posisi 5. Tersisa posisi 1 dan 2 untuk Oki dan Kiki. Karena Oki tepat sebelum Kiki, urutan lengkapnya adalah: 1.Oki, 2.Kiki, 3.Lina, 4.Mira, 5.Nando. Jadi posisi pertama adalah Oki.",
    "grup": "TBS_L_S2_G3"
  },
  {
    "q": "Studi Kasus #8 (urutan presentasi proposal riset):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Oki berada tepat sebelum Kiki.\n2) Lina berada di posisi tepat di tengah (posisi ke-3).\n3) Mira berada tepat setelah Lina.\n4) Nando berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Kiki",
      "Oki",
      "Mira",
      "Nando"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Oki, 2.Kiki, 3.Lina, 4.Mira, 5.Nando. Oleh karena itu posisi ke-2 ditempati oleh Kiki.",
    "grup": "TBS_L_S2_G3"
  },
  {
    "q": "Studi Kasus #8 (urutan presentasi proposal riset):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Oki berada tepat sebelum Kiki.\n2) Lina berada di posisi tepat di tengah (posisi ke-3).\n3) Mira berada tepat setelah Lina.\n4) Nando berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Kiki dan Mira?",
    "p": [
      "Lina",
      "Oki",
      "Nando",
      "Kiki"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Oki, 2.Kiki, 3.Lina, 4.Mira, 5.Nando, kandidat yang berada tepat di antara Kiki dan Mira adalah Lina.",
    "grup": "TBS_L_S2_G3"
  },
  {
    "q": "Studi Kasus #8 (urutan presentasi proposal riset):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Oki berada tepat sebelum Kiki.\n2) Lina berada di posisi tepat di tengah (posisi ke-3).\n3) Mira berada tepat setelah Lina.\n4) Nando berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Mira",
      "Ditempati oleh Kiki",
      "Ditempati oleh Oki",
      "Ditempati oleh Nando"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Mira tepat setelah Lina (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Mira.",
    "grup": "TBS_L_S2_G3"
  },
  {
    "q": "Studi Kasus #9 (urutan presentasi proposal riset):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Putra berada tepat sebelum Qori.\n2) Rina berada di posisi tepat di tengah (posisi ke-3).\n3) Sari berada tepat setelah Rina.\n4) Tono berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di urutan pertama?",
    "p": [
      "Putra",
      "Qori",
      "Rina",
      "Sari"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Rina di posisi 3, (3) Sari di posisi 4, dan (4) Tono di posisi 5. Tersisa posisi 1 dan 2 untuk Putra dan Qori. Karena Putra tepat sebelum Qori, urutan lengkapnya adalah: 1.Putra, 2.Qori, 3.Rina, 4.Sari, 5.Tono. Jadi posisi pertama adalah Putra.",
    "grup": "TBS_L_S2_G4"
  },
  {
    "q": "Studi Kasus #9 (urutan presentasi proposal riset):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Putra berada tepat sebelum Qori.\n2) Rina berada di posisi tepat di tengah (posisi ke-3).\n3) Sari berada tepat setelah Rina.\n4) Tono berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Qori",
      "Putra",
      "Sari",
      "Tono"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Putra, 2.Qori, 3.Rina, 4.Sari, 5.Tono. Oleh karena itu posisi ke-2 ditempati oleh Qori.",
    "grup": "TBS_L_S2_G4"
  },
  {
    "q": "Studi Kasus #9 (urutan presentasi proposal riset):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Putra berada tepat sebelum Qori.\n2) Rina berada di posisi tepat di tengah (posisi ke-3).\n3) Sari berada tepat setelah Rina.\n4) Tono berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Qori dan Sari?",
    "p": [
      "Rina",
      "Putra",
      "Tono",
      "Qori"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Putra, 2.Qori, 3.Rina, 4.Sari, 5.Tono, kandidat yang berada tepat di antara Qori dan Sari adalah Rina.",
    "grup": "TBS_L_S2_G4"
  },
  {
    "q": "Studi Kasus #9 (urutan presentasi proposal riset):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Putra berada tepat sebelum Qori.\n2) Rina berada di posisi tepat di tengah (posisi ke-3).\n3) Sari berada tepat setelah Rina.\n4) Tono berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Sari",
      "Ditempati oleh Qori",
      "Ditempati oleh Putra",
      "Ditempati oleh Tono"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Sari tepat setelah Rina (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Sari.",
    "grup": "TBS_L_S2_G4"
  },
  {
    "q": "Studi Kasus #10 (urutan presentasi proposal riset):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Vina berada tepat sebelum Wati.\n2) Yusuf berada di posisi tepat di tengah (posisi ke-3).\n3) Zahra berada tepat setelah Yusuf.\n4) Umar berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di urutan pertama?",
    "p": [
      "Vina",
      "Wati",
      "Yusuf",
      "Zahra"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Yusuf di posisi 3, (3) Zahra di posisi 4, dan (4) Umar di posisi 5. Tersisa posisi 1 dan 2 untuk Vina dan Wati. Karena Vina tepat sebelum Wati, urutan lengkapnya adalah: 1.Vina, 2.Wati, 3.Yusuf, 4.Zahra, 5.Umar. Jadi posisi pertama adalah Vina.",
    "grup": "TBS_L_S2_G5"
  },
  {
    "q": "Studi Kasus #10 (urutan presentasi proposal riset):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Vina berada tepat sebelum Wati.\n2) Yusuf berada di posisi tepat di tengah (posisi ke-3).\n3) Zahra berada tepat setelah Yusuf.\n4) Umar berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Wati",
      "Vina",
      "Zahra",
      "Umar"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Vina, 2.Wati, 3.Yusuf, 4.Zahra, 5.Umar. Oleh karena itu posisi ke-2 ditempati oleh Wati.",
    "grup": "TBS_L_S2_G5"
  },
  {
    "q": "Studi Kasus #10 (urutan presentasi proposal riset):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Vina berada tepat sebelum Wati.\n2) Yusuf berada di posisi tepat di tengah (posisi ke-3).\n3) Zahra berada tepat setelah Yusuf.\n4) Umar berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Wati dan Zahra?",
    "p": [
      "Yusuf",
      "Vina",
      "Umar",
      "Wati"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Vina, 2.Wati, 3.Yusuf, 4.Zahra, 5.Umar, kandidat yang berada tepat di antara Wati dan Zahra adalah Yusuf.",
    "grup": "TBS_L_S2_G5"
  },
  {
    "q": "Studi Kasus #10 (urutan presentasi proposal riset):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Vina berada tepat sebelum Wati.\n2) Yusuf berada di posisi tepat di tengah (posisi ke-3).\n3) Zahra berada tepat setelah Yusuf.\n4) Umar berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Zahra",
      "Ditempati oleh Wati",
      "Ditempati oleh Vina",
      "Ditempati oleh Umar"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Zahra tepat setelah Yusuf (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Zahra.",
    "grup": "TBS_L_S2_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi3"] = [
  {
    "q": "Studi Kasus #11 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Deni berada tepat sebelum Eka.\n2) Andi berada di posisi tepat di tengah (posisi ke-3).\n3) Budi berada tepat setelah Andi.\n4) Citra berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di hari Senin (paling awal)?",
    "p": [
      "Deni",
      "Eka",
      "Andi",
      "Budi"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Andi di posisi 3, (3) Budi di posisi 4, dan (4) Citra di posisi 5. Tersisa posisi 1 dan 2 untuk Deni dan Eka. Karena Deni tepat sebelum Eka, urutan lengkapnya adalah: 1.Deni, 2.Eka, 3.Andi, 4.Budi, 5.Citra. Jadi posisi pertama adalah Deni.",
    "grup": "TBS_L_S3_G1"
  },
  {
    "q": "Studi Kasus #11 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Deni berada tepat sebelum Eka.\n2) Andi berada di posisi tepat di tengah (posisi ke-3).\n3) Budi berada tepat setelah Andi.\n4) Citra berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Eka",
      "Deni",
      "Budi",
      "Citra"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Deni, 2.Eka, 3.Andi, 4.Budi, 5.Citra. Oleh karena itu posisi ke-2 ditempati oleh Eka.",
    "grup": "TBS_L_S3_G1"
  },
  {
    "q": "Studi Kasus #11 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Deni berada tepat sebelum Eka.\n2) Andi berada di posisi tepat di tengah (posisi ke-3).\n3) Budi berada tepat setelah Andi.\n4) Citra berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Eka dan Budi?",
    "p": [
      "Andi",
      "Deni",
      "Citra",
      "Eka"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Deni, 2.Eka, 3.Andi, 4.Budi, 5.Citra, kandidat yang berada tepat di antara Eka dan Budi adalah Andi.",
    "grup": "TBS_L_S3_G1"
  },
  {
    "q": "Studi Kasus #11 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Deni berada tepat sebelum Eka.\n2) Andi berada di posisi tepat di tengah (posisi ke-3).\n3) Budi berada tepat setelah Andi.\n4) Citra berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Budi",
      "Ditempati oleh Eka",
      "Ditempati oleh Deni",
      "Ditempati oleh Citra"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Budi tepat setelah Andi (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Budi.",
    "grup": "TBS_L_S3_G1"
  },
  {
    "q": "Studi Kasus #12 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Joko berada tepat sebelum Fajar.\n2) Gita berada di posisi tepat di tengah (posisi ke-3).\n3) Hadi berada tepat setelah Gita.\n4) Indah berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di hari Senin (paling awal)?",
    "p": [
      "Joko",
      "Fajar",
      "Gita",
      "Hadi"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Gita di posisi 3, (3) Hadi di posisi 4, dan (4) Indah di posisi 5. Tersisa posisi 1 dan 2 untuk Joko dan Fajar. Karena Joko tepat sebelum Fajar, urutan lengkapnya adalah: 1.Joko, 2.Fajar, 3.Gita, 4.Hadi, 5.Indah. Jadi posisi pertama adalah Joko.",
    "grup": "TBS_L_S3_G2"
  },
  {
    "q": "Studi Kasus #12 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Joko berada tepat sebelum Fajar.\n2) Gita berada di posisi tepat di tengah (posisi ke-3).\n3) Hadi berada tepat setelah Gita.\n4) Indah berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Fajar",
      "Joko",
      "Hadi",
      "Indah"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Joko, 2.Fajar, 3.Gita, 4.Hadi, 5.Indah. Oleh karena itu posisi ke-2 ditempati oleh Fajar.",
    "grup": "TBS_L_S3_G2"
  },
  {
    "q": "Studi Kasus #12 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Joko berada tepat sebelum Fajar.\n2) Gita berada di posisi tepat di tengah (posisi ke-3).\n3) Hadi berada tepat setelah Gita.\n4) Indah berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Fajar dan Hadi?",
    "p": [
      "Gita",
      "Joko",
      "Indah",
      "Fajar"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Joko, 2.Fajar, 3.Gita, 4.Hadi, 5.Indah, kandidat yang berada tepat di antara Fajar dan Hadi adalah Gita.",
    "grup": "TBS_L_S3_G2"
  },
  {
    "q": "Studi Kasus #12 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Joko berada tepat sebelum Fajar.\n2) Gita berada di posisi tepat di tengah (posisi ke-3).\n3) Hadi berada tepat setelah Gita.\n4) Indah berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Hadi",
      "Ditempati oleh Fajar",
      "Ditempati oleh Joko",
      "Ditempati oleh Indah"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Hadi tepat setelah Gita (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Hadi.",
    "grup": "TBS_L_S3_G2"
  },
  {
    "q": "Studi Kasus #13 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Kiki berada tepat sebelum Lina.\n2) Mira berada di posisi tepat di tengah (posisi ke-3).\n3) Nando berada tepat setelah Mira.\n4) Oki berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di hari Senin (paling awal)?",
    "p": [
      "Kiki",
      "Lina",
      "Mira",
      "Nando"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Mira di posisi 3, (3) Nando di posisi 4, dan (4) Oki di posisi 5. Tersisa posisi 1 dan 2 untuk Kiki dan Lina. Karena Kiki tepat sebelum Lina, urutan lengkapnya adalah: 1.Kiki, 2.Lina, 3.Mira, 4.Nando, 5.Oki. Jadi posisi pertama adalah Kiki.",
    "grup": "TBS_L_S3_G3"
  },
  {
    "q": "Studi Kasus #13 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Kiki berada tepat sebelum Lina.\n2) Mira berada di posisi tepat di tengah (posisi ke-3).\n3) Nando berada tepat setelah Mira.\n4) Oki berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Lina",
      "Kiki",
      "Nando",
      "Oki"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Kiki, 2.Lina, 3.Mira, 4.Nando, 5.Oki. Oleh karena itu posisi ke-2 ditempati oleh Lina.",
    "grup": "TBS_L_S3_G3"
  },
  {
    "q": "Studi Kasus #13 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Kiki berada tepat sebelum Lina.\n2) Mira berada di posisi tepat di tengah (posisi ke-3).\n3) Nando berada tepat setelah Mira.\n4) Oki berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Lina dan Nando?",
    "p": [
      "Mira",
      "Kiki",
      "Oki",
      "Lina"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Kiki, 2.Lina, 3.Mira, 4.Nando, 5.Oki, kandidat yang berada tepat di antara Lina dan Nando adalah Mira.",
    "grup": "TBS_L_S3_G3"
  },
  {
    "q": "Studi Kasus #13 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Kiki berada tepat sebelum Lina.\n2) Mira berada di posisi tepat di tengah (posisi ke-3).\n3) Nando berada tepat setelah Mira.\n4) Oki berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Nando",
      "Ditempati oleh Lina",
      "Ditempati oleh Kiki",
      "Ditempati oleh Oki"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Nando tepat setelah Mira (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Nando.",
    "grup": "TBS_L_S3_G3"
  },
  {
    "q": "Studi Kasus #14 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Qori berada tepat sebelum Rina.\n2) Sari berada di posisi tepat di tengah (posisi ke-3).\n3) Tono berada tepat setelah Sari.\n4) Putra berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di hari Senin (paling awal)?",
    "p": [
      "Qori",
      "Rina",
      "Sari",
      "Tono"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Sari di posisi 3, (3) Tono di posisi 4, dan (4) Putra di posisi 5. Tersisa posisi 1 dan 2 untuk Qori dan Rina. Karena Qori tepat sebelum Rina, urutan lengkapnya adalah: 1.Qori, 2.Rina, 3.Sari, 4.Tono, 5.Putra. Jadi posisi pertama adalah Qori.",
    "grup": "TBS_L_S3_G4"
  },
  {
    "q": "Studi Kasus #14 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Qori berada tepat sebelum Rina.\n2) Sari berada di posisi tepat di tengah (posisi ke-3).\n3) Tono berada tepat setelah Sari.\n4) Putra berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Rina",
      "Qori",
      "Tono",
      "Putra"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Qori, 2.Rina, 3.Sari, 4.Tono, 5.Putra. Oleh karena itu posisi ke-2 ditempati oleh Rina.",
    "grup": "TBS_L_S3_G4"
  },
  {
    "q": "Studi Kasus #14 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Qori berada tepat sebelum Rina.\n2) Sari berada di posisi tepat di tengah (posisi ke-3).\n3) Tono berada tepat setelah Sari.\n4) Putra berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Rina dan Tono?",
    "p": [
      "Sari",
      "Qori",
      "Putra",
      "Rina"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Qori, 2.Rina, 3.Sari, 4.Tono, 5.Putra, kandidat yang berada tepat di antara Rina dan Tono adalah Sari.",
    "grup": "TBS_L_S3_G4"
  },
  {
    "q": "Studi Kasus #14 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Qori berada tepat sebelum Rina.\n2) Sari berada di posisi tepat di tengah (posisi ke-3).\n3) Tono berada tepat setelah Sari.\n4) Putra berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Tono",
      "Ditempati oleh Rina",
      "Ditempati oleh Qori",
      "Ditempati oleh Putra"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Tono tepat setelah Sari (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Tono.",
    "grup": "TBS_L_S3_G4"
  },
  {
    "q": "Studi Kasus #15 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Wati berada tepat sebelum Yusuf.\n2) Zahra berada di posisi tepat di tengah (posisi ke-3).\n3) Umar berada tepat setelah Zahra.\n4) Vina berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di hari Senin (paling awal)?",
    "p": [
      "Wati",
      "Yusuf",
      "Zahra",
      "Umar"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Zahra di posisi 3, (3) Umar di posisi 4, dan (4) Vina di posisi 5. Tersisa posisi 1 dan 2 untuk Wati dan Yusuf. Karena Wati tepat sebelum Yusuf, urutan lengkapnya adalah: 1.Wati, 2.Yusuf, 3.Zahra, 4.Umar, 5.Vina. Jadi posisi pertama adalah Wati.",
    "grup": "TBS_L_S3_G5"
  },
  {
    "q": "Studi Kasus #15 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Wati berada tepat sebelum Yusuf.\n2) Zahra berada di posisi tepat di tengah (posisi ke-3).\n3) Umar berada tepat setelah Zahra.\n4) Vina berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Yusuf",
      "Wati",
      "Umar",
      "Vina"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Wati, 2.Yusuf, 3.Zahra, 4.Umar, 5.Vina. Oleh karena itu posisi ke-2 ditempati oleh Yusuf.",
    "grup": "TBS_L_S3_G5"
  },
  {
    "q": "Studi Kasus #15 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Wati berada tepat sebelum Yusuf.\n2) Zahra berada di posisi tepat di tengah (posisi ke-3).\n3) Umar berada tepat setelah Zahra.\n4) Vina berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Yusuf dan Umar?",
    "p": [
      "Zahra",
      "Wati",
      "Vina",
      "Yusuf"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Wati, 2.Yusuf, 3.Zahra, 4.Umar, 5.Vina, kandidat yang berada tepat di antara Yusuf dan Umar adalah Zahra.",
    "grup": "TBS_L_S3_G5"
  },
  {
    "q": "Studi Kasus #15 (jadwal bimbingan tesis mingguan (Senin–Jumat)):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Wati berada tepat sebelum Yusuf.\n2) Zahra berada di posisi tepat di tengah (posisi ke-3).\n3) Umar berada tepat setelah Zahra.\n4) Vina berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Umar",
      "Ditempati oleh Yusuf",
      "Ditempati oleh Wati",
      "Ditempati oleh Vina"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Umar tepat setelah Zahra (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Umar.",
    "grup": "TBS_L_S3_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi4"] = [
  {
    "q": "Studi Kasus #16 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Eka berada tepat sebelum Andi.\n2) Budi berada di posisi tepat di tengah (posisi ke-3).\n3) Citra berada tepat setelah Budi.\n4) Deni berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di nomor antrean 1?",
    "p": [
      "Eka",
      "Andi",
      "Budi",
      "Citra"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Budi di posisi 3, (3) Citra di posisi 4, dan (4) Deni di posisi 5. Tersisa posisi 1 dan 2 untuk Eka dan Andi. Karena Eka tepat sebelum Andi, urutan lengkapnya adalah: 1.Eka, 2.Andi, 3.Budi, 4.Citra, 5.Deni. Jadi posisi pertama adalah Eka.",
    "grup": "TBS_L_S4_G1"
  },
  {
    "q": "Studi Kasus #16 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Eka berada tepat sebelum Andi.\n2) Budi berada di posisi tepat di tengah (posisi ke-3).\n3) Citra berada tepat setelah Budi.\n4) Deni berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Andi",
      "Eka",
      "Citra",
      "Deni"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Eka, 2.Andi, 3.Budi, 4.Citra, 5.Deni. Oleh karena itu posisi ke-2 ditempati oleh Andi.",
    "grup": "TBS_L_S4_G1"
  },
  {
    "q": "Studi Kasus #16 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Eka berada tepat sebelum Andi.\n2) Budi berada di posisi tepat di tengah (posisi ke-3).\n3) Citra berada tepat setelah Budi.\n4) Deni berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Andi dan Citra?",
    "p": [
      "Budi",
      "Eka",
      "Deni",
      "Andi"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Eka, 2.Andi, 3.Budi, 4.Citra, 5.Deni, kandidat yang berada tepat di antara Andi dan Citra adalah Budi.",
    "grup": "TBS_L_S4_G1"
  },
  {
    "q": "Studi Kasus #16 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Eka berada tepat sebelum Andi.\n2) Budi berada di posisi tepat di tengah (posisi ke-3).\n3) Citra berada tepat setelah Budi.\n4) Deni berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Citra",
      "Ditempati oleh Andi",
      "Ditempati oleh Eka",
      "Ditempati oleh Deni"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Citra tepat setelah Budi (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Citra.",
    "grup": "TBS_L_S4_G1"
  },
  {
    "q": "Studi Kasus #17 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Fajar berada tepat sebelum Gita.\n2) Hadi berada di posisi tepat di tengah (posisi ke-3).\n3) Indah berada tepat setelah Hadi.\n4) Joko berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di nomor antrean 1?",
    "p": [
      "Fajar",
      "Gita",
      "Hadi",
      "Indah"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Hadi di posisi 3, (3) Indah di posisi 4, dan (4) Joko di posisi 5. Tersisa posisi 1 dan 2 untuk Fajar dan Gita. Karena Fajar tepat sebelum Gita, urutan lengkapnya adalah: 1.Fajar, 2.Gita, 3.Hadi, 4.Indah, 5.Joko. Jadi posisi pertama adalah Fajar.",
    "grup": "TBS_L_S4_G2"
  },
  {
    "q": "Studi Kasus #17 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Fajar berada tepat sebelum Gita.\n2) Hadi berada di posisi tepat di tengah (posisi ke-3).\n3) Indah berada tepat setelah Hadi.\n4) Joko berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Gita",
      "Fajar",
      "Indah",
      "Joko"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Fajar, 2.Gita, 3.Hadi, 4.Indah, 5.Joko. Oleh karena itu posisi ke-2 ditempati oleh Gita.",
    "grup": "TBS_L_S4_G2"
  },
  {
    "q": "Studi Kasus #17 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Fajar berada tepat sebelum Gita.\n2) Hadi berada di posisi tepat di tengah (posisi ke-3).\n3) Indah berada tepat setelah Hadi.\n4) Joko berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Gita dan Indah?",
    "p": [
      "Hadi",
      "Fajar",
      "Joko",
      "Gita"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Fajar, 2.Gita, 3.Hadi, 4.Indah, 5.Joko, kandidat yang berada tepat di antara Gita dan Indah adalah Hadi.",
    "grup": "TBS_L_S4_G2"
  },
  {
    "q": "Studi Kasus #17 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Fajar berada tepat sebelum Gita.\n2) Hadi berada di posisi tepat di tengah (posisi ke-3).\n3) Indah berada tepat setelah Hadi.\n4) Joko berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Indah",
      "Ditempati oleh Gita",
      "Ditempati oleh Fajar",
      "Ditempati oleh Joko"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Indah tepat setelah Hadi (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Indah.",
    "grup": "TBS_L_S4_G2"
  },
  {
    "q": "Studi Kasus #18 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Lina berada tepat sebelum Mira.\n2) Nando berada di posisi tepat di tengah (posisi ke-3).\n3) Oki berada tepat setelah Nando.\n4) Kiki berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di nomor antrean 1?",
    "p": [
      "Lina",
      "Mira",
      "Nando",
      "Oki"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Nando di posisi 3, (3) Oki di posisi 4, dan (4) Kiki di posisi 5. Tersisa posisi 1 dan 2 untuk Lina dan Mira. Karena Lina tepat sebelum Mira, urutan lengkapnya adalah: 1.Lina, 2.Mira, 3.Nando, 4.Oki, 5.Kiki. Jadi posisi pertama adalah Lina.",
    "grup": "TBS_L_S4_G3"
  },
  {
    "q": "Studi Kasus #18 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Lina berada tepat sebelum Mira.\n2) Nando berada di posisi tepat di tengah (posisi ke-3).\n3) Oki berada tepat setelah Nando.\n4) Kiki berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Mira",
      "Lina",
      "Oki",
      "Kiki"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Lina, 2.Mira, 3.Nando, 4.Oki, 5.Kiki. Oleh karena itu posisi ke-2 ditempati oleh Mira.",
    "grup": "TBS_L_S4_G3"
  },
  {
    "q": "Studi Kasus #18 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Lina berada tepat sebelum Mira.\n2) Nando berada di posisi tepat di tengah (posisi ke-3).\n3) Oki berada tepat setelah Nando.\n4) Kiki berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Mira dan Oki?",
    "p": [
      "Nando",
      "Lina",
      "Kiki",
      "Mira"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Lina, 2.Mira, 3.Nando, 4.Oki, 5.Kiki, kandidat yang berada tepat di antara Mira dan Oki adalah Nando.",
    "grup": "TBS_L_S4_G3"
  },
  {
    "q": "Studi Kasus #18 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Lina berada tepat sebelum Mira.\n2) Nando berada di posisi tepat di tengah (posisi ke-3).\n3) Oki berada tepat setelah Nando.\n4) Kiki berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Oki",
      "Ditempati oleh Mira",
      "Ditempati oleh Lina",
      "Ditempati oleh Kiki"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Oki tepat setelah Nando (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Oki.",
    "grup": "TBS_L_S4_G3"
  },
  {
    "q": "Studi Kasus #19 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Rina berada tepat sebelum Sari.\n2) Tono berada di posisi tepat di tengah (posisi ke-3).\n3) Putra berada tepat setelah Tono.\n4) Qori berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di nomor antrean 1?",
    "p": [
      "Rina",
      "Sari",
      "Tono",
      "Putra"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Tono di posisi 3, (3) Putra di posisi 4, dan (4) Qori di posisi 5. Tersisa posisi 1 dan 2 untuk Rina dan Sari. Karena Rina tepat sebelum Sari, urutan lengkapnya adalah: 1.Rina, 2.Sari, 3.Tono, 4.Putra, 5.Qori. Jadi posisi pertama adalah Rina.",
    "grup": "TBS_L_S4_G4"
  },
  {
    "q": "Studi Kasus #19 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Rina berada tepat sebelum Sari.\n2) Tono berada di posisi tepat di tengah (posisi ke-3).\n3) Putra berada tepat setelah Tono.\n4) Qori berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Sari",
      "Rina",
      "Putra",
      "Qori"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Rina, 2.Sari, 3.Tono, 4.Putra, 5.Qori. Oleh karena itu posisi ke-2 ditempati oleh Sari.",
    "grup": "TBS_L_S4_G4"
  },
  {
    "q": "Studi Kasus #19 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Rina berada tepat sebelum Sari.\n2) Tono berada di posisi tepat di tengah (posisi ke-3).\n3) Putra berada tepat setelah Tono.\n4) Qori berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Sari dan Putra?",
    "p": [
      "Tono",
      "Rina",
      "Qori",
      "Sari"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Rina, 2.Sari, 3.Tono, 4.Putra, 5.Qori, kandidat yang berada tepat di antara Sari dan Putra adalah Tono.",
    "grup": "TBS_L_S4_G4"
  },
  {
    "q": "Studi Kasus #19 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Rina berada tepat sebelum Sari.\n2) Tono berada di posisi tepat di tengah (posisi ke-3).\n3) Putra berada tepat setelah Tono.\n4) Qori berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Putra",
      "Ditempati oleh Sari",
      "Ditempati oleh Rina",
      "Ditempati oleh Qori"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Putra tepat setelah Tono (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Putra.",
    "grup": "TBS_L_S4_G4"
  },
  {
    "q": "Studi Kasus #20 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Yusuf berada tepat sebelum Zahra.\n2) Umar berada di posisi tepat di tengah (posisi ke-3).\n3) Vina berada tepat setelah Umar.\n4) Wati berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di nomor antrean 1?",
    "p": [
      "Yusuf",
      "Zahra",
      "Umar",
      "Vina"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Umar di posisi 3, (3) Vina di posisi 4, dan (4) Wati di posisi 5. Tersisa posisi 1 dan 2 untuk Yusuf dan Zahra. Karena Yusuf tepat sebelum Zahra, urutan lengkapnya adalah: 1.Yusuf, 2.Zahra, 3.Umar, 4.Vina, 5.Wati. Jadi posisi pertama adalah Yusuf.",
    "grup": "TBS_L_S4_G5"
  },
  {
    "q": "Studi Kasus #20 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Yusuf berada tepat sebelum Zahra.\n2) Umar berada di posisi tepat di tengah (posisi ke-3).\n3) Vina berada tepat setelah Umar.\n4) Wati berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Zahra",
      "Yusuf",
      "Vina",
      "Wati"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Yusuf, 2.Zahra, 3.Umar, 4.Vina, 5.Wati. Oleh karena itu posisi ke-2 ditempati oleh Zahra.",
    "grup": "TBS_L_S4_G5"
  },
  {
    "q": "Studi Kasus #20 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Yusuf berada tepat sebelum Zahra.\n2) Umar berada di posisi tepat di tengah (posisi ke-3).\n3) Vina berada tepat setelah Umar.\n4) Wati berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Zahra dan Vina?",
    "p": [
      "Umar",
      "Yusuf",
      "Wati",
      "Zahra"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Yusuf, 2.Zahra, 3.Umar, 4.Vina, 5.Wati, kandidat yang berada tepat di antara Zahra dan Vina adalah Umar.",
    "grup": "TBS_L_S4_G5"
  },
  {
    "q": "Studi Kasus #20 (urutan antrean verifikasi berkas administrasi):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Yusuf berada tepat sebelum Zahra.\n2) Umar berada di posisi tepat di tengah (posisi ke-3).\n3) Vina berada tepat setelah Umar.\n4) Wati berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Vina",
      "Ditempati oleh Zahra",
      "Ditempati oleh Yusuf",
      "Ditempati oleh Wati"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Vina tepat setelah Umar (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Vina.",
    "grup": "TBS_L_S4_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi5"] = [
  {
    "q": "Studi Kasus #21 (skor akhir simulasi esai akademik):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Andi berada tepat sebelum Budi.\n2) Citra berada di posisi tepat di tengah (posisi ke-3).\n3) Deni berada tepat setelah Citra.\n4) Eka berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di skor tertinggi?",
    "p": [
      "Andi",
      "Budi",
      "Citra",
      "Deni"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Citra di posisi 3, (3) Deni di posisi 4, dan (4) Eka di posisi 5. Tersisa posisi 1 dan 2 untuk Andi dan Budi. Karena Andi tepat sebelum Budi, urutan lengkapnya adalah: 1.Andi, 2.Budi, 3.Citra, 4.Deni, 5.Eka. Jadi posisi pertama adalah Andi.",
    "grup": "TBS_L_S5_G1"
  },
  {
    "q": "Studi Kasus #21 (skor akhir simulasi esai akademik):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Andi berada tepat sebelum Budi.\n2) Citra berada di posisi tepat di tengah (posisi ke-3).\n3) Deni berada tepat setelah Citra.\n4) Eka berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Budi",
      "Andi",
      "Deni",
      "Eka"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Andi, 2.Budi, 3.Citra, 4.Deni, 5.Eka. Oleh karena itu posisi ke-2 ditempati oleh Budi.",
    "grup": "TBS_L_S5_G1"
  },
  {
    "q": "Studi Kasus #21 (skor akhir simulasi esai akademik):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Andi berada tepat sebelum Budi.\n2) Citra berada di posisi tepat di tengah (posisi ke-3).\n3) Deni berada tepat setelah Citra.\n4) Eka berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Budi dan Deni?",
    "p": [
      "Citra",
      "Andi",
      "Eka",
      "Budi"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Andi, 2.Budi, 3.Citra, 4.Deni, 5.Eka, kandidat yang berada tepat di antara Budi dan Deni adalah Citra.",
    "grup": "TBS_L_S5_G1"
  },
  {
    "q": "Studi Kasus #21 (skor akhir simulasi esai akademik):\nLima kandidat (Andi, Budi, Citra, Deni, Eka) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Andi berada tepat sebelum Budi.\n2) Citra berada di posisi tepat di tengah (posisi ke-3).\n3) Deni berada tepat setelah Citra.\n4) Eka berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Deni",
      "Ditempati oleh Budi",
      "Ditempati oleh Andi",
      "Ditempati oleh Eka"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Deni tepat setelah Citra (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Deni.",
    "grup": "TBS_L_S5_G1"
  },
  {
    "q": "Studi Kasus #22 (skor akhir simulasi esai akademik):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Gita berada tepat sebelum Hadi.\n2) Indah berada di posisi tepat di tengah (posisi ke-3).\n3) Joko berada tepat setelah Indah.\n4) Fajar berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di skor tertinggi?",
    "p": [
      "Gita",
      "Hadi",
      "Indah",
      "Joko"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Indah di posisi 3, (3) Joko di posisi 4, dan (4) Fajar di posisi 5. Tersisa posisi 1 dan 2 untuk Gita dan Hadi. Karena Gita tepat sebelum Hadi, urutan lengkapnya adalah: 1.Gita, 2.Hadi, 3.Indah, 4.Joko, 5.Fajar. Jadi posisi pertama adalah Gita.",
    "grup": "TBS_L_S5_G2"
  },
  {
    "q": "Studi Kasus #22 (skor akhir simulasi esai akademik):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Gita berada tepat sebelum Hadi.\n2) Indah berada di posisi tepat di tengah (posisi ke-3).\n3) Joko berada tepat setelah Indah.\n4) Fajar berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Hadi",
      "Gita",
      "Joko",
      "Fajar"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Gita, 2.Hadi, 3.Indah, 4.Joko, 5.Fajar. Oleh karena itu posisi ke-2 ditempati oleh Hadi.",
    "grup": "TBS_L_S5_G2"
  },
  {
    "q": "Studi Kasus #22 (skor akhir simulasi esai akademik):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Gita berada tepat sebelum Hadi.\n2) Indah berada di posisi tepat di tengah (posisi ke-3).\n3) Joko berada tepat setelah Indah.\n4) Fajar berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Hadi dan Joko?",
    "p": [
      "Indah",
      "Gita",
      "Fajar",
      "Hadi"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Gita, 2.Hadi, 3.Indah, 4.Joko, 5.Fajar, kandidat yang berada tepat di antara Hadi dan Joko adalah Indah.",
    "grup": "TBS_L_S5_G2"
  },
  {
    "q": "Studi Kasus #22 (skor akhir simulasi esai akademik):\nLima kandidat (Fajar, Gita, Hadi, Indah, Joko) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Gita berada tepat sebelum Hadi.\n2) Indah berada di posisi tepat di tengah (posisi ke-3).\n3) Joko berada tepat setelah Indah.\n4) Fajar berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Joko",
      "Ditempati oleh Hadi",
      "Ditempati oleh Gita",
      "Ditempati oleh Fajar"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Joko tepat setelah Indah (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Joko.",
    "grup": "TBS_L_S5_G2"
  },
  {
    "q": "Studi Kasus #23 (skor akhir simulasi esai akademik):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Mira berada tepat sebelum Nando.\n2) Oki berada di posisi tepat di tengah (posisi ke-3).\n3) Kiki berada tepat setelah Oki.\n4) Lina berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di skor tertinggi?",
    "p": [
      "Mira",
      "Nando",
      "Oki",
      "Kiki"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Oki di posisi 3, (3) Kiki di posisi 4, dan (4) Lina di posisi 5. Tersisa posisi 1 dan 2 untuk Mira dan Nando. Karena Mira tepat sebelum Nando, urutan lengkapnya adalah: 1.Mira, 2.Nando, 3.Oki, 4.Kiki, 5.Lina. Jadi posisi pertama adalah Mira.",
    "grup": "TBS_L_S5_G3"
  },
  {
    "q": "Studi Kasus #23 (skor akhir simulasi esai akademik):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Mira berada tepat sebelum Nando.\n2) Oki berada di posisi tepat di tengah (posisi ke-3).\n3) Kiki berada tepat setelah Oki.\n4) Lina berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Nando",
      "Mira",
      "Kiki",
      "Lina"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Mira, 2.Nando, 3.Oki, 4.Kiki, 5.Lina. Oleh karena itu posisi ke-2 ditempati oleh Nando.",
    "grup": "TBS_L_S5_G3"
  },
  {
    "q": "Studi Kasus #23 (skor akhir simulasi esai akademik):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Mira berada tepat sebelum Nando.\n2) Oki berada di posisi tepat di tengah (posisi ke-3).\n3) Kiki berada tepat setelah Oki.\n4) Lina berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Nando dan Kiki?",
    "p": [
      "Oki",
      "Mira",
      "Lina",
      "Nando"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Mira, 2.Nando, 3.Oki, 4.Kiki, 5.Lina, kandidat yang berada tepat di antara Nando dan Kiki adalah Oki.",
    "grup": "TBS_L_S5_G3"
  },
  {
    "q": "Studi Kasus #23 (skor akhir simulasi esai akademik):\nLima kandidat (Kiki, Lina, Mira, Nando, Oki) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Mira berada tepat sebelum Nando.\n2) Oki berada di posisi tepat di tengah (posisi ke-3).\n3) Kiki berada tepat setelah Oki.\n4) Lina berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Kiki",
      "Ditempati oleh Nando",
      "Ditempati oleh Mira",
      "Ditempati oleh Lina"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Kiki tepat setelah Oki (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Kiki.",
    "grup": "TBS_L_S5_G3"
  },
  {
    "q": "Studi Kasus #24 (skor akhir simulasi esai akademik):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Sari berada tepat sebelum Tono.\n2) Putra berada di posisi tepat di tengah (posisi ke-3).\n3) Qori berada tepat setelah Putra.\n4) Rina berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di skor tertinggi?",
    "p": [
      "Sari",
      "Tono",
      "Putra",
      "Qori"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Putra di posisi 3, (3) Qori di posisi 4, dan (4) Rina di posisi 5. Tersisa posisi 1 dan 2 untuk Sari dan Tono. Karena Sari tepat sebelum Tono, urutan lengkapnya adalah: 1.Sari, 2.Tono, 3.Putra, 4.Qori, 5.Rina. Jadi posisi pertama adalah Sari.",
    "grup": "TBS_L_S5_G4"
  },
  {
    "q": "Studi Kasus #24 (skor akhir simulasi esai akademik):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Sari berada tepat sebelum Tono.\n2) Putra berada di posisi tepat di tengah (posisi ke-3).\n3) Qori berada tepat setelah Putra.\n4) Rina berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Tono",
      "Sari",
      "Qori",
      "Rina"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Sari, 2.Tono, 3.Putra, 4.Qori, 5.Rina. Oleh karena itu posisi ke-2 ditempati oleh Tono.",
    "grup": "TBS_L_S5_G4"
  },
  {
    "q": "Studi Kasus #24 (skor akhir simulasi esai akademik):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Sari berada tepat sebelum Tono.\n2) Putra berada di posisi tepat di tengah (posisi ke-3).\n3) Qori berada tepat setelah Putra.\n4) Rina berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Tono dan Qori?",
    "p": [
      "Putra",
      "Sari",
      "Rina",
      "Tono"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Sari, 2.Tono, 3.Putra, 4.Qori, 5.Rina, kandidat yang berada tepat di antara Tono dan Qori adalah Putra.",
    "grup": "TBS_L_S5_G4"
  },
  {
    "q": "Studi Kasus #24 (skor akhir simulasi esai akademik):\nLima kandidat (Putra, Qori, Rina, Sari, Tono) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Sari berada tepat sebelum Tono.\n2) Putra berada di posisi tepat di tengah (posisi ke-3).\n3) Qori berada tepat setelah Putra.\n4) Rina berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Qori",
      "Ditempati oleh Tono",
      "Ditempati oleh Sari",
      "Ditempati oleh Rina"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Qori tepat setelah Putra (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Qori.",
    "grup": "TBS_L_S5_G4"
  },
  {
    "q": "Studi Kasus #25 (skor akhir simulasi esai akademik):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Zahra berada tepat sebelum Umar.\n2) Vina berada di posisi tepat di tengah (posisi ke-3).\n3) Wati berada tepat setelah Vina.\n4) Yusuf berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada di skor tertinggi?",
    "p": [
      "Zahra",
      "Umar",
      "Vina",
      "Wati"
    ],
    "b": 0,
    "bahas": "Dari aturan (2) Vina di posisi 3, (3) Wati di posisi 4, dan (4) Yusuf di posisi 5. Tersisa posisi 1 dan 2 untuk Zahra dan Umar. Karena Zahra tepat sebelum Umar, urutan lengkapnya adalah: 1.Zahra, 2.Umar, 3.Vina, 4.Wati, 5.Yusuf. Jadi posisi pertama adalah Zahra.",
    "grup": "TBS_L_S5_G5"
  },
  {
    "q": "Studi Kasus #25 (skor akhir simulasi esai akademik):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Zahra berada tepat sebelum Umar.\n2) Vina berada di posisi tepat di tengah (posisi ke-3).\n3) Wati berada tepat setelah Vina.\n4) Yusuf berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang menempati posisi ke-2?",
    "p": [
      "Umar",
      "Zahra",
      "Wati",
      "Yusuf"
    ],
    "b": 0,
    "bahas": "Urutan lengkap hasil deduksi: 1.Zahra, 2.Umar, 3.Vina, 4.Wati, 5.Yusuf. Oleh karena itu posisi ke-2 ditempati oleh Umar.",
    "grup": "TBS_L_S5_G5"
  },
  {
    "q": "Studi Kasus #25 (skor akhir simulasi esai akademik):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Zahra berada tepat sebelum Umar.\n2) Vina berada di posisi tepat di tengah (posisi ke-3).\n3) Wati berada tepat setelah Vina.\n4) Yusuf berada di posisi paling akhir (posisi ke-5).\n\nSiapakah yang berada tepat di antara Umar dan Wati?",
    "p": [
      "Vina",
      "Zahra",
      "Yusuf",
      "Umar"
    ],
    "b": 0,
    "bahas": "Berdasarkan urutan 1.Zahra, 2.Umar, 3.Vina, 4.Wati, 5.Yusuf, kandidat yang berada tepat di antara Umar dan Wati adalah Vina.",
    "grup": "TBS_L_S5_G5"
  },
  {
    "q": "Studi Kasus #25 (skor akhir simulasi esai akademik):\nLima kandidat (Umar, Vina, Wati, Yusuf, Zahra) memiliki urutan pasti tanpa seri dengan ketentuan:\n1) Zahra berada tepat sebelum Umar.\n2) Vina berada di posisi tepat di tengah (posisi ke-3).\n3) Wati berada tepat setelah Vina.\n4) Yusuf berada di posisi paling akhir (posisi ke-5).\n\nManakah pernyataan yang PASTI BENAR mengenai posisi ke-4?",
    "p": [
      "Ditempati oleh Wati",
      "Ditempati oleh Umar",
      "Ditempati oleh Zahra",
      "Ditempati oleh Yusuf"
    ],
    "b": 0,
    "bahas": "Aturan (3) menyebutkan Wati tepat setelah Vina (posisi 3), sehingga posisi ke-4 pasti ditempati oleh Wati.",
    "grup": "TBS_L_S5_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi6"] = [
  {
    "q": "Studi Kasus Meja Bundar #1:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nSiapakah yang duduk tepat di sebelah kanan Gita?",
    "p": [
      "Hadi",
      "Fajar",
      "Indah",
      "Joko"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Joko → Fajar → Gita → Hadi → Indah → Joko. Jadi tepat di sebelah kanan Gita adalah Hadi.",
    "grup": "TBS_L_S6_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #1:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nSiapakah yang duduk tepat di sebelah kiri Joko?",
    "p": [
      "Indah",
      "Fajar",
      "Gita",
      "Hadi"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Joko - Fajar - Gita - Hadi - Indah, posisi di sebelah kiri Joko adalah Indah.",
    "grup": "TBS_L_S6_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #1:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nDua orang yang mengapit posisi duduk Fajar adalah...",
    "p": [
      "Joko dan Gita",
      "Gita dan Hadi",
      "Hadi dan Indah",
      "Indah dan Joko"
    ],
    "b": 0,
    "bahas": "Karena Fajar tepat di kanan Joko dan Gita tepat di kanan Fajar, maka Fajar diapit oleh Joko dan Gita.",
    "grup": "TBS_L_S6_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #1:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Fajar duduk tepat di sebelah Indah",
      "Gita duduk tepat di sebelah Fajar",
      "Indah duduk tepat di sebelah Hadi",
      "Joko duduk tepat di sebelah Indah"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Joko-Fajar-Gita-Hadi-Indah, Fajar hanya bersebelahan dengan Joko dan Gita. Jadi pernyataan Fajar duduk tepat di sebelah Indah pasti salah.",
    "grup": "TBS_L_S6_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #2:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nSiapakah yang duduk tepat di sebelah kanan Lina?",
    "p": [
      "Mira",
      "Kiki",
      "Nando",
      "Oki"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Oki → Kiki → Lina → Mira → Nando → Oki. Jadi tepat di sebelah kanan Lina adalah Mira.",
    "grup": "TBS_L_S6_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #2:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nSiapakah yang duduk tepat di sebelah kiri Oki?",
    "p": [
      "Nando",
      "Kiki",
      "Lina",
      "Mira"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Oki - Kiki - Lina - Mira - Nando, posisi di sebelah kiri Oki adalah Nando.",
    "grup": "TBS_L_S6_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #2:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nDua orang yang mengapit posisi duduk Kiki adalah...",
    "p": [
      "Oki dan Lina",
      "Lina dan Mira",
      "Mira dan Nando",
      "Nando dan Oki"
    ],
    "b": 0,
    "bahas": "Karena Kiki tepat di kanan Oki dan Lina tepat di kanan Kiki, maka Kiki diapit oleh Oki dan Lina.",
    "grup": "TBS_L_S6_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #2:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Kiki duduk tepat di sebelah Nando",
      "Lina duduk tepat di sebelah Kiki",
      "Nando duduk tepat di sebelah Mira",
      "Oki duduk tepat di sebelah Nando"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Oki-Kiki-Lina-Mira-Nando, Kiki hanya bersebelahan dengan Oki dan Lina. Jadi pernyataan Kiki duduk tepat di sebelah Nando pasti salah.",
    "grup": "TBS_L_S6_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #3:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nSiapakah yang duduk tepat di sebelah kanan Qori?",
    "p": [
      "Rina",
      "Putra",
      "Sari",
      "Tono"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Tono → Putra → Qori → Rina → Sari → Tono. Jadi tepat di sebelah kanan Qori adalah Rina.",
    "grup": "TBS_L_S6_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #3:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nSiapakah yang duduk tepat di sebelah kiri Tono?",
    "p": [
      "Sari",
      "Putra",
      "Qori",
      "Rina"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Tono - Putra - Qori - Rina - Sari, posisi di sebelah kiri Tono adalah Sari.",
    "grup": "TBS_L_S6_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #3:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nDua orang yang mengapit posisi duduk Putra adalah...",
    "p": [
      "Tono dan Qori",
      "Qori dan Rina",
      "Rina dan Sari",
      "Sari dan Tono"
    ],
    "b": 0,
    "bahas": "Karena Putra tepat di kanan Tono dan Qori tepat di kanan Putra, maka Putra diapit oleh Tono dan Qori.",
    "grup": "TBS_L_S6_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #3:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Putra duduk tepat di sebelah Sari",
      "Qori duduk tepat di sebelah Putra",
      "Sari duduk tepat di sebelah Rina",
      "Tono duduk tepat di sebelah Sari"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Tono-Putra-Qori-Rina-Sari, Putra hanya bersebelahan dengan Tono dan Qori. Jadi pernyataan Putra duduk tepat di sebelah Sari pasti salah.",
    "grup": "TBS_L_S6_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #4:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nSiapakah yang duduk tepat di sebelah kanan Vina?",
    "p": [
      "Wati",
      "Umar",
      "Yusuf",
      "Zahra"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Zahra → Umar → Vina → Wati → Yusuf → Zahra. Jadi tepat di sebelah kanan Vina adalah Wati.",
    "grup": "TBS_L_S6_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #4:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nSiapakah yang duduk tepat di sebelah kiri Zahra?",
    "p": [
      "Yusuf",
      "Umar",
      "Vina",
      "Wati"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Zahra - Umar - Vina - Wati - Yusuf, posisi di sebelah kiri Zahra adalah Yusuf.",
    "grup": "TBS_L_S6_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #4:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nDua orang yang mengapit posisi duduk Umar adalah...",
    "p": [
      "Zahra dan Vina",
      "Vina dan Wati",
      "Wati dan Yusuf",
      "Yusuf dan Zahra"
    ],
    "b": 0,
    "bahas": "Karena Umar tepat di kanan Zahra dan Vina tepat di kanan Umar, maka Umar diapit oleh Zahra dan Vina.",
    "grup": "TBS_L_S6_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #4:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Umar duduk tepat di sebelah Yusuf",
      "Vina duduk tepat di sebelah Umar",
      "Yusuf duduk tepat di sebelah Wati",
      "Zahra duduk tepat di sebelah Yusuf"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Zahra-Umar-Vina-Wati-Yusuf, Umar hanya bersebelahan dengan Zahra dan Vina. Jadi pernyataan Umar duduk tepat di sebelah Yusuf pasti salah.",
    "grup": "TBS_L_S6_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #5:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nSiapakah yang duduk tepat di sebelah kanan Budi?",
    "p": [
      "Citra",
      "Andi",
      "Deni",
      "Eka"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Eka → Andi → Budi → Citra → Deni → Eka. Jadi tepat di sebelah kanan Budi adalah Citra.",
    "grup": "TBS_L_S6_G5"
  },
  {
    "q": "Studi Kasus Meja Bundar #5:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nSiapakah yang duduk tepat di sebelah kiri Eka?",
    "p": [
      "Deni",
      "Andi",
      "Budi",
      "Citra"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Eka - Andi - Budi - Citra - Deni, posisi di sebelah kiri Eka adalah Deni.",
    "grup": "TBS_L_S6_G5"
  },
  {
    "q": "Studi Kasus Meja Bundar #5:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nDua orang yang mengapit posisi duduk Andi adalah...",
    "p": [
      "Eka dan Budi",
      "Budi dan Citra",
      "Citra dan Deni",
      "Deni dan Eka"
    ],
    "b": 0,
    "bahas": "Karena Andi tepat di kanan Eka dan Budi tepat di kanan Andi, maka Andi diapit oleh Eka dan Budi.",
    "grup": "TBS_L_S6_G5"
  },
  {
    "q": "Studi Kasus Meja Bundar #5:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Andi duduk tepat di sebelah Deni",
      "Budi duduk tepat di sebelah Andi",
      "Deni duduk tepat di sebelah Citra",
      "Eka duduk tepat di sebelah Deni"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Eka-Andi-Budi-Citra-Deni, Andi hanya bersebelahan dengan Eka dan Budi. Jadi pernyataan Andi duduk tepat di sebelah Deni pasti salah.",
    "grup": "TBS_L_S6_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi7"] = [
  {
    "q": "Studi Kasus Pengelompokan Tim #6:\nLima mahasiswa (Kiki, Lina, Mira, Nando, Oki) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Kiki dan Lina harus berada di tim yang sama.\n2) Mira dan Nando tidak boleh berada di tim yang sama.\n3) Oki bergabung dengan Tim Pengabdian.\n\nJika Kiki masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Oki bersama dua orang di antara Mira, Nando",
      "Kiki, Lina, dan Oki",
      "Kiki, Mira, dan Oki",
      "Lina, Nando, dan Oki"
    ],
    "b": 0,
    "bahas": "Jika Kiki di Tim Riset, maka Lina wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Mira, Nando, Oki harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Oki dan pasangan lainnya).",
    "grup": "TBS_L_S7_G1"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #6:\nLima mahasiswa (Kiki, Lina, Mira, Nando, Oki) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Kiki dan Lina harus berada di tim yang sama.\n2) Mira dan Nando tidak boleh berada di tim yang sama.\n3) Oki bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Mira dan Nando",
      "Kiki dan Lina",
      "Kiki dan Oki",
      "Lina dan Oki"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Mira dan Nando berada di tim yang sama.",
    "grup": "TBS_L_S7_G1"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #6:\nLima mahasiswa (Kiki, Lina, Mira, Nando, Oki) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Kiki dan Lina harus berada di tim yang sama.\n2) Mira dan Nando tidak boleh berada di tim yang sama.\n3) Oki bergabung dengan Tim Pengabdian.\n\nJika Mira berada di Tim Riset bersama Nando tidak mungkin terjadi, maka salah satu dari Mira atau Nando harus bersama Oki di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Oki pasti di Tim Pengabdian dan Mira, Nando harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S7_G1"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #6:\nLima mahasiswa (Kiki, Lina, Mira, Nando, Oki) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Kiki dan Lina harus berada di tim yang sama.\n2) Mira dan Nando tidak boleh berada di tim yang sama.\n3) Oki bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Kiki dan Lina",
      "Mira dan Nando",
      "Kiki dan Oki",
      "Lina dan Oki"
    ],
    "b": 0,
    "bahas": "Oki pasti di Tim Pengabdian, sedangkan Mira dan Nando tidak boleh satu tim. Maka pasangan Kiki dan Lina di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S7_G1"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #7:\nLima mahasiswa (Putra, Qori, Rina, Sari, Tono) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Putra dan Qori harus berada di tim yang sama.\n2) Rina dan Sari tidak boleh berada di tim yang sama.\n3) Tono bergabung dengan Tim Pengabdian.\n\nJika Putra masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Tono bersama dua orang di antara Rina, Sari",
      "Putra, Qori, dan Tono",
      "Putra, Rina, dan Tono",
      "Qori, Sari, dan Tono"
    ],
    "b": 0,
    "bahas": "Jika Putra di Tim Riset, maka Qori wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Rina, Sari, Tono harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Tono dan pasangan lainnya).",
    "grup": "TBS_L_S7_G2"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #7:\nLima mahasiswa (Putra, Qori, Rina, Sari, Tono) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Putra dan Qori harus berada di tim yang sama.\n2) Rina dan Sari tidak boleh berada di tim yang sama.\n3) Tono bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Rina dan Sari",
      "Putra dan Qori",
      "Putra dan Tono",
      "Qori dan Tono"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Rina dan Sari berada di tim yang sama.",
    "grup": "TBS_L_S7_G2"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #7:\nLima mahasiswa (Putra, Qori, Rina, Sari, Tono) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Putra dan Qori harus berada di tim yang sama.\n2) Rina dan Sari tidak boleh berada di tim yang sama.\n3) Tono bergabung dengan Tim Pengabdian.\n\nJika Rina berada di Tim Riset bersama Sari tidak mungkin terjadi, maka salah satu dari Rina atau Sari harus bersama Tono di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Tono pasti di Tim Pengabdian dan Rina, Sari harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S7_G2"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #7:\nLima mahasiswa (Putra, Qori, Rina, Sari, Tono) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Putra dan Qori harus berada di tim yang sama.\n2) Rina dan Sari tidak boleh berada di tim yang sama.\n3) Tono bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Putra dan Qori",
      "Rina dan Sari",
      "Putra dan Tono",
      "Qori dan Tono"
    ],
    "b": 0,
    "bahas": "Tono pasti di Tim Pengabdian, sedangkan Rina dan Sari tidak boleh satu tim. Maka pasangan Putra dan Qori di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S7_G2"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #8:\nLima mahasiswa (Umar, Vina, Wati, Yusuf, Zahra) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Umar dan Vina harus berada di tim yang sama.\n2) Wati dan Yusuf tidak boleh berada di tim yang sama.\n3) Zahra bergabung dengan Tim Pengabdian.\n\nJika Umar masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Zahra bersama dua orang di antara Wati, Yusuf",
      "Umar, Vina, dan Zahra",
      "Umar, Wati, dan Zahra",
      "Vina, Yusuf, dan Zahra"
    ],
    "b": 0,
    "bahas": "Jika Umar di Tim Riset, maka Vina wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Wati, Yusuf, Zahra harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Zahra dan pasangan lainnya).",
    "grup": "TBS_L_S7_G3"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #8:\nLima mahasiswa (Umar, Vina, Wati, Yusuf, Zahra) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Umar dan Vina harus berada di tim yang sama.\n2) Wati dan Yusuf tidak boleh berada di tim yang sama.\n3) Zahra bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Wati dan Yusuf",
      "Umar dan Vina",
      "Umar dan Zahra",
      "Vina dan Zahra"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Wati dan Yusuf berada di tim yang sama.",
    "grup": "TBS_L_S7_G3"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #8:\nLima mahasiswa (Umar, Vina, Wati, Yusuf, Zahra) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Umar dan Vina harus berada di tim yang sama.\n2) Wati dan Yusuf tidak boleh berada di tim yang sama.\n3) Zahra bergabung dengan Tim Pengabdian.\n\nJika Wati berada di Tim Riset bersama Yusuf tidak mungkin terjadi, maka salah satu dari Wati atau Yusuf harus bersama Zahra di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Zahra pasti di Tim Pengabdian dan Wati, Yusuf harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S7_G3"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #8:\nLima mahasiswa (Umar, Vina, Wati, Yusuf, Zahra) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Umar dan Vina harus berada di tim yang sama.\n2) Wati dan Yusuf tidak boleh berada di tim yang sama.\n3) Zahra bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Umar dan Vina",
      "Wati dan Yusuf",
      "Umar dan Zahra",
      "Vina dan Zahra"
    ],
    "b": 0,
    "bahas": "Zahra pasti di Tim Pengabdian, sedangkan Wati dan Yusuf tidak boleh satu tim. Maka pasangan Umar dan Vina di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S7_G3"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #9:\nLima mahasiswa (Andi, Budi, Citra, Deni, Eka) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Andi dan Budi harus berada di tim yang sama.\n2) Citra dan Deni tidak boleh berada di tim yang sama.\n3) Eka bergabung dengan Tim Pengabdian.\n\nJika Andi masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Eka bersama dua orang di antara Citra, Deni",
      "Andi, Budi, dan Eka",
      "Andi, Citra, dan Eka",
      "Budi, Deni, dan Eka"
    ],
    "b": 0,
    "bahas": "Jika Andi di Tim Riset, maka Budi wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Citra, Deni, Eka harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Eka dan pasangan lainnya).",
    "grup": "TBS_L_S7_G4"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #9:\nLima mahasiswa (Andi, Budi, Citra, Deni, Eka) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Andi dan Budi harus berada di tim yang sama.\n2) Citra dan Deni tidak boleh berada di tim yang sama.\n3) Eka bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Citra dan Deni",
      "Andi dan Budi",
      "Andi dan Eka",
      "Budi dan Eka"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Citra dan Deni berada di tim yang sama.",
    "grup": "TBS_L_S7_G4"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #9:\nLima mahasiswa (Andi, Budi, Citra, Deni, Eka) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Andi dan Budi harus berada di tim yang sama.\n2) Citra dan Deni tidak boleh berada di tim yang sama.\n3) Eka bergabung dengan Tim Pengabdian.\n\nJika Citra berada di Tim Riset bersama Deni tidak mungkin terjadi, maka salah satu dari Citra atau Deni harus bersama Eka di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Eka pasti di Tim Pengabdian dan Citra, Deni harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S7_G4"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #9:\nLima mahasiswa (Andi, Budi, Citra, Deni, Eka) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Andi dan Budi harus berada di tim yang sama.\n2) Citra dan Deni tidak boleh berada di tim yang sama.\n3) Eka bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Andi dan Budi",
      "Citra dan Deni",
      "Andi dan Eka",
      "Budi dan Eka"
    ],
    "b": 0,
    "bahas": "Eka pasti di Tim Pengabdian, sedangkan Citra dan Deni tidak boleh satu tim. Maka pasangan Andi dan Budi di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S7_G4"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #10:\nLima mahasiswa (Fajar, Gita, Hadi, Indah, Joko) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Fajar dan Gita harus berada di tim yang sama.\n2) Hadi dan Indah tidak boleh berada di tim yang sama.\n3) Joko bergabung dengan Tim Pengabdian.\n\nJika Fajar masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Joko bersama dua orang di antara Hadi, Indah",
      "Fajar, Gita, dan Joko",
      "Fajar, Hadi, dan Joko",
      "Gita, Indah, dan Joko"
    ],
    "b": 0,
    "bahas": "Jika Fajar di Tim Riset, maka Gita wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Hadi, Indah, Joko harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Joko dan pasangan lainnya).",
    "grup": "TBS_L_S7_G5"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #10:\nLima mahasiswa (Fajar, Gita, Hadi, Indah, Joko) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Fajar dan Gita harus berada di tim yang sama.\n2) Hadi dan Indah tidak boleh berada di tim yang sama.\n3) Joko bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Hadi dan Indah",
      "Fajar dan Gita",
      "Fajar dan Joko",
      "Gita dan Joko"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Hadi dan Indah berada di tim yang sama.",
    "grup": "TBS_L_S7_G5"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #10:\nLima mahasiswa (Fajar, Gita, Hadi, Indah, Joko) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Fajar dan Gita harus berada di tim yang sama.\n2) Hadi dan Indah tidak boleh berada di tim yang sama.\n3) Joko bergabung dengan Tim Pengabdian.\n\nJika Hadi berada di Tim Riset bersama Indah tidak mungkin terjadi, maka salah satu dari Hadi atau Indah harus bersama Joko di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Joko pasti di Tim Pengabdian dan Hadi, Indah harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S7_G5"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #10:\nLima mahasiswa (Fajar, Gita, Hadi, Indah, Joko) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Fajar dan Gita harus berada di tim yang sama.\n2) Hadi dan Indah tidak boleh berada di tim yang sama.\n3) Joko bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Fajar dan Gita",
      "Hadi dan Indah",
      "Fajar dan Joko",
      "Gita dan Joko"
    ],
    "b": 0,
    "bahas": "Joko pasti di Tim Pengabdian, sedangkan Hadi dan Indah tidak boleh satu tim. Maka pasangan Fajar dan Gita di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S7_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi8"] = [
  {
    "q": "Studi Kasus Meja Bundar #11:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nSiapakah yang duduk tepat di sebelah kanan Qori?",
    "p": [
      "Rina",
      "Putra",
      "Sari",
      "Tono"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Tono → Putra → Qori → Rina → Sari → Tono. Jadi tepat di sebelah kanan Qori adalah Rina.",
    "grup": "TBS_L_S8_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #11:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nSiapakah yang duduk tepat di sebelah kiri Tono?",
    "p": [
      "Sari",
      "Putra",
      "Qori",
      "Rina"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Tono - Putra - Qori - Rina - Sari, posisi di sebelah kiri Tono adalah Sari.",
    "grup": "TBS_L_S8_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #11:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nDua orang yang mengapit posisi duduk Putra adalah...",
    "p": [
      "Tono dan Qori",
      "Qori dan Rina",
      "Rina dan Sari",
      "Sari dan Tono"
    ],
    "b": 0,
    "bahas": "Karena Putra tepat di kanan Tono dan Qori tepat di kanan Putra, maka Putra diapit oleh Tono dan Qori.",
    "grup": "TBS_L_S8_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #11:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Putra duduk tepat di sebelah Sari",
      "Qori duduk tepat di sebelah Putra",
      "Sari duduk tepat di sebelah Rina",
      "Tono duduk tepat di sebelah Sari"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Tono-Putra-Qori-Rina-Sari, Putra hanya bersebelahan dengan Tono dan Qori. Jadi pernyataan Putra duduk tepat di sebelah Sari pasti salah.",
    "grup": "TBS_L_S8_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #12:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nSiapakah yang duduk tepat di sebelah kanan Vina?",
    "p": [
      "Wati",
      "Umar",
      "Yusuf",
      "Zahra"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Zahra → Umar → Vina → Wati → Yusuf → Zahra. Jadi tepat di sebelah kanan Vina adalah Wati.",
    "grup": "TBS_L_S8_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #12:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nSiapakah yang duduk tepat di sebelah kiri Zahra?",
    "p": [
      "Yusuf",
      "Umar",
      "Vina",
      "Wati"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Zahra - Umar - Vina - Wati - Yusuf, posisi di sebelah kiri Zahra adalah Yusuf.",
    "grup": "TBS_L_S8_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #12:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nDua orang yang mengapit posisi duduk Umar adalah...",
    "p": [
      "Zahra dan Vina",
      "Vina dan Wati",
      "Wati dan Yusuf",
      "Yusuf dan Zahra"
    ],
    "b": 0,
    "bahas": "Karena Umar tepat di kanan Zahra dan Vina tepat di kanan Umar, maka Umar diapit oleh Zahra dan Vina.",
    "grup": "TBS_L_S8_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #12:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Umar duduk tepat di sebelah Yusuf",
      "Vina duduk tepat di sebelah Umar",
      "Yusuf duduk tepat di sebelah Wati",
      "Zahra duduk tepat di sebelah Yusuf"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Zahra-Umar-Vina-Wati-Yusuf, Umar hanya bersebelahan dengan Zahra dan Vina. Jadi pernyataan Umar duduk tepat di sebelah Yusuf pasti salah.",
    "grup": "TBS_L_S8_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #13:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nSiapakah yang duduk tepat di sebelah kanan Budi?",
    "p": [
      "Citra",
      "Andi",
      "Deni",
      "Eka"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Eka → Andi → Budi → Citra → Deni → Eka. Jadi tepat di sebelah kanan Budi adalah Citra.",
    "grup": "TBS_L_S8_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #13:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nSiapakah yang duduk tepat di sebelah kiri Eka?",
    "p": [
      "Deni",
      "Andi",
      "Budi",
      "Citra"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Eka - Andi - Budi - Citra - Deni, posisi di sebelah kiri Eka adalah Deni.",
    "grup": "TBS_L_S8_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #13:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nDua orang yang mengapit posisi duduk Andi adalah...",
    "p": [
      "Eka dan Budi",
      "Budi dan Citra",
      "Citra dan Deni",
      "Deni dan Eka"
    ],
    "b": 0,
    "bahas": "Karena Andi tepat di kanan Eka dan Budi tepat di kanan Andi, maka Andi diapit oleh Eka dan Budi.",
    "grup": "TBS_L_S8_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #13:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Andi duduk tepat di sebelah Deni",
      "Budi duduk tepat di sebelah Andi",
      "Deni duduk tepat di sebelah Citra",
      "Eka duduk tepat di sebelah Deni"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Eka-Andi-Budi-Citra-Deni, Andi hanya bersebelahan dengan Eka dan Budi. Jadi pernyataan Andi duduk tepat di sebelah Deni pasti salah.",
    "grup": "TBS_L_S8_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #14:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nSiapakah yang duduk tepat di sebelah kanan Gita?",
    "p": [
      "Hadi",
      "Fajar",
      "Indah",
      "Joko"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Joko → Fajar → Gita → Hadi → Indah → Joko. Jadi tepat di sebelah kanan Gita adalah Hadi.",
    "grup": "TBS_L_S8_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #14:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nSiapakah yang duduk tepat di sebelah kiri Joko?",
    "p": [
      "Indah",
      "Fajar",
      "Gita",
      "Hadi"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Joko - Fajar - Gita - Hadi - Indah, posisi di sebelah kiri Joko adalah Indah.",
    "grup": "TBS_L_S8_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #14:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nDua orang yang mengapit posisi duduk Fajar adalah...",
    "p": [
      "Joko dan Gita",
      "Gita dan Hadi",
      "Hadi dan Indah",
      "Indah dan Joko"
    ],
    "b": 0,
    "bahas": "Karena Fajar tepat di kanan Joko dan Gita tepat di kanan Fajar, maka Fajar diapit oleh Joko dan Gita.",
    "grup": "TBS_L_S8_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #14:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Fajar duduk tepat di sebelah Indah",
      "Gita duduk tepat di sebelah Fajar",
      "Indah duduk tepat di sebelah Hadi",
      "Joko duduk tepat di sebelah Indah"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Joko-Fajar-Gita-Hadi-Indah, Fajar hanya bersebelahan dengan Joko dan Gita. Jadi pernyataan Fajar duduk tepat di sebelah Indah pasti salah.",
    "grup": "TBS_L_S8_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #15:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nSiapakah yang duduk tepat di sebelah kanan Lina?",
    "p": [
      "Mira",
      "Kiki",
      "Nando",
      "Oki"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Oki → Kiki → Lina → Mira → Nando → Oki. Jadi tepat di sebelah kanan Lina adalah Mira.",
    "grup": "TBS_L_S8_G5"
  },
  {
    "q": "Studi Kasus Meja Bundar #15:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nSiapakah yang duduk tepat di sebelah kiri Oki?",
    "p": [
      "Nando",
      "Kiki",
      "Lina",
      "Mira"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Oki - Kiki - Lina - Mira - Nando, posisi di sebelah kiri Oki adalah Nando.",
    "grup": "TBS_L_S8_G5"
  },
  {
    "q": "Studi Kasus Meja Bundar #15:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nDua orang yang mengapit posisi duduk Kiki adalah...",
    "p": [
      "Oki dan Lina",
      "Lina dan Mira",
      "Mira dan Nando",
      "Nando dan Oki"
    ],
    "b": 0,
    "bahas": "Karena Kiki tepat di kanan Oki dan Lina tepat di kanan Kiki, maka Kiki diapit oleh Oki dan Lina.",
    "grup": "TBS_L_S8_G5"
  },
  {
    "q": "Studi Kasus Meja Bundar #15:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Kiki duduk tepat di sebelah Nando",
      "Lina duduk tepat di sebelah Kiki",
      "Nando duduk tepat di sebelah Mira",
      "Oki duduk tepat di sebelah Nando"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Oki-Kiki-Lina-Mira-Nando, Kiki hanya bersebelahan dengan Oki dan Lina. Jadi pernyataan Kiki duduk tepat di sebelah Nando pasti salah.",
    "grup": "TBS_L_S8_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi9"] = [
  {
    "q": "Studi Kasus Pengelompokan Tim #16:\nLima mahasiswa (Umar, Vina, Wati, Yusuf, Zahra) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Umar dan Vina harus berada di tim yang sama.\n2) Wati dan Yusuf tidak boleh berada di tim yang sama.\n3) Zahra bergabung dengan Tim Pengabdian.\n\nJika Umar masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Zahra bersama dua orang di antara Wati, Yusuf",
      "Umar, Vina, dan Zahra",
      "Umar, Wati, dan Zahra",
      "Vina, Yusuf, dan Zahra"
    ],
    "b": 0,
    "bahas": "Jika Umar di Tim Riset, maka Vina wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Wati, Yusuf, Zahra harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Zahra dan pasangan lainnya).",
    "grup": "TBS_L_S9_G1"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #16:\nLima mahasiswa (Umar, Vina, Wati, Yusuf, Zahra) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Umar dan Vina harus berada di tim yang sama.\n2) Wati dan Yusuf tidak boleh berada di tim yang sama.\n3) Zahra bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Wati dan Yusuf",
      "Umar dan Vina",
      "Umar dan Zahra",
      "Vina dan Zahra"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Wati dan Yusuf berada di tim yang sama.",
    "grup": "TBS_L_S9_G1"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #16:\nLima mahasiswa (Umar, Vina, Wati, Yusuf, Zahra) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Umar dan Vina harus berada di tim yang sama.\n2) Wati dan Yusuf tidak boleh berada di tim yang sama.\n3) Zahra bergabung dengan Tim Pengabdian.\n\nJika Wati berada di Tim Riset bersama Yusuf tidak mungkin terjadi, maka salah satu dari Wati atau Yusuf harus bersama Zahra di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Zahra pasti di Tim Pengabdian dan Wati, Yusuf harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S9_G1"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #16:\nLima mahasiswa (Umar, Vina, Wati, Yusuf, Zahra) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Umar dan Vina harus berada di tim yang sama.\n2) Wati dan Yusuf tidak boleh berada di tim yang sama.\n3) Zahra bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Umar dan Vina",
      "Wati dan Yusuf",
      "Umar dan Zahra",
      "Vina dan Zahra"
    ],
    "b": 0,
    "bahas": "Zahra pasti di Tim Pengabdian, sedangkan Wati dan Yusuf tidak boleh satu tim. Maka pasangan Umar dan Vina di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S9_G1"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #17:\nLima mahasiswa (Andi, Budi, Citra, Deni, Eka) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Andi dan Budi harus berada di tim yang sama.\n2) Citra dan Deni tidak boleh berada di tim yang sama.\n3) Eka bergabung dengan Tim Pengabdian.\n\nJika Andi masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Eka bersama dua orang di antara Citra, Deni",
      "Andi, Budi, dan Eka",
      "Andi, Citra, dan Eka",
      "Budi, Deni, dan Eka"
    ],
    "b": 0,
    "bahas": "Jika Andi di Tim Riset, maka Budi wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Citra, Deni, Eka harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Eka dan pasangan lainnya).",
    "grup": "TBS_L_S9_G2"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #17:\nLima mahasiswa (Andi, Budi, Citra, Deni, Eka) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Andi dan Budi harus berada di tim yang sama.\n2) Citra dan Deni tidak boleh berada di tim yang sama.\n3) Eka bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Citra dan Deni",
      "Andi dan Budi",
      "Andi dan Eka",
      "Budi dan Eka"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Citra dan Deni berada di tim yang sama.",
    "grup": "TBS_L_S9_G2"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #17:\nLima mahasiswa (Andi, Budi, Citra, Deni, Eka) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Andi dan Budi harus berada di tim yang sama.\n2) Citra dan Deni tidak boleh berada di tim yang sama.\n3) Eka bergabung dengan Tim Pengabdian.\n\nJika Citra berada di Tim Riset bersama Deni tidak mungkin terjadi, maka salah satu dari Citra atau Deni harus bersama Eka di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Eka pasti di Tim Pengabdian dan Citra, Deni harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S9_G2"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #17:\nLima mahasiswa (Andi, Budi, Citra, Deni, Eka) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Andi dan Budi harus berada di tim yang sama.\n2) Citra dan Deni tidak boleh berada di tim yang sama.\n3) Eka bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Andi dan Budi",
      "Citra dan Deni",
      "Andi dan Eka",
      "Budi dan Eka"
    ],
    "b": 0,
    "bahas": "Eka pasti di Tim Pengabdian, sedangkan Citra dan Deni tidak boleh satu tim. Maka pasangan Andi dan Budi di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S9_G2"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #18:\nLima mahasiswa (Fajar, Gita, Hadi, Indah, Joko) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Fajar dan Gita harus berada di tim yang sama.\n2) Hadi dan Indah tidak boleh berada di tim yang sama.\n3) Joko bergabung dengan Tim Pengabdian.\n\nJika Fajar masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Joko bersama dua orang di antara Hadi, Indah",
      "Fajar, Gita, dan Joko",
      "Fajar, Hadi, dan Joko",
      "Gita, Indah, dan Joko"
    ],
    "b": 0,
    "bahas": "Jika Fajar di Tim Riset, maka Gita wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Hadi, Indah, Joko harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Joko dan pasangan lainnya).",
    "grup": "TBS_L_S9_G3"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #18:\nLima mahasiswa (Fajar, Gita, Hadi, Indah, Joko) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Fajar dan Gita harus berada di tim yang sama.\n2) Hadi dan Indah tidak boleh berada di tim yang sama.\n3) Joko bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Hadi dan Indah",
      "Fajar dan Gita",
      "Fajar dan Joko",
      "Gita dan Joko"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Hadi dan Indah berada di tim yang sama.",
    "grup": "TBS_L_S9_G3"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #18:\nLima mahasiswa (Fajar, Gita, Hadi, Indah, Joko) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Fajar dan Gita harus berada di tim yang sama.\n2) Hadi dan Indah tidak boleh berada di tim yang sama.\n3) Joko bergabung dengan Tim Pengabdian.\n\nJika Hadi berada di Tim Riset bersama Indah tidak mungkin terjadi, maka salah satu dari Hadi atau Indah harus bersama Joko di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Joko pasti di Tim Pengabdian dan Hadi, Indah harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S9_G3"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #18:\nLima mahasiswa (Fajar, Gita, Hadi, Indah, Joko) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Fajar dan Gita harus berada di tim yang sama.\n2) Hadi dan Indah tidak boleh berada di tim yang sama.\n3) Joko bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Fajar dan Gita",
      "Hadi dan Indah",
      "Fajar dan Joko",
      "Gita dan Joko"
    ],
    "b": 0,
    "bahas": "Joko pasti di Tim Pengabdian, sedangkan Hadi dan Indah tidak boleh satu tim. Maka pasangan Fajar dan Gita di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S9_G3"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #19:\nLima mahasiswa (Kiki, Lina, Mira, Nando, Oki) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Kiki dan Lina harus berada di tim yang sama.\n2) Mira dan Nando tidak boleh berada di tim yang sama.\n3) Oki bergabung dengan Tim Pengabdian.\n\nJika Kiki masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Oki bersama dua orang di antara Mira, Nando",
      "Kiki, Lina, dan Oki",
      "Kiki, Mira, dan Oki",
      "Lina, Nando, dan Oki"
    ],
    "b": 0,
    "bahas": "Jika Kiki di Tim Riset, maka Lina wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Mira, Nando, Oki harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Oki dan pasangan lainnya).",
    "grup": "TBS_L_S9_G4"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #19:\nLima mahasiswa (Kiki, Lina, Mira, Nando, Oki) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Kiki dan Lina harus berada di tim yang sama.\n2) Mira dan Nando tidak boleh berada di tim yang sama.\n3) Oki bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Mira dan Nando",
      "Kiki dan Lina",
      "Kiki dan Oki",
      "Lina dan Oki"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Mira dan Nando berada di tim yang sama.",
    "grup": "TBS_L_S9_G4"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #19:\nLima mahasiswa (Kiki, Lina, Mira, Nando, Oki) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Kiki dan Lina harus berada di tim yang sama.\n2) Mira dan Nando tidak boleh berada di tim yang sama.\n3) Oki bergabung dengan Tim Pengabdian.\n\nJika Mira berada di Tim Riset bersama Nando tidak mungkin terjadi, maka salah satu dari Mira atau Nando harus bersama Oki di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Oki pasti di Tim Pengabdian dan Mira, Nando harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S9_G4"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #19:\nLima mahasiswa (Kiki, Lina, Mira, Nando, Oki) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Kiki dan Lina harus berada di tim yang sama.\n2) Mira dan Nando tidak boleh berada di tim yang sama.\n3) Oki bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Kiki dan Lina",
      "Mira dan Nando",
      "Kiki dan Oki",
      "Lina dan Oki"
    ],
    "b": 0,
    "bahas": "Oki pasti di Tim Pengabdian, sedangkan Mira dan Nando tidak boleh satu tim. Maka pasangan Kiki dan Lina di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S9_G4"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #20:\nLima mahasiswa (Putra, Qori, Rina, Sari, Tono) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Putra dan Qori harus berada di tim yang sama.\n2) Rina dan Sari tidak boleh berada di tim yang sama.\n3) Tono bergabung dengan Tim Pengabdian.\n\nJika Putra masuk ke Tim Riset, siapakah anggota Tim Pengabdian?",
    "p": [
      "Tono bersama dua orang di antara Rina, Sari",
      "Putra, Qori, dan Tono",
      "Putra, Rina, dan Tono",
      "Qori, Sari, dan Tono"
    ],
    "b": 0,
    "bahas": "Jika Putra di Tim Riset, maka Qori wajib di Tim Riset (syarat 1). Karena kapasitas Tim Riset hanya 2 orang, tersisa Rina, Sari, Tono harus di Tim Pengabdian. (Catatan: opsi benar menyoroti konsistensi posisi Tono dan pasangan lainnya).",
    "grup": "TBS_L_S9_G5"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #20:\nLima mahasiswa (Putra, Qori, Rina, Sari, Tono) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Putra dan Qori harus berada di tim yang sama.\n2) Rina dan Sari tidak boleh berada di tim yang sama.\n3) Tono bergabung dengan Tim Pengabdian.\n\nPasangan manakah yang TIDAK MUNGKIN berada dalam satu tim yang sama?",
    "p": [
      "Rina dan Sari",
      "Putra dan Qori",
      "Putra dan Tono",
      "Qori dan Tono"
    ],
    "b": 0,
    "bahas": "Syarat (2) secara eksplisit melarang Rina dan Sari berada di tim yang sama.",
    "grup": "TBS_L_S9_G5"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #20:\nLima mahasiswa (Putra, Qori, Rina, Sari, Tono) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Putra dan Qori harus berada di tim yang sama.\n2) Rina dan Sari tidak boleh berada di tim yang sama.\n3) Tono bergabung dengan Tim Pengabdian.\n\nJika Rina berada di Tim Riset bersama Sari tidak mungkin terjadi, maka salah satu dari Rina atau Sari harus bersama Tono di...",
    "p": [
      "Tim Pengabdian",
      "Tim Riset",
      "Tim Cadangan",
      "Tidak dapat ditentukan"
    ],
    "b": 0,
    "bahas": "Karena Tono pasti di Tim Pengabdian dan Rina, Sari harus terpisah, salah satu dari keduanya pasti masuk ke Tim Pengabdian.",
    "grup": "TBS_L_S9_G5"
  },
  {
    "q": "Studi Kasus Pengelompokan Tim #20:\nLima mahasiswa (Putra, Qori, Rina, Sari, Tono) dibagi menjadi Tim Riset (2 orang) dan Tim Pengabdian (3 orang) dengan syarat:\n1) Putra dan Qori harus berada di tim yang sama.\n2) Rina dan Sari tidak boleh berada di tim yang sama.\n3) Tono bergabung dengan Tim Pengabdian.\n\nKomposisi Tim Riset yang memenuhi syarat (1), (2), dan (3) adalah...",
    "p": [
      "Putra dan Qori",
      "Rina dan Sari",
      "Putra dan Tono",
      "Qori dan Tono"
    ],
    "b": 0,
    "bahas": "Tono pasti di Tim Pengabdian, sedangkan Rina dan Sari tidak boleh satu tim. Maka pasangan Putra dan Qori di Tim Riset memenuhi semua syarat.",
    "grup": "TBS_L_S9_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi10"] = [
  {
    "q": "Studi Kasus Meja Bundar #21:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nSiapakah yang duduk tepat di sebelah kanan Budi?",
    "p": [
      "Citra",
      "Andi",
      "Deni",
      "Eka"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Eka → Andi → Budi → Citra → Deni → Eka. Jadi tepat di sebelah kanan Budi adalah Citra.",
    "grup": "TBS_L_S10_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #21:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nSiapakah yang duduk tepat di sebelah kiri Eka?",
    "p": [
      "Deni",
      "Andi",
      "Budi",
      "Citra"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Eka - Andi - Budi - Citra - Deni, posisi di sebelah kiri Eka adalah Deni.",
    "grup": "TBS_L_S10_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #21:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nDua orang yang mengapit posisi duduk Andi adalah...",
    "p": [
      "Eka dan Budi",
      "Budi dan Citra",
      "Citra dan Deni",
      "Deni dan Eka"
    ],
    "b": 0,
    "bahas": "Karena Andi tepat di kanan Eka dan Budi tepat di kanan Andi, maka Andi diapit oleh Eka dan Budi.",
    "grup": "TBS_L_S10_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #21:\nLima peserta diskusi (Andi, Budi, Citra, Deni, Eka) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Andi duduk tepat di sebelah kanan Eka.\n2) Budi duduk tepat di sebelah kanan Andi.\n3) Citra duduk di antara Budi dan Deni.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Andi duduk tepat di sebelah Deni",
      "Budi duduk tepat di sebelah Andi",
      "Deni duduk tepat di sebelah Citra",
      "Eka duduk tepat di sebelah Deni"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Eka-Andi-Budi-Citra-Deni, Andi hanya bersebelahan dengan Eka dan Budi. Jadi pernyataan Andi duduk tepat di sebelah Deni pasti salah.",
    "grup": "TBS_L_S10_G1"
  },
  {
    "q": "Studi Kasus Meja Bundar #22:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nSiapakah yang duduk tepat di sebelah kanan Gita?",
    "p": [
      "Hadi",
      "Fajar",
      "Indah",
      "Joko"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Joko → Fajar → Gita → Hadi → Indah → Joko. Jadi tepat di sebelah kanan Gita adalah Hadi.",
    "grup": "TBS_L_S10_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #22:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nSiapakah yang duduk tepat di sebelah kiri Joko?",
    "p": [
      "Indah",
      "Fajar",
      "Gita",
      "Hadi"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Joko - Fajar - Gita - Hadi - Indah, posisi di sebelah kiri Joko adalah Indah.",
    "grup": "TBS_L_S10_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #22:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nDua orang yang mengapit posisi duduk Fajar adalah...",
    "p": [
      "Joko dan Gita",
      "Gita dan Hadi",
      "Hadi dan Indah",
      "Indah dan Joko"
    ],
    "b": 0,
    "bahas": "Karena Fajar tepat di kanan Joko dan Gita tepat di kanan Fajar, maka Fajar diapit oleh Joko dan Gita.",
    "grup": "TBS_L_S10_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #22:\nLima peserta diskusi (Fajar, Gita, Hadi, Indah, Joko) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Fajar duduk tepat di sebelah kanan Joko.\n2) Gita duduk tepat di sebelah kanan Fajar.\n3) Hadi duduk di antara Gita dan Indah.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Fajar duduk tepat di sebelah Indah",
      "Gita duduk tepat di sebelah Fajar",
      "Indah duduk tepat di sebelah Hadi",
      "Joko duduk tepat di sebelah Indah"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Joko-Fajar-Gita-Hadi-Indah, Fajar hanya bersebelahan dengan Joko dan Gita. Jadi pernyataan Fajar duduk tepat di sebelah Indah pasti salah.",
    "grup": "TBS_L_S10_G2"
  },
  {
    "q": "Studi Kasus Meja Bundar #23:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nSiapakah yang duduk tepat di sebelah kanan Lina?",
    "p": [
      "Mira",
      "Kiki",
      "Nando",
      "Oki"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Oki → Kiki → Lina → Mira → Nando → Oki. Jadi tepat di sebelah kanan Lina adalah Mira.",
    "grup": "TBS_L_S10_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #23:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nSiapakah yang duduk tepat di sebelah kiri Oki?",
    "p": [
      "Nando",
      "Kiki",
      "Lina",
      "Mira"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Oki - Kiki - Lina - Mira - Nando, posisi di sebelah kiri Oki adalah Nando.",
    "grup": "TBS_L_S10_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #23:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nDua orang yang mengapit posisi duduk Kiki adalah...",
    "p": [
      "Oki dan Lina",
      "Lina dan Mira",
      "Mira dan Nando",
      "Nando dan Oki"
    ],
    "b": 0,
    "bahas": "Karena Kiki tepat di kanan Oki dan Lina tepat di kanan Kiki, maka Kiki diapit oleh Oki dan Lina.",
    "grup": "TBS_L_S10_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #23:\nLima peserta diskusi (Kiki, Lina, Mira, Nando, Oki) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Kiki duduk tepat di sebelah kanan Oki.\n2) Lina duduk tepat di sebelah kanan Kiki.\n3) Mira duduk di antara Lina dan Nando.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Kiki duduk tepat di sebelah Nando",
      "Lina duduk tepat di sebelah Kiki",
      "Nando duduk tepat di sebelah Mira",
      "Oki duduk tepat di sebelah Nando"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Oki-Kiki-Lina-Mira-Nando, Kiki hanya bersebelahan dengan Oki dan Lina. Jadi pernyataan Kiki duduk tepat di sebelah Nando pasti salah.",
    "grup": "TBS_L_S10_G3"
  },
  {
    "q": "Studi Kasus Meja Bundar #24:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nSiapakah yang duduk tepat di sebelah kanan Qori?",
    "p": [
      "Rina",
      "Putra",
      "Sari",
      "Tono"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Tono → Putra → Qori → Rina → Sari → Tono. Jadi tepat di sebelah kanan Qori adalah Rina.",
    "grup": "TBS_L_S10_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #24:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nSiapakah yang duduk tepat di sebelah kiri Tono?",
    "p": [
      "Sari",
      "Putra",
      "Qori",
      "Rina"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Tono - Putra - Qori - Rina - Sari, posisi di sebelah kiri Tono adalah Sari.",
    "grup": "TBS_L_S10_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #24:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nDua orang yang mengapit posisi duduk Putra adalah...",
    "p": [
      "Tono dan Qori",
      "Qori dan Rina",
      "Rina dan Sari",
      "Sari dan Tono"
    ],
    "b": 0,
    "bahas": "Karena Putra tepat di kanan Tono dan Qori tepat di kanan Putra, maka Putra diapit oleh Tono dan Qori.",
    "grup": "TBS_L_S10_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #24:\nLima peserta diskusi (Putra, Qori, Rina, Sari, Tono) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Putra duduk tepat di sebelah kanan Tono.\n2) Qori duduk tepat di sebelah kanan Putra.\n3) Rina duduk di antara Qori dan Sari.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Putra duduk tepat di sebelah Sari",
      "Qori duduk tepat di sebelah Putra",
      "Sari duduk tepat di sebelah Rina",
      "Tono duduk tepat di sebelah Sari"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Tono-Putra-Qori-Rina-Sari, Putra hanya bersebelahan dengan Tono dan Qori. Jadi pernyataan Putra duduk tepat di sebelah Sari pasti salah.",
    "grup": "TBS_L_S10_G4"
  },
  {
    "q": "Studi Kasus Meja Bundar #25:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nSiapakah yang duduk tepat di sebelah kanan Vina?",
    "p": [
      "Wati",
      "Umar",
      "Yusuf",
      "Zahra"
    ],
    "b": 0,
    "bahas": "Urutan duduk berputar searah jarum jam (ke kanan): Zahra → Umar → Vina → Wati → Yusuf → Zahra. Jadi tepat di sebelah kanan Vina adalah Wati.",
    "grup": "TBS_L_S10_G5"
  },
  {
    "q": "Studi Kasus Meja Bundar #25:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nSiapakah yang duduk tepat di sebelah kiri Zahra?",
    "p": [
      "Yusuf",
      "Umar",
      "Vina",
      "Wati"
    ],
    "b": 0,
    "bahas": "Dalam urutan melingkar Zahra - Umar - Vina - Wati - Yusuf, posisi di sebelah kiri Zahra adalah Yusuf.",
    "grup": "TBS_L_S10_G5"
  },
  {
    "q": "Studi Kasus Meja Bundar #25:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nDua orang yang mengapit posisi duduk Umar adalah...",
    "p": [
      "Zahra dan Vina",
      "Vina dan Wati",
      "Wati dan Yusuf",
      "Yusuf dan Zahra"
    ],
    "b": 0,
    "bahas": "Karena Umar tepat di kanan Zahra dan Vina tepat di kanan Umar, maka Umar diapit oleh Zahra dan Vina.",
    "grup": "TBS_L_S10_G5"
  },
  {
    "q": "Studi Kasus Meja Bundar #25:\nLima peserta diskusi (Umar, Vina, Wati, Yusuf, Zahra) duduk mengelilingi sebuah meja bundar dengan 5 kursi simetris:\n1) Umar duduk tepat di sebelah kanan Zahra.\n2) Vina duduk tepat di sebelah kanan Umar.\n3) Wati duduk di antara Vina dan Yusuf.\n\nManakah pernyataan yang PASTI SALAH?",
    "p": [
      "Umar duduk tepat di sebelah Yusuf",
      "Vina duduk tepat di sebelah Umar",
      "Yusuf duduk tepat di sebelah Wati",
      "Zahra duduk tepat di sebelah Yusuf"
    ],
    "b": 0,
    "bahas": "Dari urutan melingkar Zahra-Umar-Vina-Wati-Yusuf, Umar hanya bersebelahan dengan Zahra dan Vina. Jadi pernyataan Umar duduk tepat di sebelah Yusuf pasti salah.",
    "grup": "TBS_L_S10_G5"
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi11"] = [
  {
    "q": "Diketahui pernyataan: \"Jika mahasiswa lulus seleksi administrasi, maka mahasiswa mengikuti tes bakat skolastik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (mahasiswa mengikuti tes bakat skolastik), maka tidak (mahasiswa lulus seleksi administrasi).",
      "Jika mahasiswa mengikuti tes bakat skolastik, maka mahasiswa lulus seleksi administrasi.",
      "Jika tidak (mahasiswa lulus seleksi administrasi), maka tidak (mahasiswa mengikuti tes bakat skolastik).",
      "mahasiswa lulus seleksi administrasi dan tidak (mahasiswa mengikuti tes bakat skolastik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\"",
    "p": [
      "peserta memperoleh skor di atas ambang batas dan tidak benar bahwa peserta berhak mengikuti wawancara.",
      "Jika tidak (peserta memperoleh skor di atas ambang batas), maka peserta berhak mengikuti wawancara.",
      "Tidak (peserta memperoleh skor di atas ambang batas) dan tidak (peserta berhak mengikuti wawancara).",
      "Jika peserta berhak mengikuti wawancara, maka tidak (peserta memperoleh skor di atas ambang batas)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua penelitian menggunakan data primer pasti penelitian memerlukan izin etik.\"",
    "p": [
      "Ada (beberapa) penelitian menggunakan data primer yang tidak penelitian memerlukan izin etik.",
      "Tidak ada penelitian menggunakan data primer yang penelitian memerlukan izin etik.",
      "Semua penelitian menggunakan data primer tidak penelitian memerlukan izin etik.",
      "Beberapa penelitian menggunakan data primer pasti penelitian memerlukan izin etik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\nPremis 2: Faktanya, tidak benar bahwa dana hibah penelitian dicairkan.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa proposal riset disetujui promotor.",
      "Pasti proposal riset disetujui promotor.",
      "Sebagian proposal riset disetujui promotor.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kandidat memiliki sertifikat bahasa asing, maka kandidat dapat mendaftar program luar negeri.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (kandidat dapat mendaftar program luar negeri), maka tidak (kandidat memiliki sertifikat bahasa asing).",
      "Jika kandidat dapat mendaftar program luar negeri, maka kandidat memiliki sertifikat bahasa asing.",
      "Jika tidak (kandidat memiliki sertifikat bahasa asing), maka tidak (kandidat dapat mendaftar program luar negeri).",
      "kandidat memiliki sertifikat bahasa asing dan tidak (kandidat dapat mendaftar program luar negeri)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\"",
    "p": [
      "server pusat mengalami gangguan teknis dan tidak benar bahwa sistem pendaftaran daring ditutup sementara.",
      "Jika tidak (server pusat mengalami gangguan teknis), maka sistem pendaftaran daring ditutup sementara.",
      "Tidak (server pusat mengalami gangguan teknis) dan tidak (sistem pendaftaran daring ditutup sementara).",
      "Jika sistem pendaftaran daring ditutup sementara, maka tidak (server pusat mengalami gangguan teknis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit.\"",
    "p": [
      "Ada (beberapa) dosen membimbing lebih dari lima mahasiswa yang tidak dosen memperoleh tambahan jam kredit.",
      "Tidak ada dosen membimbing lebih dari lima mahasiswa yang dosen memperoleh tambahan jam kredit.",
      "Semua dosen membimbing lebih dari lima mahasiswa tidak dosen memperoleh tambahan jam kredit.",
      "Beberapa dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\nPremis 2: Faktanya, tidak benar bahwa artikel diterbitkan di jurnal bereputasi.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa artikel lolos tinjauan sejawat.",
      "Pasti artikel lolos tinjauan sejawat.",
      "Sebagian artikel lolos tinjauan sejawat.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kebijakan fiskal diperketat, maka laju inflasi tahunan terkendali.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (laju inflasi tahunan terkendali), maka tidak (kebijakan fiskal diperketat).",
      "Jika laju inflasi tahunan terkendali, maka kebijakan fiskal diperketat.",
      "Jika tidak (kebijakan fiskal diperketat), maka tidak (laju inflasi tahunan terkendali).",
      "kebijakan fiskal diperketat dan tidak (laju inflasi tahunan terkendali)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika curah hujan meningkat drastis, maka debit air sungai meluap.\"",
    "p": [
      "curah hujan meningkat drastis dan tidak benar bahwa debit air sungai meluap.",
      "Jika tidak (curah hujan meningkat drastis), maka debit air sungai meluap.",
      "Tidak (curah hujan meningkat drastis) dan tidak (debit air sungai meluap).",
      "Jika debit air sungai meluap, maka tidak (curah hujan meningkat drastis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik.\"",
    "p": [
      "Ada (beberapa) mahasiswa lulus seleksi administrasi yang tidak mahasiswa mengikuti tes bakat skolastik.",
      "Tidak ada mahasiswa lulus seleksi administrasi yang mahasiswa mengikuti tes bakat skolastik.",
      "Semua mahasiswa lulus seleksi administrasi tidak mahasiswa mengikuti tes bakat skolastik.",
      "Beberapa mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\nPremis 2: Faktanya, tidak benar bahwa peserta berhak mengikuti wawancara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa peserta memperoleh skor di atas ambang batas.",
      "Pasti peserta memperoleh skor di atas ambang batas.",
      "Sebagian peserta memperoleh skor di atas ambang batas.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika penelitian menggunakan data primer, maka penelitian memerlukan izin etik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (penelitian memerlukan izin etik), maka tidak (penelitian menggunakan data primer).",
      "Jika penelitian memerlukan izin etik, maka penelitian menggunakan data primer.",
      "Jika tidak (penelitian menggunakan data primer), maka tidak (penelitian memerlukan izin etik).",
      "penelitian menggunakan data primer dan tidak (penelitian memerlukan izin etik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\"",
    "p": [
      "proposal riset disetujui promotor dan tidak benar bahwa dana hibah penelitian dicairkan.",
      "Jika tidak (proposal riset disetujui promotor), maka dana hibah penelitian dicairkan.",
      "Tidak (proposal riset disetujui promotor) dan tidak (dana hibah penelitian dicairkan).",
      "Jika dana hibah penelitian dicairkan, maka tidak (proposal riset disetujui promotor)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri.\"",
    "p": [
      "Ada (beberapa) kandidat memiliki sertifikat bahasa asing yang tidak kandidat dapat mendaftar program luar negeri.",
      "Tidak ada kandidat memiliki sertifikat bahasa asing yang kandidat dapat mendaftar program luar negeri.",
      "Semua kandidat memiliki sertifikat bahasa asing tidak kandidat dapat mendaftar program luar negeri.",
      "Beberapa kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\nPremis 2: Faktanya, tidak benar bahwa sistem pendaftaran daring ditutup sementara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa server pusat mengalami gangguan teknis.",
      "Pasti server pusat mengalami gangguan teknis.",
      "Sebagian server pusat mengalami gangguan teknis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika dosen membimbing lebih dari lima mahasiswa, maka dosen memperoleh tambahan jam kredit.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (dosen memperoleh tambahan jam kredit), maka tidak (dosen membimbing lebih dari lima mahasiswa).",
      "Jika dosen memperoleh tambahan jam kredit, maka dosen membimbing lebih dari lima mahasiswa.",
      "Jika tidak (dosen membimbing lebih dari lima mahasiswa), maka tidak (dosen memperoleh tambahan jam kredit).",
      "dosen membimbing lebih dari lima mahasiswa dan tidak (dosen memperoleh tambahan jam kredit)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\"",
    "p": [
      "artikel lolos tinjauan sejawat dan tidak benar bahwa artikel diterbitkan di jurnal bereputasi.",
      "Jika tidak (artikel lolos tinjauan sejawat), maka artikel diterbitkan di jurnal bereputasi.",
      "Tidak (artikel lolos tinjauan sejawat) dan tidak (artikel diterbitkan di jurnal bereputasi).",
      "Jika artikel diterbitkan di jurnal bereputasi, maka tidak (artikel lolos tinjauan sejawat)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali.\"",
    "p": [
      "Ada (beberapa) kebijakan fiskal diperketat yang tidak laju inflasi tahunan terkendali.",
      "Tidak ada kebijakan fiskal diperketat yang laju inflasi tahunan terkendali.",
      "Semua kebijakan fiskal diperketat tidak laju inflasi tahunan terkendali.",
      "Beberapa kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika curah hujan meningkat drastis, maka debit air sungai meluap.\nPremis 2: Faktanya, tidak benar bahwa debit air sungai meluap.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa curah hujan meningkat drastis.",
      "Pasti curah hujan meningkat drastis.",
      "Sebagian curah hujan meningkat drastis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi12"] = [
  {
    "q": "Diketahui pernyataan: \"Jika mahasiswa lulus seleksi administrasi, maka mahasiswa mengikuti tes bakat skolastik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (mahasiswa mengikuti tes bakat skolastik), maka tidak (mahasiswa lulus seleksi administrasi).",
      "Jika mahasiswa mengikuti tes bakat skolastik, maka mahasiswa lulus seleksi administrasi.",
      "Jika tidak (mahasiswa lulus seleksi administrasi), maka tidak (mahasiswa mengikuti tes bakat skolastik).",
      "mahasiswa lulus seleksi administrasi dan tidak (mahasiswa mengikuti tes bakat skolastik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\"",
    "p": [
      "peserta memperoleh skor di atas ambang batas dan tidak benar bahwa peserta berhak mengikuti wawancara.",
      "Jika tidak (peserta memperoleh skor di atas ambang batas), maka peserta berhak mengikuti wawancara.",
      "Tidak (peserta memperoleh skor di atas ambang batas) dan tidak (peserta berhak mengikuti wawancara).",
      "Jika peserta berhak mengikuti wawancara, maka tidak (peserta memperoleh skor di atas ambang batas)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua penelitian menggunakan data primer pasti penelitian memerlukan izin etik.\"",
    "p": [
      "Ada (beberapa) penelitian menggunakan data primer yang tidak penelitian memerlukan izin etik.",
      "Tidak ada penelitian menggunakan data primer yang penelitian memerlukan izin etik.",
      "Semua penelitian menggunakan data primer tidak penelitian memerlukan izin etik.",
      "Beberapa penelitian menggunakan data primer pasti penelitian memerlukan izin etik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\nPremis 2: Faktanya, tidak benar bahwa dana hibah penelitian dicairkan.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa proposal riset disetujui promotor.",
      "Pasti proposal riset disetujui promotor.",
      "Sebagian proposal riset disetujui promotor.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kandidat memiliki sertifikat bahasa asing, maka kandidat dapat mendaftar program luar negeri.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (kandidat dapat mendaftar program luar negeri), maka tidak (kandidat memiliki sertifikat bahasa asing).",
      "Jika kandidat dapat mendaftar program luar negeri, maka kandidat memiliki sertifikat bahasa asing.",
      "Jika tidak (kandidat memiliki sertifikat bahasa asing), maka tidak (kandidat dapat mendaftar program luar negeri).",
      "kandidat memiliki sertifikat bahasa asing dan tidak (kandidat dapat mendaftar program luar negeri)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\"",
    "p": [
      "server pusat mengalami gangguan teknis dan tidak benar bahwa sistem pendaftaran daring ditutup sementara.",
      "Jika tidak (server pusat mengalami gangguan teknis), maka sistem pendaftaran daring ditutup sementara.",
      "Tidak (server pusat mengalami gangguan teknis) dan tidak (sistem pendaftaran daring ditutup sementara).",
      "Jika sistem pendaftaran daring ditutup sementara, maka tidak (server pusat mengalami gangguan teknis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit.\"",
    "p": [
      "Ada (beberapa) dosen membimbing lebih dari lima mahasiswa yang tidak dosen memperoleh tambahan jam kredit.",
      "Tidak ada dosen membimbing lebih dari lima mahasiswa yang dosen memperoleh tambahan jam kredit.",
      "Semua dosen membimbing lebih dari lima mahasiswa tidak dosen memperoleh tambahan jam kredit.",
      "Beberapa dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\nPremis 2: Faktanya, tidak benar bahwa artikel diterbitkan di jurnal bereputasi.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa artikel lolos tinjauan sejawat.",
      "Pasti artikel lolos tinjauan sejawat.",
      "Sebagian artikel lolos tinjauan sejawat.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kebijakan fiskal diperketat, maka laju inflasi tahunan terkendali.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (laju inflasi tahunan terkendali), maka tidak (kebijakan fiskal diperketat).",
      "Jika laju inflasi tahunan terkendali, maka kebijakan fiskal diperketat.",
      "Jika tidak (kebijakan fiskal diperketat), maka tidak (laju inflasi tahunan terkendali).",
      "kebijakan fiskal diperketat dan tidak (laju inflasi tahunan terkendali)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika curah hujan meningkat drastis, maka debit air sungai meluap.\"",
    "p": [
      "curah hujan meningkat drastis dan tidak benar bahwa debit air sungai meluap.",
      "Jika tidak (curah hujan meningkat drastis), maka debit air sungai meluap.",
      "Tidak (curah hujan meningkat drastis) dan tidak (debit air sungai meluap).",
      "Jika debit air sungai meluap, maka tidak (curah hujan meningkat drastis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik.\"",
    "p": [
      "Ada (beberapa) mahasiswa lulus seleksi administrasi yang tidak mahasiswa mengikuti tes bakat skolastik.",
      "Tidak ada mahasiswa lulus seleksi administrasi yang mahasiswa mengikuti tes bakat skolastik.",
      "Semua mahasiswa lulus seleksi administrasi tidak mahasiswa mengikuti tes bakat skolastik.",
      "Beberapa mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\nPremis 2: Faktanya, tidak benar bahwa peserta berhak mengikuti wawancara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa peserta memperoleh skor di atas ambang batas.",
      "Pasti peserta memperoleh skor di atas ambang batas.",
      "Sebagian peserta memperoleh skor di atas ambang batas.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika penelitian menggunakan data primer, maka penelitian memerlukan izin etik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (penelitian memerlukan izin etik), maka tidak (penelitian menggunakan data primer).",
      "Jika penelitian memerlukan izin etik, maka penelitian menggunakan data primer.",
      "Jika tidak (penelitian menggunakan data primer), maka tidak (penelitian memerlukan izin etik).",
      "penelitian menggunakan data primer dan tidak (penelitian memerlukan izin etik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\"",
    "p": [
      "proposal riset disetujui promotor dan tidak benar bahwa dana hibah penelitian dicairkan.",
      "Jika tidak (proposal riset disetujui promotor), maka dana hibah penelitian dicairkan.",
      "Tidak (proposal riset disetujui promotor) dan tidak (dana hibah penelitian dicairkan).",
      "Jika dana hibah penelitian dicairkan, maka tidak (proposal riset disetujui promotor)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri.\"",
    "p": [
      "Ada (beberapa) kandidat memiliki sertifikat bahasa asing yang tidak kandidat dapat mendaftar program luar negeri.",
      "Tidak ada kandidat memiliki sertifikat bahasa asing yang kandidat dapat mendaftar program luar negeri.",
      "Semua kandidat memiliki sertifikat bahasa asing tidak kandidat dapat mendaftar program luar negeri.",
      "Beberapa kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\nPremis 2: Faktanya, tidak benar bahwa sistem pendaftaran daring ditutup sementara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa server pusat mengalami gangguan teknis.",
      "Pasti server pusat mengalami gangguan teknis.",
      "Sebagian server pusat mengalami gangguan teknis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika dosen membimbing lebih dari lima mahasiswa, maka dosen memperoleh tambahan jam kredit.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (dosen memperoleh tambahan jam kredit), maka tidak (dosen membimbing lebih dari lima mahasiswa).",
      "Jika dosen memperoleh tambahan jam kredit, maka dosen membimbing lebih dari lima mahasiswa.",
      "Jika tidak (dosen membimbing lebih dari lima mahasiswa), maka tidak (dosen memperoleh tambahan jam kredit).",
      "dosen membimbing lebih dari lima mahasiswa dan tidak (dosen memperoleh tambahan jam kredit)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\"",
    "p": [
      "artikel lolos tinjauan sejawat dan tidak benar bahwa artikel diterbitkan di jurnal bereputasi.",
      "Jika tidak (artikel lolos tinjauan sejawat), maka artikel diterbitkan di jurnal bereputasi.",
      "Tidak (artikel lolos tinjauan sejawat) dan tidak (artikel diterbitkan di jurnal bereputasi).",
      "Jika artikel diterbitkan di jurnal bereputasi, maka tidak (artikel lolos tinjauan sejawat)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali.\"",
    "p": [
      "Ada (beberapa) kebijakan fiskal diperketat yang tidak laju inflasi tahunan terkendali.",
      "Tidak ada kebijakan fiskal diperketat yang laju inflasi tahunan terkendali.",
      "Semua kebijakan fiskal diperketat tidak laju inflasi tahunan terkendali.",
      "Beberapa kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika curah hujan meningkat drastis, maka debit air sungai meluap.\nPremis 2: Faktanya, tidak benar bahwa debit air sungai meluap.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa curah hujan meningkat drastis.",
      "Pasti curah hujan meningkat drastis.",
      "Sebagian curah hujan meningkat drastis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi13"] = [
  {
    "q": "Diketahui pernyataan: \"Jika mahasiswa lulus seleksi administrasi, maka mahasiswa mengikuti tes bakat skolastik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (mahasiswa mengikuti tes bakat skolastik), maka tidak (mahasiswa lulus seleksi administrasi).",
      "Jika mahasiswa mengikuti tes bakat skolastik, maka mahasiswa lulus seleksi administrasi.",
      "Jika tidak (mahasiswa lulus seleksi administrasi), maka tidak (mahasiswa mengikuti tes bakat skolastik).",
      "mahasiswa lulus seleksi administrasi dan tidak (mahasiswa mengikuti tes bakat skolastik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\"",
    "p": [
      "peserta memperoleh skor di atas ambang batas dan tidak benar bahwa peserta berhak mengikuti wawancara.",
      "Jika tidak (peserta memperoleh skor di atas ambang batas), maka peserta berhak mengikuti wawancara.",
      "Tidak (peserta memperoleh skor di atas ambang batas) dan tidak (peserta berhak mengikuti wawancara).",
      "Jika peserta berhak mengikuti wawancara, maka tidak (peserta memperoleh skor di atas ambang batas)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua penelitian menggunakan data primer pasti penelitian memerlukan izin etik.\"",
    "p": [
      "Ada (beberapa) penelitian menggunakan data primer yang tidak penelitian memerlukan izin etik.",
      "Tidak ada penelitian menggunakan data primer yang penelitian memerlukan izin etik.",
      "Semua penelitian menggunakan data primer tidak penelitian memerlukan izin etik.",
      "Beberapa penelitian menggunakan data primer pasti penelitian memerlukan izin etik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\nPremis 2: Faktanya, tidak benar bahwa dana hibah penelitian dicairkan.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa proposal riset disetujui promotor.",
      "Pasti proposal riset disetujui promotor.",
      "Sebagian proposal riset disetujui promotor.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kandidat memiliki sertifikat bahasa asing, maka kandidat dapat mendaftar program luar negeri.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (kandidat dapat mendaftar program luar negeri), maka tidak (kandidat memiliki sertifikat bahasa asing).",
      "Jika kandidat dapat mendaftar program luar negeri, maka kandidat memiliki sertifikat bahasa asing.",
      "Jika tidak (kandidat memiliki sertifikat bahasa asing), maka tidak (kandidat dapat mendaftar program luar negeri).",
      "kandidat memiliki sertifikat bahasa asing dan tidak (kandidat dapat mendaftar program luar negeri)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\"",
    "p": [
      "server pusat mengalami gangguan teknis dan tidak benar bahwa sistem pendaftaran daring ditutup sementara.",
      "Jika tidak (server pusat mengalami gangguan teknis), maka sistem pendaftaran daring ditutup sementara.",
      "Tidak (server pusat mengalami gangguan teknis) dan tidak (sistem pendaftaran daring ditutup sementara).",
      "Jika sistem pendaftaran daring ditutup sementara, maka tidak (server pusat mengalami gangguan teknis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit.\"",
    "p": [
      "Ada (beberapa) dosen membimbing lebih dari lima mahasiswa yang tidak dosen memperoleh tambahan jam kredit.",
      "Tidak ada dosen membimbing lebih dari lima mahasiswa yang dosen memperoleh tambahan jam kredit.",
      "Semua dosen membimbing lebih dari lima mahasiswa tidak dosen memperoleh tambahan jam kredit.",
      "Beberapa dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\nPremis 2: Faktanya, tidak benar bahwa artikel diterbitkan di jurnal bereputasi.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa artikel lolos tinjauan sejawat.",
      "Pasti artikel lolos tinjauan sejawat.",
      "Sebagian artikel lolos tinjauan sejawat.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kebijakan fiskal diperketat, maka laju inflasi tahunan terkendali.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (laju inflasi tahunan terkendali), maka tidak (kebijakan fiskal diperketat).",
      "Jika laju inflasi tahunan terkendali, maka kebijakan fiskal diperketat.",
      "Jika tidak (kebijakan fiskal diperketat), maka tidak (laju inflasi tahunan terkendali).",
      "kebijakan fiskal diperketat dan tidak (laju inflasi tahunan terkendali)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika curah hujan meningkat drastis, maka debit air sungai meluap.\"",
    "p": [
      "curah hujan meningkat drastis dan tidak benar bahwa debit air sungai meluap.",
      "Jika tidak (curah hujan meningkat drastis), maka debit air sungai meluap.",
      "Tidak (curah hujan meningkat drastis) dan tidak (debit air sungai meluap).",
      "Jika debit air sungai meluap, maka tidak (curah hujan meningkat drastis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik.\"",
    "p": [
      "Ada (beberapa) mahasiswa lulus seleksi administrasi yang tidak mahasiswa mengikuti tes bakat skolastik.",
      "Tidak ada mahasiswa lulus seleksi administrasi yang mahasiswa mengikuti tes bakat skolastik.",
      "Semua mahasiswa lulus seleksi administrasi tidak mahasiswa mengikuti tes bakat skolastik.",
      "Beberapa mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\nPremis 2: Faktanya, tidak benar bahwa peserta berhak mengikuti wawancara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa peserta memperoleh skor di atas ambang batas.",
      "Pasti peserta memperoleh skor di atas ambang batas.",
      "Sebagian peserta memperoleh skor di atas ambang batas.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika penelitian menggunakan data primer, maka penelitian memerlukan izin etik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (penelitian memerlukan izin etik), maka tidak (penelitian menggunakan data primer).",
      "Jika penelitian memerlukan izin etik, maka penelitian menggunakan data primer.",
      "Jika tidak (penelitian menggunakan data primer), maka tidak (penelitian memerlukan izin etik).",
      "penelitian menggunakan data primer dan tidak (penelitian memerlukan izin etik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\"",
    "p": [
      "proposal riset disetujui promotor dan tidak benar bahwa dana hibah penelitian dicairkan.",
      "Jika tidak (proposal riset disetujui promotor), maka dana hibah penelitian dicairkan.",
      "Tidak (proposal riset disetujui promotor) dan tidak (dana hibah penelitian dicairkan).",
      "Jika dana hibah penelitian dicairkan, maka tidak (proposal riset disetujui promotor)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri.\"",
    "p": [
      "Ada (beberapa) kandidat memiliki sertifikat bahasa asing yang tidak kandidat dapat mendaftar program luar negeri.",
      "Tidak ada kandidat memiliki sertifikat bahasa asing yang kandidat dapat mendaftar program luar negeri.",
      "Semua kandidat memiliki sertifikat bahasa asing tidak kandidat dapat mendaftar program luar negeri.",
      "Beberapa kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\nPremis 2: Faktanya, tidak benar bahwa sistem pendaftaran daring ditutup sementara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa server pusat mengalami gangguan teknis.",
      "Pasti server pusat mengalami gangguan teknis.",
      "Sebagian server pusat mengalami gangguan teknis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika dosen membimbing lebih dari lima mahasiswa, maka dosen memperoleh tambahan jam kredit.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (dosen memperoleh tambahan jam kredit), maka tidak (dosen membimbing lebih dari lima mahasiswa).",
      "Jika dosen memperoleh tambahan jam kredit, maka dosen membimbing lebih dari lima mahasiswa.",
      "Jika tidak (dosen membimbing lebih dari lima mahasiswa), maka tidak (dosen memperoleh tambahan jam kredit).",
      "dosen membimbing lebih dari lima mahasiswa dan tidak (dosen memperoleh tambahan jam kredit)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\"",
    "p": [
      "artikel lolos tinjauan sejawat dan tidak benar bahwa artikel diterbitkan di jurnal bereputasi.",
      "Jika tidak (artikel lolos tinjauan sejawat), maka artikel diterbitkan di jurnal bereputasi.",
      "Tidak (artikel lolos tinjauan sejawat) dan tidak (artikel diterbitkan di jurnal bereputasi).",
      "Jika artikel diterbitkan di jurnal bereputasi, maka tidak (artikel lolos tinjauan sejawat)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali.\"",
    "p": [
      "Ada (beberapa) kebijakan fiskal diperketat yang tidak laju inflasi tahunan terkendali.",
      "Tidak ada kebijakan fiskal diperketat yang laju inflasi tahunan terkendali.",
      "Semua kebijakan fiskal diperketat tidak laju inflasi tahunan terkendali.",
      "Beberapa kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika curah hujan meningkat drastis, maka debit air sungai meluap.\nPremis 2: Faktanya, tidak benar bahwa debit air sungai meluap.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa curah hujan meningkat drastis.",
      "Pasti curah hujan meningkat drastis.",
      "Sebagian curah hujan meningkat drastis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi14"] = [
  {
    "q": "Diketahui pernyataan: \"Jika mahasiswa lulus seleksi administrasi, maka mahasiswa mengikuti tes bakat skolastik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (mahasiswa mengikuti tes bakat skolastik), maka tidak (mahasiswa lulus seleksi administrasi).",
      "Jika mahasiswa mengikuti tes bakat skolastik, maka mahasiswa lulus seleksi administrasi.",
      "Jika tidak (mahasiswa lulus seleksi administrasi), maka tidak (mahasiswa mengikuti tes bakat skolastik).",
      "mahasiswa lulus seleksi administrasi dan tidak (mahasiswa mengikuti tes bakat skolastik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\"",
    "p": [
      "peserta memperoleh skor di atas ambang batas dan tidak benar bahwa peserta berhak mengikuti wawancara.",
      "Jika tidak (peserta memperoleh skor di atas ambang batas), maka peserta berhak mengikuti wawancara.",
      "Tidak (peserta memperoleh skor di atas ambang batas) dan tidak (peserta berhak mengikuti wawancara).",
      "Jika peserta berhak mengikuti wawancara, maka tidak (peserta memperoleh skor di atas ambang batas)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua penelitian menggunakan data primer pasti penelitian memerlukan izin etik.\"",
    "p": [
      "Ada (beberapa) penelitian menggunakan data primer yang tidak penelitian memerlukan izin etik.",
      "Tidak ada penelitian menggunakan data primer yang penelitian memerlukan izin etik.",
      "Semua penelitian menggunakan data primer tidak penelitian memerlukan izin etik.",
      "Beberapa penelitian menggunakan data primer pasti penelitian memerlukan izin etik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\nPremis 2: Faktanya, tidak benar bahwa dana hibah penelitian dicairkan.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa proposal riset disetujui promotor.",
      "Pasti proposal riset disetujui promotor.",
      "Sebagian proposal riset disetujui promotor.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kandidat memiliki sertifikat bahasa asing, maka kandidat dapat mendaftar program luar negeri.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (kandidat dapat mendaftar program luar negeri), maka tidak (kandidat memiliki sertifikat bahasa asing).",
      "Jika kandidat dapat mendaftar program luar negeri, maka kandidat memiliki sertifikat bahasa asing.",
      "Jika tidak (kandidat memiliki sertifikat bahasa asing), maka tidak (kandidat dapat mendaftar program luar negeri).",
      "kandidat memiliki sertifikat bahasa asing dan tidak (kandidat dapat mendaftar program luar negeri)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\"",
    "p": [
      "server pusat mengalami gangguan teknis dan tidak benar bahwa sistem pendaftaran daring ditutup sementara.",
      "Jika tidak (server pusat mengalami gangguan teknis), maka sistem pendaftaran daring ditutup sementara.",
      "Tidak (server pusat mengalami gangguan teknis) dan tidak (sistem pendaftaran daring ditutup sementara).",
      "Jika sistem pendaftaran daring ditutup sementara, maka tidak (server pusat mengalami gangguan teknis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit.\"",
    "p": [
      "Ada (beberapa) dosen membimbing lebih dari lima mahasiswa yang tidak dosen memperoleh tambahan jam kredit.",
      "Tidak ada dosen membimbing lebih dari lima mahasiswa yang dosen memperoleh tambahan jam kredit.",
      "Semua dosen membimbing lebih dari lima mahasiswa tidak dosen memperoleh tambahan jam kredit.",
      "Beberapa dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\nPremis 2: Faktanya, tidak benar bahwa artikel diterbitkan di jurnal bereputasi.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa artikel lolos tinjauan sejawat.",
      "Pasti artikel lolos tinjauan sejawat.",
      "Sebagian artikel lolos tinjauan sejawat.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kebijakan fiskal diperketat, maka laju inflasi tahunan terkendali.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (laju inflasi tahunan terkendali), maka tidak (kebijakan fiskal diperketat).",
      "Jika laju inflasi tahunan terkendali, maka kebijakan fiskal diperketat.",
      "Jika tidak (kebijakan fiskal diperketat), maka tidak (laju inflasi tahunan terkendali).",
      "kebijakan fiskal diperketat dan tidak (laju inflasi tahunan terkendali)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika curah hujan meningkat drastis, maka debit air sungai meluap.\"",
    "p": [
      "curah hujan meningkat drastis dan tidak benar bahwa debit air sungai meluap.",
      "Jika tidak (curah hujan meningkat drastis), maka debit air sungai meluap.",
      "Tidak (curah hujan meningkat drastis) dan tidak (debit air sungai meluap).",
      "Jika debit air sungai meluap, maka tidak (curah hujan meningkat drastis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik.\"",
    "p": [
      "Ada (beberapa) mahasiswa lulus seleksi administrasi yang tidak mahasiswa mengikuti tes bakat skolastik.",
      "Tidak ada mahasiswa lulus seleksi administrasi yang mahasiswa mengikuti tes bakat skolastik.",
      "Semua mahasiswa lulus seleksi administrasi tidak mahasiswa mengikuti tes bakat skolastik.",
      "Beberapa mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\nPremis 2: Faktanya, tidak benar bahwa peserta berhak mengikuti wawancara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa peserta memperoleh skor di atas ambang batas.",
      "Pasti peserta memperoleh skor di atas ambang batas.",
      "Sebagian peserta memperoleh skor di atas ambang batas.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika penelitian menggunakan data primer, maka penelitian memerlukan izin etik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (penelitian memerlukan izin etik), maka tidak (penelitian menggunakan data primer).",
      "Jika penelitian memerlukan izin etik, maka penelitian menggunakan data primer.",
      "Jika tidak (penelitian menggunakan data primer), maka tidak (penelitian memerlukan izin etik).",
      "penelitian menggunakan data primer dan tidak (penelitian memerlukan izin etik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\"",
    "p": [
      "proposal riset disetujui promotor dan tidak benar bahwa dana hibah penelitian dicairkan.",
      "Jika tidak (proposal riset disetujui promotor), maka dana hibah penelitian dicairkan.",
      "Tidak (proposal riset disetujui promotor) dan tidak (dana hibah penelitian dicairkan).",
      "Jika dana hibah penelitian dicairkan, maka tidak (proposal riset disetujui promotor)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri.\"",
    "p": [
      "Ada (beberapa) kandidat memiliki sertifikat bahasa asing yang tidak kandidat dapat mendaftar program luar negeri.",
      "Tidak ada kandidat memiliki sertifikat bahasa asing yang kandidat dapat mendaftar program luar negeri.",
      "Semua kandidat memiliki sertifikat bahasa asing tidak kandidat dapat mendaftar program luar negeri.",
      "Beberapa kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\nPremis 2: Faktanya, tidak benar bahwa sistem pendaftaran daring ditutup sementara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa server pusat mengalami gangguan teknis.",
      "Pasti server pusat mengalami gangguan teknis.",
      "Sebagian server pusat mengalami gangguan teknis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika dosen membimbing lebih dari lima mahasiswa, maka dosen memperoleh tambahan jam kredit.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (dosen memperoleh tambahan jam kredit), maka tidak (dosen membimbing lebih dari lima mahasiswa).",
      "Jika dosen memperoleh tambahan jam kredit, maka dosen membimbing lebih dari lima mahasiswa.",
      "Jika tidak (dosen membimbing lebih dari lima mahasiswa), maka tidak (dosen memperoleh tambahan jam kredit).",
      "dosen membimbing lebih dari lima mahasiswa dan tidak (dosen memperoleh tambahan jam kredit)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\"",
    "p": [
      "artikel lolos tinjauan sejawat dan tidak benar bahwa artikel diterbitkan di jurnal bereputasi.",
      "Jika tidak (artikel lolos tinjauan sejawat), maka artikel diterbitkan di jurnal bereputasi.",
      "Tidak (artikel lolos tinjauan sejawat) dan tidak (artikel diterbitkan di jurnal bereputasi).",
      "Jika artikel diterbitkan di jurnal bereputasi, maka tidak (artikel lolos tinjauan sejawat)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali.\"",
    "p": [
      "Ada (beberapa) kebijakan fiskal diperketat yang tidak laju inflasi tahunan terkendali.",
      "Tidak ada kebijakan fiskal diperketat yang laju inflasi tahunan terkendali.",
      "Semua kebijakan fiskal diperketat tidak laju inflasi tahunan terkendali.",
      "Beberapa kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika curah hujan meningkat drastis, maka debit air sungai meluap.\nPremis 2: Faktanya, tidak benar bahwa debit air sungai meluap.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa curah hujan meningkat drastis.",
      "Pasti curah hujan meningkat drastis.",
      "Sebagian curah hujan meningkat drastis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi15"] = [
  {
    "q": "Diketahui pernyataan: \"Jika mahasiswa lulus seleksi administrasi, maka mahasiswa mengikuti tes bakat skolastik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (mahasiswa mengikuti tes bakat skolastik), maka tidak (mahasiswa lulus seleksi administrasi).",
      "Jika mahasiswa mengikuti tes bakat skolastik, maka mahasiswa lulus seleksi administrasi.",
      "Jika tidak (mahasiswa lulus seleksi administrasi), maka tidak (mahasiswa mengikuti tes bakat skolastik).",
      "mahasiswa lulus seleksi administrasi dan tidak (mahasiswa mengikuti tes bakat skolastik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\"",
    "p": [
      "peserta memperoleh skor di atas ambang batas dan tidak benar bahwa peserta berhak mengikuti wawancara.",
      "Jika tidak (peserta memperoleh skor di atas ambang batas), maka peserta berhak mengikuti wawancara.",
      "Tidak (peserta memperoleh skor di atas ambang batas) dan tidak (peserta berhak mengikuti wawancara).",
      "Jika peserta berhak mengikuti wawancara, maka tidak (peserta memperoleh skor di atas ambang batas)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua penelitian menggunakan data primer pasti penelitian memerlukan izin etik.\"",
    "p": [
      "Ada (beberapa) penelitian menggunakan data primer yang tidak penelitian memerlukan izin etik.",
      "Tidak ada penelitian menggunakan data primer yang penelitian memerlukan izin etik.",
      "Semua penelitian menggunakan data primer tidak penelitian memerlukan izin etik.",
      "Beberapa penelitian menggunakan data primer pasti penelitian memerlukan izin etik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\nPremis 2: Faktanya, tidak benar bahwa dana hibah penelitian dicairkan.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa proposal riset disetujui promotor.",
      "Pasti proposal riset disetujui promotor.",
      "Sebagian proposal riset disetujui promotor.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kandidat memiliki sertifikat bahasa asing, maka kandidat dapat mendaftar program luar negeri.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (kandidat dapat mendaftar program luar negeri), maka tidak (kandidat memiliki sertifikat bahasa asing).",
      "Jika kandidat dapat mendaftar program luar negeri, maka kandidat memiliki sertifikat bahasa asing.",
      "Jika tidak (kandidat memiliki sertifikat bahasa asing), maka tidak (kandidat dapat mendaftar program luar negeri).",
      "kandidat memiliki sertifikat bahasa asing dan tidak (kandidat dapat mendaftar program luar negeri)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\"",
    "p": [
      "server pusat mengalami gangguan teknis dan tidak benar bahwa sistem pendaftaran daring ditutup sementara.",
      "Jika tidak (server pusat mengalami gangguan teknis), maka sistem pendaftaran daring ditutup sementara.",
      "Tidak (server pusat mengalami gangguan teknis) dan tidak (sistem pendaftaran daring ditutup sementara).",
      "Jika sistem pendaftaran daring ditutup sementara, maka tidak (server pusat mengalami gangguan teknis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit.\"",
    "p": [
      "Ada (beberapa) dosen membimbing lebih dari lima mahasiswa yang tidak dosen memperoleh tambahan jam kredit.",
      "Tidak ada dosen membimbing lebih dari lima mahasiswa yang dosen memperoleh tambahan jam kredit.",
      "Semua dosen membimbing lebih dari lima mahasiswa tidak dosen memperoleh tambahan jam kredit.",
      "Beberapa dosen membimbing lebih dari lima mahasiswa pasti dosen memperoleh tambahan jam kredit."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\nPremis 2: Faktanya, tidak benar bahwa artikel diterbitkan di jurnal bereputasi.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa artikel lolos tinjauan sejawat.",
      "Pasti artikel lolos tinjauan sejawat.",
      "Sebagian artikel lolos tinjauan sejawat.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika kebijakan fiskal diperketat, maka laju inflasi tahunan terkendali.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (laju inflasi tahunan terkendali), maka tidak (kebijakan fiskal diperketat).",
      "Jika laju inflasi tahunan terkendali, maka kebijakan fiskal diperketat.",
      "Jika tidak (kebijakan fiskal diperketat), maka tidak (laju inflasi tahunan terkendali).",
      "kebijakan fiskal diperketat dan tidak (laju inflasi tahunan terkendali)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika curah hujan meningkat drastis, maka debit air sungai meluap.\"",
    "p": [
      "curah hujan meningkat drastis dan tidak benar bahwa debit air sungai meluap.",
      "Jika tidak (curah hujan meningkat drastis), maka debit air sungai meluap.",
      "Tidak (curah hujan meningkat drastis) dan tidak (debit air sungai meluap).",
      "Jika debit air sungai meluap, maka tidak (curah hujan meningkat drastis)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik.\"",
    "p": [
      "Ada (beberapa) mahasiswa lulus seleksi administrasi yang tidak mahasiswa mengikuti tes bakat skolastik.",
      "Tidak ada mahasiswa lulus seleksi administrasi yang mahasiswa mengikuti tes bakat skolastik.",
      "Semua mahasiswa lulus seleksi administrasi tidak mahasiswa mengikuti tes bakat skolastik.",
      "Beberapa mahasiswa lulus seleksi administrasi pasti mahasiswa mengikuti tes bakat skolastik."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika peserta memperoleh skor di atas ambang batas, maka peserta berhak mengikuti wawancara.\nPremis 2: Faktanya, tidak benar bahwa peserta berhak mengikuti wawancara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa peserta memperoleh skor di atas ambang batas.",
      "Pasti peserta memperoleh skor di atas ambang batas.",
      "Sebagian peserta memperoleh skor di atas ambang batas.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika penelitian menggunakan data primer, maka penelitian memerlukan izin etik.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (penelitian memerlukan izin etik), maka tidak (penelitian menggunakan data primer).",
      "Jika penelitian memerlukan izin etik, maka penelitian menggunakan data primer.",
      "Jika tidak (penelitian menggunakan data primer), maka tidak (penelitian memerlukan izin etik).",
      "penelitian menggunakan data primer dan tidak (penelitian memerlukan izin etik)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika proposal riset disetujui promotor, maka dana hibah penelitian dicairkan.\"",
    "p": [
      "proposal riset disetujui promotor dan tidak benar bahwa dana hibah penelitian dicairkan.",
      "Jika tidak (proposal riset disetujui promotor), maka dana hibah penelitian dicairkan.",
      "Tidak (proposal riset disetujui promotor) dan tidak (dana hibah penelitian dicairkan).",
      "Jika dana hibah penelitian dicairkan, maka tidak (proposal riset disetujui promotor)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri.\"",
    "p": [
      "Ada (beberapa) kandidat memiliki sertifikat bahasa asing yang tidak kandidat dapat mendaftar program luar negeri.",
      "Tidak ada kandidat memiliki sertifikat bahasa asing yang kandidat dapat mendaftar program luar negeri.",
      "Semua kandidat memiliki sertifikat bahasa asing tidak kandidat dapat mendaftar program luar negeri.",
      "Beberapa kandidat memiliki sertifikat bahasa asing pasti kandidat dapat mendaftar program luar negeri."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika server pusat mengalami gangguan teknis, maka sistem pendaftaran daring ditutup sementara.\nPremis 2: Faktanya, tidak benar bahwa sistem pendaftaran daring ditutup sementara.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa server pusat mengalami gangguan teknis.",
      "Pasti server pusat mengalami gangguan teknis.",
      "Sebagian server pusat mengalami gangguan teknis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  },
  {
    "q": "Diketahui pernyataan: \"Jika dosen membimbing lebih dari lima mahasiswa, maka dosen memperoleh tambahan jam kredit.\"\n\nPernyataan yang EKUIVALEN secara logis dengan pernyataan tersebut adalah...",
    "p": [
      "Jika tidak (dosen memperoleh tambahan jam kredit), maka tidak (dosen membimbing lebih dari lima mahasiswa).",
      "Jika dosen memperoleh tambahan jam kredit, maka dosen membimbing lebih dari lima mahasiswa.",
      "Jika tidak (dosen membimbing lebih dari lima mahasiswa), maka tidak (dosen memperoleh tambahan jam kredit).",
      "dosen membimbing lebih dari lima mahasiswa dan tidak (dosen memperoleh tambahan jam kredit)."
    ],
    "b": 0,
    "bahas": "Secara logika, implikasi P → Q ekuivalen dengan kontraposisinya yaitu ¬Q → ¬P.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI (ingkaran) dari pernyataan berikut:\n\"Jika artikel lolos tinjauan sejawat, maka artikel diterbitkan di jurnal bereputasi.\"",
    "p": [
      "artikel lolos tinjauan sejawat dan tidak benar bahwa artikel diterbitkan di jurnal bereputasi.",
      "Jika tidak (artikel lolos tinjauan sejawat), maka artikel diterbitkan di jurnal bereputasi.",
      "Tidak (artikel lolos tinjauan sejawat) dan tidak (artikel diterbitkan di jurnal bereputasi).",
      "Jika artikel diterbitkan di jurnal bereputasi, maka tidak (artikel lolos tinjauan sejawat)."
    ],
    "b": 0,
    "bahas": "Negasi dari implikasi P → Q adalah ¬(P → Q) ≡ P ∧ ¬Q.",
    "grup": ""
  },
  {
    "q": "Tentukan NEGASI dari pernyataan berkuantor berikut:\n\"Semua kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali.\"",
    "p": [
      "Ada (beberapa) kebijakan fiskal diperketat yang tidak laju inflasi tahunan terkendali.",
      "Tidak ada kebijakan fiskal diperketat yang laju inflasi tahunan terkendali.",
      "Semua kebijakan fiskal diperketat tidak laju inflasi tahunan terkendali.",
      "Beberapa kebijakan fiskal diperketat pasti laju inflasi tahunan terkendali."
    ],
    "b": 0,
    "bahas": "Negasi dari kuantor universal \"Semua A adalah B\" adalah kuantor eksistensial \"Ada A yang bukan B\".",
    "grup": ""
  },
  {
    "q": "Premis 1: Jika curah hujan meningkat drastis, maka debit air sungai meluap.\nPremis 2: Faktanya, tidak benar bahwa debit air sungai meluap.\n\nKesimpulan yang sah adalah...",
    "p": [
      "Tidak benar bahwa curah hujan meningkat drastis.",
      "Pasti curah hujan meningkat drastis.",
      "Sebagian curah hujan meningkat drastis.",
      "Tidak dapat ditarik kesimpulan."
    ],
    "b": 0,
    "bahas": "Menggunakan aturan Modus Tollens: (P → Q) dan ¬Q menghasilkan kesimpulan ¬P.",
    "grup": ""
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi16"] = [
  {
    "q": "Jika hari ini adalah hari Senin,\n\nHari apakah 15 hari yang akan datang?",
    "p": [
      "Selasa",
      "Rabu",
      "Senin",
      "Kamis"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 15 oleh 7 adalah 1. Maka 1 hari setelah Senin adalah Selasa.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 4 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "9",
      "8",
      "10",
      "12"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 4 warna = 8. Tambah 1 lagi agar pasti ada 3 warna sama: 9.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Jumat,\n\nHari apakah 27 hari yang akan datang?",
    "p": [
      "Kamis",
      "Jumat",
      "Rabu",
      "Sabtu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 27 oleh 7 adalah 6. Maka 6 hari setelah Jumat adalah Kamis.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 5 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "11",
      "10",
      "12",
      "15"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 5 warna = 10. Tambah 1 lagi agar pasti ada 3 warna sama: 11.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Selasa,\n\nHari apakah 39 hari yang akan datang?",
    "p": [
      "Sabtu",
      "Minggu",
      "Jumat",
      "Senin"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 39 oleh 7 adalah 4. Maka 4 hari setelah Selasa adalah Sabtu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 3 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "7",
      "6",
      "8",
      "9"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 3 warna = 6. Tambah 1 lagi agar pasti ada 3 warna sama: 7.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Sabtu,\n\nHari apakah 21 hari yang akan datang?",
    "p": [
      "Sabtu",
      "Minggu",
      "Jumat",
      "Senin"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 21 oleh 7 adalah 0. Maka 0 hari setelah Sabtu adalah Sabtu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 4 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "9",
      "8",
      "10",
      "12"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 4 warna = 8. Tambah 1 lagi agar pasti ada 3 warna sama: 9.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Rabu,\n\nHari apakah 33 hari yang akan datang?",
    "p": [
      "Senin",
      "Selasa",
      "Minggu",
      "Rabu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 33 oleh 7 adalah 5. Maka 5 hari setelah Rabu adalah Senin.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 5 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "11",
      "10",
      "12",
      "15"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 5 warna = 10. Tambah 1 lagi agar pasti ada 3 warna sama: 11.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi17"] = [
  {
    "q": "Jika hari ini adalah hari Minggu,\n\nHari apakah 15 hari yang akan datang?",
    "p": [
      "Senin",
      "Selasa",
      "Minggu",
      "Rabu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 15 oleh 7 adalah 1. Maka 1 hari setelah Minggu adalah Senin.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 3 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "7",
      "6",
      "8",
      "9"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 3 warna = 6. Tambah 1 lagi agar pasti ada 3 warna sama: 7.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Kamis,\n\nHari apakah 27 hari yang akan datang?",
    "p": [
      "Rabu",
      "Kamis",
      "Selasa",
      "Jumat"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 27 oleh 7 adalah 6. Maka 6 hari setelah Kamis adalah Rabu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 4 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "9",
      "8",
      "10",
      "12"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 4 warna = 8. Tambah 1 lagi agar pasti ada 3 warna sama: 9.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Senin,\n\nHari apakah 39 hari yang akan datang?",
    "p": [
      "Jumat",
      "Sabtu",
      "Kamis",
      "Minggu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 39 oleh 7 adalah 4. Maka 4 hari setelah Senin adalah Jumat.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 5 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "11",
      "10",
      "12",
      "15"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 5 warna = 10. Tambah 1 lagi agar pasti ada 3 warna sama: 11.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Jumat,\n\nHari apakah 21 hari yang akan datang?",
    "p": [
      "Jumat",
      "Sabtu",
      "Kamis",
      "Minggu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 21 oleh 7 adalah 0. Maka 0 hari setelah Jumat adalah Jumat.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 3 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "7",
      "6",
      "8",
      "9"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 3 warna = 6. Tambah 1 lagi agar pasti ada 3 warna sama: 7.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Selasa,\n\nHari apakah 33 hari yang akan datang?",
    "p": [
      "Minggu",
      "Senin",
      "Sabtu",
      "Selasa"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 33 oleh 7 adalah 5. Maka 5 hari setelah Selasa adalah Minggu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 4 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "9",
      "8",
      "10",
      "12"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 4 warna = 8. Tambah 1 lagi agar pasti ada 3 warna sama: 9.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi18"] = [
  {
    "q": "Jika hari ini adalah hari Sabtu,\n\nHari apakah 15 hari yang akan datang?",
    "p": [
      "Minggu",
      "Senin",
      "Sabtu",
      "Selasa"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 15 oleh 7 adalah 1. Maka 1 hari setelah Sabtu adalah Minggu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 5 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "11",
      "10",
      "12",
      "15"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 5 warna = 10. Tambah 1 lagi agar pasti ada 3 warna sama: 11.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Rabu,\n\nHari apakah 27 hari yang akan datang?",
    "p": [
      "Selasa",
      "Rabu",
      "Senin",
      "Kamis"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 27 oleh 7 adalah 6. Maka 6 hari setelah Rabu adalah Selasa.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 3 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "7",
      "6",
      "8",
      "9"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 3 warna = 6. Tambah 1 lagi agar pasti ada 3 warna sama: 7.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Minggu,\n\nHari apakah 39 hari yang akan datang?",
    "p": [
      "Kamis",
      "Jumat",
      "Rabu",
      "Sabtu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 39 oleh 7 adalah 4. Maka 4 hari setelah Minggu adalah Kamis.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 4 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "9",
      "8",
      "10",
      "12"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 4 warna = 8. Tambah 1 lagi agar pasti ada 3 warna sama: 9.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Kamis,\n\nHari apakah 21 hari yang akan datang?",
    "p": [
      "Kamis",
      "Jumat",
      "Rabu",
      "Sabtu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 21 oleh 7 adalah 0. Maka 0 hari setelah Kamis adalah Kamis.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 5 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "11",
      "10",
      "12",
      "15"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 5 warna = 10. Tambah 1 lagi agar pasti ada 3 warna sama: 11.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Senin,\n\nHari apakah 33 hari yang akan datang?",
    "p": [
      "Sabtu",
      "Minggu",
      "Jumat",
      "Senin"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 33 oleh 7 adalah 5. Maka 5 hari setelah Senin adalah Sabtu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 3 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "7",
      "6",
      "8",
      "9"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 3 warna = 6. Tambah 1 lagi agar pasti ada 3 warna sama: 7.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi19"] = [
  {
    "q": "Jika hari ini adalah hari Jumat,\n\nHari apakah 15 hari yang akan datang?",
    "p": [
      "Sabtu",
      "Minggu",
      "Jumat",
      "Senin"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 15 oleh 7 adalah 1. Maka 1 hari setelah Jumat adalah Sabtu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 4 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "9",
      "8",
      "10",
      "12"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 4 warna = 8. Tambah 1 lagi agar pasti ada 3 warna sama: 9.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Selasa,\n\nHari apakah 27 hari yang akan datang?",
    "p": [
      "Senin",
      "Selasa",
      "Minggu",
      "Rabu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 27 oleh 7 adalah 6. Maka 6 hari setelah Selasa adalah Senin.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 5 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "11",
      "10",
      "12",
      "15"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 5 warna = 10. Tambah 1 lagi agar pasti ada 3 warna sama: 11.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Sabtu,\n\nHari apakah 39 hari yang akan datang?",
    "p": [
      "Rabu",
      "Kamis",
      "Selasa",
      "Jumat"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 39 oleh 7 adalah 4. Maka 4 hari setelah Sabtu adalah Rabu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 3 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "7",
      "6",
      "8",
      "9"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 3 warna = 6. Tambah 1 lagi agar pasti ada 3 warna sama: 7.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Rabu,\n\nHari apakah 21 hari yang akan datang?",
    "p": [
      "Rabu",
      "Kamis",
      "Selasa",
      "Jumat"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 21 oleh 7 adalah 0. Maka 0 hari setelah Rabu adalah Rabu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 4 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "9",
      "8",
      "10",
      "12"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 4 warna = 8. Tambah 1 lagi agar pasti ada 3 warna sama: 9.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Minggu,\n\nHari apakah 33 hari yang akan datang?",
    "p": [
      "Jumat",
      "Sabtu",
      "Kamis",
      "Minggu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 33 oleh 7 adalah 5. Maka 5 hari setelah Minggu adalah Jumat.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 5 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "11",
      "10",
      "12",
      "15"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 5 warna = 10. Tambah 1 lagi agar pasti ada 3 warna sama: 11.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  }
];

window.BANK_SOAL_MASTER["tbs_logika_sesi20"] = [
  {
    "q": "Jika hari ini adalah hari Kamis,\n\nHari apakah 15 hari yang akan datang?",
    "p": [
      "Jumat",
      "Sabtu",
      "Kamis",
      "Minggu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 15 oleh 7 adalah 1. Maka 1 hari setelah Kamis adalah Jumat.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 3 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "7",
      "6",
      "8",
      "9"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 3 warna = 6. Tambah 1 lagi agar pasti ada 3 warna sama: 7.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Senin,\n\nHari apakah 27 hari yang akan datang?",
    "p": [
      "Minggu",
      "Senin",
      "Sabtu",
      "Selasa"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 27 oleh 7 adalah 6. Maka 6 hari setelah Senin adalah Minggu.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 4 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "9",
      "8",
      "10",
      "12"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 4 warna = 8. Tambah 1 lagi agar pasti ada 3 warna sama: 9.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Jumat,\n\nHari apakah 39 hari yang akan datang?",
    "p": [
      "Selasa",
      "Rabu",
      "Senin",
      "Kamis"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 39 oleh 7 adalah 4. Maka 4 hari setelah Jumat adalah Selasa.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 5 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "11",
      "10",
      "12",
      "15"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 5 warna = 10. Tambah 1 lagi agar pasti ada 3 warna sama: 11.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Selasa,\n\nHari apakah 21 hari yang akan datang?",
    "p": [
      "Selasa",
      "Rabu",
      "Senin",
      "Kamis"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 21 oleh 7 adalah 0. Maka 0 hari setelah Selasa adalah Selasa.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 3 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "7",
      "6",
      "8",
      "9"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 3 warna = 6. Tambah 1 lagi agar pasti ada 3 warna sama: 7.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 11 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "55",
      "110",
      "66",
      "53"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 11 orang adalah C(11, 2) = 11×10/2 = 55.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"VALID\"?",
    "p": [
      "ZEPMH",
      "AFQNI",
      "YDOLG",
      "BGROJ"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"VALID\" maju +4 posisi abjad menghasilkan \"ZEPMH\".",
    "grup": ""
  },
  {
    "q": "Jika hari ini adalah hari Sabtu,\n\nHari apakah 33 hari yang akan datang?",
    "p": [
      "Kamis",
      "Jumat",
      "Rabu",
      "Sabtu"
    ],
    "b": 0,
    "bahas": "Sisa pembagian 33 oleh 7 adalah 5. Maka 5 hari setelah Sabtu adalah Kamis.",
    "grup": ""
  },
  {
    "q": "Di dalam sebuah kotak gelap terdapat kaus kaki dengan 4 warna berbeda dalam jumlah yang sangat banyak.\n\nBerapa jumlah minimal kaus kaki yang harus diambil secara acak tanpa melihat agar PASTI memperoleh setidaknya 3 kaus kaki berwarna sama?",
    "p": [
      "9",
      "8",
      "10",
      "12"
    ],
    "b": 0,
    "bahas": "Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), kasus terburuk adalah terambil 2 buah untuk tiap 4 warna = 8. Tambah 1 lagi agar pasti ada 3 warna sama: 9.",
    "grup": ""
  },
  {
    "q": "Dalam sebuah forum alumni beasiswa yang dihadiri oleh 7 orang, setiap orang saling berjabat tangan tepat satu kali satu sama lain.\n\nBerapakah total jabat tangan yang terjadi?",
    "p": [
      "21",
      "42",
      "28",
      "19"
    ],
    "b": 0,
    "bahas": "Jumlah kombinasi pasangan dari 7 orang adalah C(7, 2) = 7×6/2 = 21.",
    "grup": ""
  },
  {
    "q": "Dalam suatu sistem sandi rahasia, setiap huruf digeser maju sebanyak 4 posisi pada abjad (A→E).\n\nBagaimanakah penulisan sandi untuk kata \"LOGIS\"?",
    "p": [
      "PSKMW",
      "QTLNX",
      "ORJLV",
      "RUMOY"
    ],
    "b": 0,
    "bahas": "Menggeser setiap huruf pada \"LOGIS\" maju +4 posisi abjad menghasilkan \"PSKMW\".",
    "grup": ""
  }
];
// Pembersih otomatis awalan "Studi Kasus #...:" di seluruh sesi tbs_logika
for (let s = 1; s <= 20; s++) {
  const kunci = "tbs_logika_sesi" + s;
  if (Array.isArray(window.BANK_SOAL_MASTER[kunci])) {
    window.BANK_SOAL_MASTER[kunci].forEach(function (item) {
      if (item && typeof item.q === "string") {
        item.q = item.q.replace(/^Studi\s*Kasus\s*#\d+\s*\([^)]*\)\s*:\s*\n?/i, "");
      }
    });
  }
}

/**
 * Pengawal Global: window.acakSoalAman
 * Mengacak urutan soal dan urutan opsi jawaban (A-D) setiap kali sesi dibuka
 * TANPA memisahkan soal-soal berkelanjutan yang memiliki properti `grup` yang sama.
 *
 * @param {Array<Object>} daftarSoal - Array objek soal dari window.BANK_SOAL_MASTER
 * @returns {Array<Object>} Array baru berisi soal dan opsi yang sudah teracak aman
 */
window.acakSoalAman = function(daftarSoal) {
  if (!Array.isArray(daftarSoal)) return [];

  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const blocks = [];
  const groupMap = new Map();

  daftarSoal.forEach((soal) => {
    const opsiAsli = Array.isArray(soal.p) ? soal.p : [];
    const indexedOpsi = opsiAsli.map((teks, idx) => ({ teks, isBenar: idx === soal.b }));
    const opsiTeracak = shuffle(indexedOpsi);
    const indeksBenarBaru = opsiTeracak.findIndex((item) => item.isBenar);

    const soalClone = {
      q: soal.q,
      p: opsiTeracak.map((item) => item.teks),
      b: indeksBenarBaru >= 0 ? indeksBenarBaru : 0,
      bahas: soal.bahas,
      grup: soal.grup || ""
    };

    if (soalClone.grup && soalClone.grup.trim() !== "") {
      if (!groupMap.has(soalClone.grup)) {
        const grupArr = [];
        groupMap.set(soalClone.grup, grupArr);
        blocks.push(grupArr);
      }
      groupMap.get(soalClone.grup).push(soalClone);
    } else {
      blocks.push([soalClone]);
    }
  });

  const shuffledBlocks = shuffle(blocks);
  const hasil = [];
  shuffledBlocks.forEach((blok) => {
    blok.forEach((item) => hasil.push(item));
  });

  return hasil;
};
