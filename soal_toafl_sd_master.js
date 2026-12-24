window.BANK_SOAL_MASTER = window.BANK_SOAL_MASTER || {};
(function() {
  const L = (list) => list.map(([konteks, arab, tanya, p, b, bahas]) => ({
    q: `${konteks}\n${arab}\n\nPertanyaan: ${tanya}`,
    p, b, bahas
  }));

  // =========================================================================
  // SESI 1: Kata Sapaan & Perkenalan Sehari-hari
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi1"] = L([
    ["👋 Di pagi hari sebelum masuk kelas, Ahmad menyapa gurunya dengan ramah.", "صَبَاحُ الْخَيْرِ يَا أُسْتَاذُ!", "Bagaimana jawaban yang tepat untuk sapaan pagi tersebut?", ["صَبَاحُ النُّوْرِ (Selamat pagi juga)", "مَسَاءُ النُّوْرِ (Selamat sore juga)", "إِلَى اللِّقَاءِ (Sampai jumpa)", "شُكْرًا (Terima kasih)"], 0, "Sapaan صَبَاحُ الْخَيْرِ (Selamat pagi) dijawab dengan صَبَاحُ النُّوْرِ (Selamat pagi juga)."],
    ["🌙 Pada sore hari saat bertemu teman di taman, Fatimah mengucapkan salam sore.", "مَسَاءُ الْخَيْرِ يَا صَدِيْقَتِي!", "Apa balasan yang paling tepat untuk ucapan Fatimah?", ["صَبَاحُ النُّوْرِ (Selamat pagi juga)", "مَسَاءُ النُّوْرِ (Selamat sore juga)", "أَهْلًا بِكَ (Selamat datang juga)", "عَفْوًا (Sama-sama)"], 1, "Ucapan مَسَاءُ الْخَيْرِ (Selamat sore) dibalas dengan مَسَاءُ النُّوْرِ (Selamat sore juga)."],
    ["😊 Hasan bertemu dengan Ali di kantin sekolah dan menanyakan kabarnya.", "كَيْفَ حَالُكَ يَا عَلِيُّ؟", "Jawaban apa yang tepat untuk menunjukkan bahwa Ali dalam keadaan baik?", ["أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ (Saya baik, alhamdulillah)", "اسْمِيْ عَلِيٌّ (Nama saya Ali)", "إِلَى اللِّقَاءِ (Sampai jumpa)", "صَبَاحُ الْخَيْرِ (Selamat pagi)"], 0, "Jika ditanya كَيْفَ حَالُكَ؟ (Bagaimana kabarmu?), kita menjawab أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ (Saya baik, alhamdulillah)."],
    ["🤝 Aisyah ingin menanyakan nama teman barunya yang perempuan di kelas 4.", "مَا اسْمُكِ يَا أُخْتِي؟", "Apa arti dari pertanyaan Aisyah tersebut?", ["Di mana rumahmu?", "Siapa namamu? (untuk perempuan)", "Apa kabarmu?", "Berapa umurmu?"], 1, "مَا اسْمُكِ؟ artinya 'Siapa namamu?' yang ditujukan kepada perempuan."],
    ["🎁 Budi meminjamkan pensil kepada Umar. Umar pun mengucapkan terima kasih.", "شُكْرًا جَزِيْلًا يَا بُوْدِي!", "Bagaimana cara Budi membalas ucapan terima kasih tersebut?", ["لَا بَأْسَ (Tidak apa-apa)", "عَفْوًا (Sama-sama)", "مَعَ السَّلَامَةِ (Selamat jalan)", "صَبَاحُ الْخَيْرِ (Selamat pagi)"], 1, "Ucapan terima kasih شُكْرًا dibalas dengan عَفْوًا yang artinya sama-sama."],
    ["🚪 Bel pulang sekolah berbunyi. Zaki berpamitan kepada temannya.", "إِلَى اللِّقَاءِ يَا أَصْدِقَائِي!", "Apa jawaban yang tepat untuk perpisahan Zaki?", ["مَعَ السَّلَامَةِ (Semoga selamat / sampai jumpa)", "أَهْلًا وَسَهْلًا (Selamat datang)", "بِخَيْرٍ (Baik)", "شُكْرًا (Terima kasih)"], 0, "إِلَى اللِّقَاءِ (Sampai jumpa) biasanya dijawab dengan مَعَ السَّلَامَةِ (Semoga selamat di jalan)."],
    ["🏠 Paman datang berkunjung ke rumah. Salim menyambutnya di depan pintu.", "أَهْلًا وَسَهْلًا يَا عَمِّي!", "Apa jawaban paman untuk menyambut sapaan Salim?", ["أَهْلًا بِكَ (Selamat datang juga)", "إِلَى اللِّقَاءِ (Sampai jumpa)", "آسِفٌ (Saya minta maaf)", "مَسَاءُ الْخَيْرِ (Selamat sore)"], 0, "Sapaan أَهْلًا وَسَهْلًا (Selamat datang) dijawab dengan أَهْلًا بِكَ (Selamat datang juga)."],
    ["🙏 Nisa tidak sengaja menjatuhkan buku milik temannya lalu ia meminta maaf.", "آسِفَةٌ جِدًّا، سَقَطَ كِتَابُكِ.", "Apa arti kata yang diucapkan Nisa di awal kalimat?", ["Terima kasih banyak", "Saya minta maaf sekali (perempuan)", "Selamat pagi", "Sampai jumpa lagi"], 1, "آسِفَةٌ artinya 'Saya minta maaf' untuk perempuan, sedangkan untuk laki-laki adalah آسِفٌ."],
    ["🕌 Ketika bertemu saudara sesama muslim di jalan, kita dianjurkan mengucapkan salam.", "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", "Bagaimana jawaban salam yang benar?", ["وَعَلَيْكُمُ السَّلَامُ (Dan atas kalian keselamatan)", "أَهْلًا بِكَ (Selamat datang)", "عَفْوًا (Sama-sama)", "بِخَيْرٍ (Baik)"], 0, "Salam السَّلَامُ عَلَيْكُمْ wajib dijawab dengan وَعَلَيْكُمُ السَّلَامُ."],
    ["👦 Seorang murid laki-laki memperkenalkan dirinya di depan kelas.", "اِسْمِيْ أَحْمَدُ، أَنَا تِلْمِيْذٌ.", "Apa arti dari kalimat yang diucapkan Ahmad?", ["Nama saya Ahmad, saya seorang guru.", "Nama saya Ahmad, saya seorang murid laki-laki.", "Ini teman saya Ahmad.", "Saya tinggal bersama Ahmad."], 1, "اِسْمِيْ artinya namaku, dan تِلْمِيْذٌ artinya murid laki-laki."]
  ]);

  // =========================================================================
  // SESI 2: Angka 1 - 10
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi2"] = L([
    ["🍎 Di atas meja ada beberapa buah apel merah yang segar.", "عَلَى الْمَائِدَةِ وَاحِدٌ تُفَّاحٌ.", "Berapakah jumlah apel yang ada di atas meja?", ["وَاحِدٌ (1)", "اِثْنَانِ (2)", "ثَلَاثَةٌ (3)", "أَرْبَعَةٌ (4)"], 0, "وَاحِدٌ adalah bahasa Arab untuk angka 1 (satu)."],
    ["✏️ Rina mempunyai dua pensil warna baru di dalam tasnya.", "عِنْدِيْ قَلَمَانِ اِثْنَانِ.", "Angka Arab manakah yang menunjukkan jumlah dua?", ["ثَلَاثَةٌ (3)", "خَمْسَةٌ (5)", "اِثْنَانِ (2)", "سِتَّةٌ (6)"], 2, "اِثْنَانِ artinya adalah angka 2 (dua)."],
    ["🐱 Ada tiga ekor kucing lucu sedang bermain di halaman rumah.", "فِي الْحَدِيْقَةِ ثَلَاثَةُ قِطَطٍ.", "Berapa jumlah kucing yang sedang bermain?", ["أَرْبَعَةٌ (4)", "ثَلَاثَةٌ (3)", "سَبْعَةٌ (7)", "عَشَرَةٌ (10)"], 1, "ثَلَاثَةٌ artinya adalah angka 3 (tiga)."],
    ["🪑 Di ruang makan terdapat empat buah kursi kayu.", "فِي غُرْفَةِ الْأَكْلِ أَرْبَعَةُ كَرَاسِيَّ.", "Apa arti dari kata أَرْبَعَةٌ?", ["أَرْبَعَةٌ (4)", "خَمْسَةٌ (5)", "تِسْعَةٌ (9)", "وَاحِدٌ (1)"], 0, "أَرْبَعَةٌ adalah bahasa Arab untuk angka 4 (empat)."],
    ["✋ Setiap tangan manusia memiliki lima jari yang berguna.", "فِي الْيَدِ الْوَاحِدَةِ خَمْسَةُ أَصَابِعَ.", "Berapa jumlah jari pada satu tangan?", ["سِتَّةٌ (6)", "ثَمَانِيَةٌ (8)", "خَمْسَةٌ (5)", "اِثْنَانِ (2)"], 2, "خَمْسَةٌ adalah bahasa Arab untuk angka 5 (lima)."],
    ["📚 Di rak buku itu tersusun enam buku cerita anak.", "عَلَى الرَّفِّ سِتَّةُ كُتُبٍ.", "Angka berapakah سِتَّةٌ dalam bahasa Indonesia?", ["سَبْعَةٌ (7)", "سِتَّةٌ (6)", "تِسْعَةٌ (9)", "عَشَرَةٌ (10)"], 1, "سِتَّةٌ artinya adalah angka 6 (enam)."],
    ["🌈 Pelangi indah di langit memiliki tujuh warna yang berbeda.", "لِقَوْسِ قُزَحَ سَبْعَةُ أَلْوَانٍ.", "Berapakah jumlah warna pelangi dalam kalimat tersebut?", ["ثَمَانِيَةٌ (8)", "سَبْعَةٌ (7)", "خَمْسَةٌ (5)", "ثَلَاثَةٌ (3)"], 1, "سَبْعَةٌ adalah bahasa Arab untuk angka 7 (tujuh)."],
    ["🕷️ Seekor laba-laba memiliki delapan kaki untuk berjalan.", "لِلْعَنْكَبُوْتِ ثَمَانِيَةُ أَرْجُلٍ.", "Apa arti kata ثَمَانِيَةٌ?", ["تِسْعَةٌ (9)", "عَشَرَةٌ (10)", "ثَمَانِيَةٌ (8)", "أَرْبَعَةٌ (4)"], 2, "ثَمَانِيَةٌ adalah bahasa Arab untuk angka 8 (delapan)."],
    ["⚽ Tim sepak bola SD itu mencetak sembilan gol saat latihan.", "سَجَّلَ الْفَرِيْقُ تِسْعَةَ أَهْدَافٍ.", "Angka berapakah تِسْعَةٌ?", ["تِسْعَةٌ (9)", "سِتَّةٌ (6)", "سَبْعَةٌ (7)", "ثَمَانِيَةٌ (8)"], 0, "تِسْعَةٌ adalah bahasa Arab untuk angka 9 (sembilan)."],
    ["🙌 Jika kedua tangan digabung, ada sepuluh jari seluruhnya.", "فِي الْيَدَيْنِ عَشَرَةُ أَصَابِعَ.", "Apa bahasa Arab untuk angka 10?", ["تِسْعَةٌ (9)", "عَشَرَةٌ (10)", "خَمْسَةٌ (5)", "سَبْعَةٌ (7)"], 1, "عَشَرَةٌ adalah bahasa Arab untuk angka 10 (sepuluh)."]
  ]);

  // =========================================================================
  // SESI 3: Angka 11 - 20
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi3"] = L([
    ["⚽ Satu tim sepak bola terdiri dari sebelas pemain di lapangan.", "فِي الْفَرِيْقِ أَحَدَ عَشَرَ لَاعِبًا.", "Berapa jumlah pemain dalam satu tim?", ["أَحَدَ عَشَرَ (11)", "اِثْنَا عَشَرَ (12)", "ثَلَاثَةَ عَشَرَ (13)", "عِشْرُوْنَ (20)"], 0, "أَحَدَ عَشَرَ artinya angka 11 (sebelas)."],
    ["📅 Dalam satu tahun terdapat dua belas bulan yang kita kenal.", "فِي السَّنَةِ اِثْنَا عَشَرَ شَهْرًا.", "Angka berapakah اِثْنَا عَشَرَ?", ["أَحَدَ عَشَرَ (11)", "اِثْنَا عَشَرَ (12)", "خَمْسَةَ عَشَرَ (15)", "سِتَّةَ عَشَرَ (16)"], 1, "اِثْنَا عَشَرَ artinya angka 12 (dua belas)."],
    ["🎈 Di pesta ulang tahun adik ada tiga belas balon warna-warni.", "هُنَاكَ ثَلَاثَةَ عَشَرَ بَالُوْنًا.", "Berapakah jumlah balon di pesta tersebut?", ["أَرْبَعَةَ عَشَرَ (14)", "سَبْعَةَ عَشَرَ (17)", "ثَلَاثَةَ عَشَرَ (13)", "ثَمَانِيَةَ عَشَرَ (18)"], 2, "ثَلَاثَةَ عَشَرَ artinya angka 13 (tiga belas)."],
    ["🍪 Ibu membuat empat belas kue manis untuk keluarga.", "صَنَعَتْ أُمِّي أَرْبَعَةَ عَشَرَ كَعْكَةً.", "Apa arti dari أَرْبَعَةَ عَشَرَ?", ["أَرْبَعَةَ عَشَرَ (14)", "خَمْسَةَ عَشَرَ (15)", "تِسْعَةَ عَشَرَ (19)", "عِشْرُوْنَ (20)"], 0, "أَرْبَعَةَ عَشَرَ artinya angka 14 (empat belas)."],
    ["🚌 Di dalam bus sekolah ada lima belas murid yang berangkat.", "فِي الْحَافِلَةِ خَمْسَةَ عَشَرَ تِلْمِيْذًا.", "Angka berapakah خَمْسَةَ عَشَرَ?", ["سِتَّةَ عَشَرَ (16)", "خَمْسَةَ عَشَرَ (15)", "اِثْنَا عَشَرَ (12)", "ثَلَاثَةَ عَشَرَ (13)"], 1, "خَمْسَةَ عَشَرَ artinya angka 15 (lima belas)."],
    ["🌸 Di taman sekolah tumbuh enam belas bunga mawar merah.", "فِي الْحَدِيْقَةِ سِتَّةَ عَشَرَ وَرْدَةً.", "Berapakah jumlah bunga mawar itu?", ["سِتَّةَ عَشَرَ (16)", "سَبْعَةَ عَشَرَ (17)", "أَحَدَ عَشَرَ (11)", "ثَمَانِيَةَ عَشَرَ (18)"], 0, "سِتَّةَ عَشَرَ artinya angka 16 (enam belas)."],
    ["🐦 Di atas pohon terlihat tujuh belas ekor burung pipit.", "عَلَى الشَّجَرَةِ سَبْعَةَ عَشَرَ طَائِرًا.", "Apa arti dari سَبْعَةَ عَشَرَ?", ["ثَمَانِيَةَ عَشَرَ (18)", "تِسْعَةَ عَشَرَ (19)", "سَبْعَةَ عَشَرَ (17)", "خَمْسَةَ عَشَرَ (15)"], 2, "سَبْعَةَ عَشَرَ artinya angka 17 (tujuh belas)."],
    ["✏️ Di toko alat tulis tersedia delapan belas kotak pensil.", "فِي الدُّكَّانِ ثَمَانِيَةَ عَشَرَ مَقْلَمَةً.", "Angka berapakah ثَمَانِيَةَ عَشَرَ?", ["أَرْبَعَةَ عَشَرَ (14)", "ثَمَانِيَةَ عَشَرَ (18)", "سِتَّةَ عَشَرَ (16)", "عِشْرُوْنَ (20)"], 1, "ثَمَانِيَةَ عَشَرَ artinya angka 18 (delapan belas)."],
    ["⭐ Di malam yang cerah terlihat sembilan belas bintang berkilau.", "فِي السَّمَاءِ تِسْعَةَ عَشَرَ نَجْمًا.", "Berapa jumlah bintang yang disebutkan?", ["تِسْعَةَ عَشَرَ (19)", "ثَمَانِيَةَ عَشَرَ (18)", "سَبْعَةَ عَشَرَ (17)", "أَحَدَ عَشَرَ (11)"], 0, "تِسْعَةَ عَشَرَ artinya angka 19 (sembilan belas)."],
    ["🧑‍🎓 Di kelas 5 SD ada dua puluh siswa yang rajin belajar.", "فِي الْفَصْلِ عِشْرُوْنَ تِلْمِيْذًا.", "Apa bahasa Arab untuk angka 20?", ["تِسْعَةَ عَشَرَ (19)", "خَمْسَةَ عَشَرَ (15)", "عِشْرُوْنَ (20)", "اِثْنَا عَشَرَ (12)"], 2, "عِشْرُوْنَ artinya adalah angka 20 (dua puluh)."]
  ]);

  // =========================================================================
  // SESI 4: Warna (Al-Alwan)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi4"] = L([
    ["🍓 Buah stroberi yang matang memiliki warna merah.", "لَوْنُ الْفَرَاوِلَةِ أَحْمَرُ.", "Apa arti kata أَحْمَرُ?", ["أَحْمَرُ (Merah)", "أَزْرَقُ (Biru)", "أَصْفَرُ (Kuning)", "أَخْضَرُ (Hijau)"], 0, "أَحْمَرُ adalah warna merah dalam bahasa Arab."],
    ["☁️ Langit yang cerah di siang hari tampak berwarna biru.", "السَّمَاءُ لَوْنُهَا أَزْرَقُ.", "Warna apakah yang dimaksud dengan أَزْرَقُ?", ["أَسْوَدُ (Hitam)", "أَبْيَضُ (Putih)", "أَزْرَقُ (Biru)", "بُرْتُقَالِيٌّ (Oranye)"], 2, "أَزْرَقُ artinya warna biru."],
    ["🍌 Buah pisang yang sudah masak biasanya berwarna kuning.", "لَوْنُ الْمَوْزِ أَصْفَرُ.", "Apa bahasa Arab dari warna kuning?", ["أَخْضَرُ (Hijau)", "أَصْفَرُ (Kuning)", "أَحْمَرُ (Merah)", "بَنَفْسَجِيٌّ (Ungu)"], 1, "أَصْفَرُ artinya warna kuning."],
    ["🌿 Daun-daun segar di halaman sekolah berwarna hijau.", "لَوْنُ الْأَوْرَاقِ أَخْضَرُ.", "Apa arti kata أَخْضَرُ?", ["أَخْضَرُ (Hijau)", "بُنِّيٌّ (Cokelat)", "رَمَادِيٌّ (Abu-abu)", "وَرْدِيٌّ (Merah muda)"], 0, "أَخْضَرُ artinya warna hijau."],
    ["🥛 Susu segar yang diminum setiap pagi berwarna putih.", "لَوْنُ الْحَلِيْبِ أَبْيَضُ.", "Apa arti dari kata أَبْيَضُ?", ["أَسْوَدُ (Hitam)", "أَبْيَضُ (Putih)", "أَزْرَقُ (Biru)", "أَصْفَرُ (Kuning)"], 1, "أَبْيَضُ artinya warna putih."],
    ["🌑 Malam hari tanpa bulan terlihat sangat gelap berwarna hitam.", "لَوْنُ اللَّيْلِ أَسْوَدُ.", "Warna apakah أَسْوَدُ?", ["أَبْيَضُ (Putih)", "أَحْمَرُ (Merah)", "أَسْوَدُ (Hitam)", "أَخْضَرُ (Hijau)"], 2, "أَسْوَدُ artinya warna hitam."],
    ["🍊 Buah jeruk segar memiliki warna oranye yang cerah.", "لَوْنُ الْبُرْتُقَالِ بُرْتُقَالِيٌّ.", "Apa arti kata بُرْتُقَالِيٌّ?", ["بُرْتُقَالِيٌّ (Oranye)", "بُنِّيٌّ (Cokelat)", "وَرْدِيٌّ (Merah muda)", "أَزْرَقُ (Biru)"], 0, "بُرْتُقَالِيٌّ diambil dari kata jeruk, artinya warna oranye."],
    ["🍫 Batang pohon dan cokelat memiliki warna cokelat.", "لَوْنُ الشُّوْكُوْلَاتَةِ بُنِّيٌّ.", "Apa bahasa Arab untuk warna cokelat?", ["رَمَادِيٌّ (Abu-abu)", "بُنِّيٌّ (Cokelat)", "بَنَفْسَجِيٌّ (Ungu)", "أَسْوَدُ (Hitam)"], 1, "بُنِّيٌّ artinya warna cokelat."],
    ["🌸 Bunga mawar ini berwarna merah muda yang sangat cantik.", "هَذِهِ الْوَرْدَةُ لَوْنُهَا وَرْدِيٌّ.", "Apa arti kata وَرْدِيٌّ?", ["أَحْمَرُ (Merah)", "أَصْفَرُ (Kuning)", "وَرْدِيٌّ (Merah muda / Pink)", "أَبْيَضُ (Putih)"], 2, "وَرْدِيٌّ artinya warna merah muda atau pink."],
    ["🍇 Buah anggur itu berwarna ungu dan rasanya manis.", "لَوْنُ الْعِنَبِ بَنَفْسَجِيٌّ.", "Apa arti dari kata بَنَفْسَجِيٌّ?", ["بَنَفْسَجِيٌّ (Ungu)", "أَخْضَرُ (Hijau)", "أَزْرَقُ (Biru)", "بُرْتُقَالِيٌّ (Oranye)"], 0, "بَنَفْسَجِيٌّ artinya warna ungu."]
  ]);

  // =========================================================================
  // SESI 5: Anggota Keluarga (Al-Usrah)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi5"] = L([
    ["👨 Ayah bekerja keras setiap hari untuk keluarga.", "أَبِيْ يَعْمَلُ فِي الْمَكْتَبِ.", "Siapakah yang dimaksud dengan kata أَبِيْ?", ["أَبِيْ (Ayahku)", "أُمِّيْ (Ibuku)", "جَدِّيْ (Kakekku)", "أَخِيْ (Saudara laki-lakiku)"], 0, "أَبِيْ artinya adalah ayahku (dari kata أَبٌ = ayah)."],
    ["👩 Ibu memasak makanan lezat di dapur setiap pagi.", "أُمِّيْ تَطْبُخُ الطَّعَامَ فِي الْمَطْبَخِ.", "Apa arti dari kata أُمِّيْ?", ["أُخْتِيْ (Saudara perempuanku)", "أُمِّيْ (Ibuku)", "جَدَّتِيْ (Nenekku)", "عَمَّتِيْ (Bibiku)"], 1, "أُمِّيْ artinya adalah ibuku (dari kata أُمٌّ = ibu)."],
    ["👴 Kakek suka bercerita tentang masa kecilnya di teras rumah.", "جَدِّيْ يَجْلِسُ أَمَامَ الْبَيْتِ.", "Siapakah yang dimaksud dengan جَدِّيْ?", ["عَمِّيْ (Pamanku)", "أَبِيْ (Ayahku)", "جَدِّيْ (Kakekku)", "أَخِيْ (Kakak laki-lakiku)"], 2, "جَدِّيْ artinya kakekku."],
    ["👵 Nenek selalu tersenyum ramah saat kami datang berkunjung.", "جَدَّتِيْ تَبْتَسِمُ لَنَا.", "Apa arti kata جَدَّتِيْ?", ["جَدَّتِيْ (Nenekku)", "أُمِّيْ (Ibuku)", "خَالَتِيْ (Bibiku)", "بِنْتِيْ (Anak perempuanku)"], 0, "جَدَّتِيْ artinya nenekku."],
    ["👦 Saudara laki-lakiku suka bermain sepak bola di lapangan.", "أَخِيْ يَلْعَبُ كُرَةَ الْقَدَمِ.", "Siapakah أَخِيْ?", ["أُخْتِيْ (Saudara perempuanku)", "أَخِيْ (Saudara laki-lakiku)", "أَبِيْ (Ayahku)", "عَمِّيْ (Pamanku)"], 1, "أَخِيْ artinya saudara laki-lakiku."],
    ["👧 Saudara perempuanku sedang membaca buku di kamar.", "أُخْتِيْ تَقْرَأُ الْكِتَابَ فِي الْغُرْفَةِ.", "Apa arti dari kata أُخْتِيْ?", ["أُمِّيْ (Ibuku)", "جَدَّتِيْ (Nenekku)", "أُخْتِيْ (Saudara perempuanku)", "أَخِيْ (Saudara laki-lakiku)"], 2, "أُخْتِيْ artinya saudara perempuanku."],
    ["🧔 Paman dari pihak ayah datang membawa oleh-oleh buah.", "جَاءَ عَمِّيْ بِالْفَوَاكِهِ.", "Siapakah yang dimaksud dengan عَمِّيْ?", ["عَمِّيْ (Pamanku dari ayah)", "جَدِّيْ (Kakekku)", "أَخِيْ (Saudara laki-lakiku)", "أَبِيْ (Ayahku)"], 0, "عَمِّيْ artinya paman dari pihak ayah."],
    ["🧕 Bibi dari pihak ibu sedang menyiram bunga di taman.", "خَالَتِيْ تَسْقِي الْأَزْهَارَ.", "Apa arti kata خَالَتِيْ?", ["جَدَّتِيْ (Nenekku)", "خَالَتِيْ (Bibiku dari ibu)", "أُخْتِيْ (Saudara perempuanku)", "أُمِّيْ (Ibuku)"], 1, "خَالَتِيْ artinya bibi dari pihak ibu."],
    ["👨‍👩‍👧‍👦 Keluarga kami hidup rukun dan bahagia di rumah.", "أُسْرَتِيْ سَعِيْدَةٌ جِدًّا.", "Apa arti dari kata أُسْرَتِيْ?", ["مَدْرَسَتِيْ (Sekolahku)", "قَرْيَتِيْ (Desaku)", "أُسْرَتِيْ (Keluargaku)", "غُرْفَتِيْ (Kamarku)"], 2, "أُسْرَتِيْ artinya adalah keluargaku."],
    ["👶 Adik laki-laki kecilku sedang tidur nyenyak di kasur.", "أَخِي الصَّغِيْرُ نَائِمٌ عَلَى السَّرِيْرِ.", "Apa arti dari أَخِي الصَّغِيْرُ?", ["Adik laki-lakiku", "Kakak laki-lakiku", "Adik perempuanku", "Sepupu laki-lakiku"], 0, "أَخِي الصَّغِيْرُ artinya saudara laki-lakiku yang kecil (adik laki-laki)."]
  ]);

  // =========================================================================
  // SESI 6: Benda di Sekolah (Al-Adawat Al-Madrasiyyah)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi6"] = L([
    ["📚 Aku selalu membawa buku pelajaran ke sekolah setiap hari.", "هَذَا كِتَابٌ جَدِيْدٌ.", "Apa arti dari kata كِتَابٌ?", ["كِتَابٌ (Buku)", "قَلَمٌ (Pena)", "مِسْطَرَةٌ (Penggaris)", "مِمْحَاةٌ (Penghapus)"], 0, "كِتَابٌ artinya buku."],
    ["✏️ Murid itu menulis di buku tulis dengan pena.", "يَكْتُبُ التِّلْمِيْذُ بِالْقَلَمِ.", "Apa bahasa Arab dari pena/pulpen?", ["حَقِيْبَةٌ (Tas)", "قَلَمٌ (Pena)", "سَبُّوْرَةٌ (Papan tulis)", "كُرْسِيٌّ (Kursi)"], 1, "قَلَمٌ artinya pena atau pensil."],
    ["🎒 Rina memasukkan semua buku ke dalam tas sekolahnya.", "اَلْكُتُبُ فِي الْحَقِيْبَةِ.", "Apa arti dari kata الْحَقِيْبَةُ?", ["Meja", "Pintu", "Tas", "Jendela"], 2, "حَقِيْبَةٌ artinya adalah tas."],
    ["📏 Kita menggunakan penggaris untuk membuat garis lurus.", "هَذِهِ مِسْطَرَةٌ طَوِيْلَةٌ.", "Apa arti kata مِسْطَرَةٌ?", ["مِسْطَرَةٌ (Penggaris)", "مِمْحَاةٌ (Penghapus)", "كُرَّاسَةٌ (Buku tulis)", "مَقْلَمَةٌ (Kotak pensil)"], 0, "مِسْطَرَةٌ artinya penggaris."],
    ["🧽 Jika ada tulisan yang salah, kita hapus dengan penghapus.", "أَمْسَحُ الْخَطَأَ بِالْمِمْحَاةِ.", "Apa arti dari kata مِمْحَاةٌ?", ["Papan tulis", "Penghapus", "Kursi", "Lampu"], 1, "مِمْحَاةٌ artinya penghapus."],
    ["📋 Guru menulis pelajaran baru di atas papan tulis.", "يَكْتُبُ الْأُسْتَاذُ عَلَى السَّبُّوْرَةِ.", "Benda apakah السَّبُّوْرَةُ itu?", ["Lemari", "Jam dinding", "Papan tulis", "Buku"], 2, "سَبُّوْرَةٌ artinya papan tulis."],
    ["🪑 Setiap siswa duduk dengan rapi di atas kursi masing-masing.", "يَجْلِسُ التِّلْمِيْذُ عَلَى الْكُرْسِيِّ.", "Apa arti kata كُرْسِيٌّ?", ["كُرْسِيٌّ (Kursi)", "مَكْتَبٌ (Meja)", "بَابٌ (Pintu)", "نَافِذَةٌ (Jendela)"], 0, "كُرْسِيٌّ artinya kursi."],
    ["🪵 Aku meletakkan buku dan pensil di atas meja belajarku.", "الْقَلَمُ عَلَى الْمَكْتَبِ.", "Apa arti dari kata مَكْتَبٌ?", ["Papan tulis", "Meja", "Tas", "Peta"], 1, "مَكْتَبٌ artinya meja."],
    ["🖍️ Ada banyak alat tulis di dalam kotak pensilku.", "فِي الْمَقْلَمَةِ أَقْلَامٌ كَثِيْرَةٌ.", "Apa arti kata مَقْلَمَةٌ?", ["Penggaris", "Buku gambar", "Kotak pensil", "Tas"], 2, "مَقْلَمَةٌ artinya kotak pensil."],
    ["🚪 Sebelum masuk ke ruang kelas, ketuklah pintu terlebih dahulu.", "اِفْتَحْ بَابَ الْفَصْلِ!", "Apa arti dari kata بَابٌ?", ["بَابٌ (Pintu)", "نَافِذَةٌ (Jendela)", "جِدَارٌ (Dinding)", "سَقْفٌ (Atap)"], 0, "بَابٌ artinya pintu."]
  ]);

  // =========================================================================
  // SESI 7: Anggota Tubuh (A'dha'ul Jismi)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi7"] = L([
    ["👀 Kita menggunakan kedua mata untuk melihat keindahan alam.", "أَنْظُرُ بِالْعَيْنِ.", "Apa arti dari kata عَيْنٌ?", ["عَيْنٌ (Mata)", "أُذُنٌ (Telinga)", "أَنْفٌ (Hidung)", "فَمٌ (Mulut)"], 0, "عَيْنٌ artinya mata."],
    ["👂 Kita menggunakan telinga untuk mendengar suara guru.", "أَسْمَعُ بِالْأُذُنِ.", "Anggota tubuh apakah أُذُنٌ?", ["Tangan", "Telinga", "Kaki", "Kepala"], 1, "أُذُنٌ artinya telinga."],
    ["👃 Kita mencium harumnya bunga menggunakan hidung.", "أَشُمُّ بِالْأَنْفِ.", "Apa arti dari kata أَنْفٌ?", ["Mulut", "Gigi", "Hidung", "Rambut"], 2, "أَنْفٌ artinya hidung."],
    ["👄 Mulut digunakan untuk berbicara baik dan makan.", "آكُلُ بِالْفَمِ.", "Apa arti kata فَمٌ?", ["فَمٌ (Mulut)", "يَدٌ (Tangan)", "رِجْلٌ (Kaki)", "رَأْسٌ (Kepala)"], 0, "فَمٌ artinya mulut."],
    ["✋ Tangan kanan digunakan untuk makan dan menulis.", "أَكْتُبُ بِالْيَدِ الْيُمْنَى.", "Apa arti dari kata يَدٌ?", ["Kaki", "Tangan", "Perut", "Punggung"], 1, "يَدٌ artinya tangan."],
    ["🦶 Kita berjalan dan berlari menggunakan kedua kaki.", "أَمْشِيْ بِالرِّجْلِ.", "Anggota tubuh apakah رِجْلٌ?", ["Tangan", "Jari", "Kaki", "Leher"], 2, "رِجْلٌ artinya kaki."],
    ["🧠 Kepala berada di bagian paling atas tubuh kita.", "هَذَا رَأْسِيْ.", "Apa arti dari kata رَأْسٌ?", ["رَأْسٌ (Kepala)", "شَعْرٌ (Rambut)", "وَجْهٌ (Wajah)", "صَدْرٌ (Dada)"], 0, "رَأْسٌ artinya kepala."],
    ["😁 Kita harus rajin menyikat gigi agar sehat dan bersih.", "أُنَظِّفُ أَسْنَانِيْ بِالْفُرْشَاةِ.", "Apa arti kata أَسْنَانٌ?", ["Lidah", "Gigi", "Bibir", "Pipi"], 1, "أَسْنَانٌ adalah jamak dari سِنٌّ yang artinya gigi."],
    ["💇 Rambut di kepalaku berwarna hitam dan rapi.", "شَعْرِيْ أَسْوَدُ وَنَظِيْفٌ.", "Apa arti dari kata شَعْرٌ?", ["Mata", "Telinga", "Rambut", "Tangan"], 2, "شَعْرٌ artinya rambut."],
    ["😊 Wajahnya terlihat sangat ceria saat mendapat nilai bagus.", "وَجْهُهُ مُبْتَسِمٌ.", "Apa arti dari kata وَجْهٌ?", ["وَجْهٌ (Wajah)", "بَطْنٌ (Perut)", "ظَهْرٌ (Punggung)", "رَقَبَةٌ (Leher)"], 0, "وَجْهٌ artinya wajah atau muka."]
  ]);

  // =========================================================================
  // SESI 8: Hewan (Al-Hayawanat)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi8"] = L([
    ["🐱 Kucing peliharaan itu sangat lucu dan suka minum susu.", "هَذَا قِطٌّ لَطِيْفٌ.", "Hewan apakah قِطٌّ?", ["قِطٌّ (Kucing)", "كَلْبٌ (Anjing)", "فَأْرٌ (Tikus)", "أَرْنَبٌ (Kelinci)"], 0, "قِطٌّ artinya kucing."],
    ["🦁 Singa dikenal sebagai raja hutan yang gagah.", "الْأَسَدُ مَلِكُ الْغَابَةِ.", "Apa arti kata أَسَدٌ?", ["Gajah", "Singa", "Harimau", "Beruang"], 1, "أَسَدٌ artinya singa."],
    ["🐘 Gajah memiliki tubuh yang sangat besar dan belalai panjang.", "الْفِيْلُ حَيَوَانٌ كَبِيْرٌ.", "Hewan apakah فِيْلٌ?", ["Jerapah", "Kuda", "Gajah", "Unta"], 2, "فِيْلٌ artinya gajah."],
    ["🐇 Kelinci suka melompat dan makan wortel segar.", "يَأْكُلُ الْأَرْنَبُ الْجَزَرَ.", "Apa arti kata أَرْنَبٌ?", ["أَرْنَبٌ (Kelinci)", "دَجَاجَةٌ (Ayam)", "بَطَّةٌ (Bebek)", "سَمَكَةٌ (Ikan)"], 0, "أَرْنَبٌ artinya kelinci."],
    ["🐟 Ikan hidup dan berenang bebas di dalam air.", "السَّمَكَةُ تَسْبَحُ فِي الْمَاءِ.", "Hewan apakah سَمَكَةٌ?", ["Burung", "Ikan", "Kucing", "Sapi"], 1, "سَمَكَةٌ artinya ikan."],
    ["🐦 Burung terbang tinggi di langit menggunakan sayapnya.", "يَطِيْرُ الطَّائِرُ فِي السَّمَاءِ.", "Apa arti dari kata طَائِرٌ?", ["Semut", "Lebah", "Burung", "Kupu-kupu"], 2, "طَائِرٌ artinya burung."],
    ["🐄 Sapi menghasilkan susu yang sehat untuk kita minum.", "الْبَقَرَةُ تُعْطِيْنَا الْحَلِيْبَ.", "Hewan apakah بَقَرَةٌ?", ["بَقَرَةٌ (Sapi)", "غَنَمٌ (Kambing)", "حِصَانٌ (Kuda)", "جَمَلٌ (Unta)"], 0, "بَقَرَةٌ artinya sapi."],
    ["🐐 Kambing itu sedang makan rumput hijau di padang.", "الْغَنَمُ يَأْكُلُ الْعُشْبَ.", "Apa arti kata غَنَمٌ?", ["Sapi", "Kambing", "Kelinci", "Ayam"], 1, "غَنَمٌ artinya kambing."],
    ["🐎 Kuda dapat berlari dengan sangat cepat di lapangan.", "الْحِصَانُ يَجْرِيْ بِسُرْعَةٍ.", "Hewan apakah حِصَانٌ?", ["Unta", "Gajah", "Kuda", "Singa"], 2, "حِصَانٌ artinya kuda."],
    ["🐓 Ayam betina itu bertelur setiap pagi di kandang.", "الدَّجَاجَةُ تَبِيْضُ فِي الْقَفَصِ.", "Apa arti dari kata دَجَاجَةٌ?", ["دَجَاجَةٌ (Ayam)", "بَطَّةٌ (Bebek)", "قِطٌّ (Kucing)", "أَسَدٌ (Singa)"], 0, "دَجَاجَةٌ artinya ayam betina."]
  ]);

  // =========================================================================
  // SESI 9: Buah-buahan (Al-Fawakih)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi9"] = L([
    ["🍎 Apel merah ini rasanya manis dan sangat segar.", "التُّفَّاحُ لَذِيْذٌ وَمُفِيْدٌ.", "Buah apakah تُفَّاحٌ?", ["تُفَّاحٌ (Apel)", "مَوْزٌ (Pisang)", "بُرْتُقَالٌ (Jeruk)", "عِنَبٌ (Anggur)"], 0, "تُفَّاحٌ artinya buah apel."],
    ["🍌 Monyet sangat suka makan buah pisang kuning.", "هَذَا مَوْزٌ أَصْفَرُ.", "Apa arti kata مَوْزٌ?", ["Mangga", "Pisang", "Semangka", "Melon"], 1, "مَوْزٌ artinya buah pisang."],
    ["🍊 Jeruk mengandung banyak vitamin C yang baik untuk tubuh.", "أَشْرَبُ عَصِيْرَ الْبُرْتُقَالِ.", "Buah apakah بُرْتُقَالٌ?", ["Apel", "Nanas", "Jeruk", "Stroberi"], 2, "بُرْتُقَالٌ artinya buah jeruk."],
    ["🍇 Anggur memiliki buah kecil-kecil yang manis.", "أُحِبُّ الْعِنَبَ الْبَنَفْسَجِيَّ.", "Apa arti dari kata عِنَبٌ?", ["عِنَبٌ (Anggur)", "تَمْرٌ (Kurma)", "بِطِّيْخٌ (Semangka)", "مَانْجُو (Mangga)"], 0, "عِنَبٌ artinya buah anggur."],
    ["🍉 Buah semangka sangat cocok dimakan saat cuaca panas.", "الْبِطِّيْخُ كَبِيْرٌ وَأَحْمَرُ مِنْ الدَّاخِلِ.", "Buah apakah بِطِّيْخٌ?", ["Melon", "Semangka", "Nanas", "Jambu"], 1, "بِطِّيْخٌ artinya buah semangka."],
    ["🥭 Buah mangga matang berwarna kuning dan rasanya manis.", "هَذِهِ مَانْجُو حُلْوَةٌ.", "Apa arti kata مَانْجُو?", ["Pepaya", "Alpukat", "Mangga", "Apel"], 2, "مَانْجُو artinya buah mangga."],
    ["🌴 Kurma adalah buah yang sering dimakan saat bulan Ramadan.", "آكُلُ التَّمْرَ عِنْدَ الْإِفْطَارِ.", "Buah apakah تَمْرٌ?", ["تَمْرٌ (Kurma)", "عِنَبٌ (Anggur)", "مَوْزٌ (Pisang)", "أَنَانَاسٌ (Nanas)"], 0, "تَمْرٌ artinya buah kurma."],
    ["🍍 Nanas memiliki kulit yang kasar dan rasa yang segar.", "هَذَا أَنَانَاسٌ طَازَجٌ.", "Apa arti dari kata أَنَانَاسٌ?", ["Semangka", "Nanas", "Jeruk", "Mangga"], 1, "أَنَانَاسٌ artinya buah nanas."],
    ["🍓 Buah stroberi berwarna merah dan memiliki bintik-bintik kecil.", "أُحِبُّ الْفَرَاوِلَةَ.", "Buah apakah فَرَاوِلَةٌ?", ["Anggur", "Apel", "Stroberi", "Kurma"], 2, "فَرَاوِلَةٌ artinya buah stroberi."],
    ["🍈 Buah melon berwarna hijau muda dan rasanya menyegarkan.", "الشَّمَّامُ لَذِيْذٌ جِدًّا.", "Apa arti dari kata شَمَّامٌ?", ["شَمَّامٌ (Melon)", "بِطِّيْخٌ (Semangka)", "تُفَّاحٌ (Apel)", "مَوْزٌ (Pisang)"], 0, "شَمَّامٌ artinya buah melon."]
  ]);

  // =========================================================================
  // SESI 10: Alat Transportasi (Wasa'ilun Naqli)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi10"] = L([
    ["🚗 Ayah mengendarai mobil pergi ke kantor setiap pagi.", "يَذْهَبُ أَبِيْ بِالسَّيَّارَةِ.", "Alat transportasi apakah سَيَّارَةٌ?", ["سَيَّارَةٌ (Mobil)", "حَافِلَةٌ (Bus)", "دَرَّاجَةٌ (Sepeda)", "قِطَارٌ (Kereta api)"], 0, "سَيَّارَةٌ artinya mobil."],
    ["🚌 Para siswa naik bus sekolah bersama-sama.", "يَرْكَبُ التَّلَامِيْذُ الْحَافِلَةَ.", "Apa arti dari kata حَافِلَةٌ?", ["Pesawat", "Bus", "Kapal", "Mobil"], 1, "حَافِلَةٌ artinya bus."],
    ["🚲 Adik bermain sepeda di halaman rumah setiap sore.", "يَرْكَبُ أَخِي الدَّرَّاجَةَ.", "Alat transportasi apakah دَرَّاجَةٌ?", ["Motor", "Kereta", "Sepeda", "Perahu"], 2, "دَرَّاجَةٌ artinya sepeda."],
    ["✈️ Pesawat terbang melaju cepat di atas awan.", "الطَّائِرَةُ تَطِيْرُ فِي السَّمَاءِ.", "Apa arti dari kata طَائِرَةٌ?", ["طَائِرَةٌ (Pesawat terbang)", "سَفِيْنَةٌ (Kapal laut)", "سَيَّارَةٌ (Mobil)", "قِطَارٌ (Kereta api)"], 0, "طَائِرَةٌ artinya pesawat terbang."],
    ["🚢 Kapal laut besar berlayar di tengah samudra luas.", "السَّفِيْنَةُ تَسِيْرُ عَلَى الْبَحْرِ.", "Alat transportasi apakah سَفِيْنَةٌ?", ["Bus", "Kapal laut", "Sepeda", "Kereta"], 1, "سَفِيْنَةٌ artinya kapal laut."],
    ["🚆 Kereta api berjalan panjang di atas rel besi.", "يَسِيْرُ الْقِطَارُ عَلَى السِّكَّةِ.", "Apa arti dari kata قِطَارٌ?", ["Mobil", "Pesawat", "Kereta api", "Truk"], 2, "قِطَارٌ artinya kereta api."],
    ["🏍️ Kakak mengendarai sepeda motor dengan memakai helm.", "يَرْكَبُ أَخِي الدَّرَّاجَةَ النَّارِيَّةَ.", "Alat transportasi apakah الدَّرَّاجَةُ النَّارِيَّةُ?", ["الدَّرَّاجَةُ النَّارِيَّةُ (Sepeda motor)", "الدَّرَّاجَةُ (Sepeda)", "السَّيَّارَةُ (Mobil)", "الْحَافِلَةُ (Bus)"], 0, "الدَّرَّاجَةُ النَّارِيَّةُ artinya sepeda motor."],
    ["🚚 Truk besar itu mengangkut banyak buah-buahan ke pasar.", "الشَّاحِنَةُ تَحْمِلُ الْبَضَائِعَ.", "Apa arti dari kata شَاحِنَةٌ?", ["Taksi", "Truk", "Ambulans", "Kereta"], 1, "شَاحِنَةٌ artinya truk."],
    ["🚑 Mobil ambulans membunyikan sirine saat membawa pasien.", "سَيَّارَةُ الْإِسْعَافِ سَرِيْعَةٌ.", "Kendaraan apakah سَيَّارَةُ الْإِسْعَافِ?", ["Mobil polisi", "Pemadam kebakaran", "Mobil ambulans", "Mobil taksi"], 2, "سَيَّارَةُ الْإِسْعَافِ artinya mobil ambulans."],
    ["🚤 Perahu kecil itu digunakan nelayan untuk mencari ikan.", "الْقَارِبُ صَغِيْرٌ جِدًّا.", "Apa arti dari kata قَارِبٌ?", ["قَارِبٌ (Perahu)", "طَائِرَةٌ (Pesawat)", "قِطَارٌ (Kereta)", "حَافِلَةٌ (Bus)"], 0, "قَارِبٌ artinya perahu."]
  ]);

  // =========================================================================
  // SESI 11: Pakaian (Al-Malabis)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi11"] = L([
    ["👕 Ayah memakai kemeja putih yang rapi ke kantor.", "يَلْبَسُ أَبِيْ قَمِيْصًا أَبْيَضَ.", "Pakaian apakah قَمِيْصٌ?", ["قَمِيْصٌ (Kemeja)", "سِرْوَالٌ (Celana)", "فُسْتَانٌ (Gaun)", "جَوْرَبٌ (Kaos kaki)"], 0, "قَمِيْصٌ artinya kemeja."],
    ["👖 Murid laki-laki itu memakai celana panjang berwarna merah.", "هَذَا سِرْوَالٌ أَحْمَرُ.", "Apa arti dari kata سِرْوَالٌ?", ["Baju", "Celana", "Topi", "Sepatu"], 1, "سِرْوَالٌ artinya celana."],
    ["👗 Fatimah mengenakan gaun baru pada hari raya.", "تَلْبَسُ فَاطِمَةُ فُسْتَانًا جَدِيْدًا.", "Pakaian apakah فُسْتَانٌ?", ["Kerudung", "Sepatu", "Gaun", "Jaket"], 2, "فُسْتَانٌ artinya gaun atau baju terusan."],
    ["👟 Aku memakai sepatu bersih saat berangkat ke sekolah.", "هَذَا حِذَاءٌ نَظِيْفٌ.", "Apa arti dari kata حِذَاءٌ?", ["حِذَاءٌ (Sepatu)", "جَوْرَبٌ (Kaos kaki)", "قُبَّعَةٌ (Topi)", "حِزَامٌ (Ikat pinggang)"], 0, "حِذَاءٌ artinya sepatu."],
    ["🧦 Jangan lupa memakai kaos kaki sebelum memakai sepatu.", "أَلْبَسُ الْجَوْرَبَ قَبْلَ الْحِذَاءِ.", "Apa arti dari kata جَوْرَبٌ?", ["Sepatu", "Kaos kaki", "Celana", "Kemeja"], 1, "جَوْرَبٌ artinya kaos kaki."],
    ["🧢 Saat cuaca panas, aku memakai topi agar tidak kepanasan.", "الْقُبَّعَةُ تَحْمِي الرَّأْسَ.", "Benda apakah قُبَّعَةٌ?", ["Kerudung", "Kacamata", "Topi", "Dasi"], 2, "قُبَّعَةٌ artinya topi."],
    ["🧕 Aisyah selalu memakai kerudung yang rapi ke sekolah.", "تَلْبَسُ عَائِشَةُ الْخِمَارَ.", "Apa arti dari kata خِمَارٌ?", ["خِمَارٌ (Kerudung / Hijab)", "فُسْتَانٌ (Gaun)", "تَنُّوْرَةٌ (Rok)", "قَمِيْصٌ (Kemeja)"], 0, "خِمَارٌ artinya kerudung atau hijab."],
    ["🧥 Pakailah jaket agar badanmu tetap hangat saat hujan.", "أَلْبَسُ الْمِعْطَفَ فِي الْمَطَرِ.", "Pakaian apakah مِعْطَفٌ?", ["Kaos", "Jaket / Mantel", "Celana", "Topi"], 1, "مِعْطَفٌ artinya jaket atau mantel."],
    ["👗 Rok seragam sekolah siswi itu berwarna merah.", "هَذِهِ تَنُّوْرَةٌ حَمْرَاءُ.", "Apa arti dari kata تَنُّوْرَةٌ?", ["Gaun", "Kemeja", "Rok", "Sepatu"], 2, "تَنُّوْرَةٌ artinya rok."],
    ["👔 Paman memakai dasi hitam bersama kemeja putihnya.", "يَلْبَسُ عَمِّيْ رَبْطَةَ عُنُقٍ.", "Benda apakah رَبْطَةُ عُنُقٍ?", ["رَبْطَةُ عُنُقٍ (Dasi)", "حِزَامٌ (Ikat pinggang)", "سَاعَةٌ (Jam tangan)", "خَاتَمٌ (Cincin)"], 0, "رَبْطَةُ عُنُقٍ artinya dasi."]
  ]);

  // =========================================================================
  // SESI 12: Peralatan Rumah Tangga (Al-Adawat Al-Manziliyyah)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi12"] = L([
    ["🛏️ Aku tidur nyenyak di atas kasur atau tempat tidurku.", "أَنَامُ عَلَى السَّرِيْرِ.", "Benda apakah سَرِيْرٌ?", ["سَرِيْرٌ (Tempat tidur)", "وِسَادَةٌ (Bantal)", "مِرْآةٌ (Cermin)", "سَاعَةٌ (Jam)"], 0, "سَرِيْرٌ artinya tempat tidur atau ranjang."],
    ["📺 Keluarga kami berkumpul di ruang tamu menonton televisi.", "نُشَاهِدُ التِّلْفَازَ مَعًا.", "Apa arti dari kata تِلْفَازٌ?", ["Radio", "Televisi", "Telepon", "Lampu"], 1, "تِلْفَازٌ artinya televisi."],
    ["🧊 Ibu menyimpan buah dan susu dingin di dalam kulkas.", "اَلْفَوَاكِهُ فِي الثَّلَّاجَةِ.", "Benda apakah ثَلَّاجَةٌ?", ["Kompor", "Panci", "Kulkas", "Lemari"], 2, "ثَلَّاجَةٌ artinya kulkas atau lemari es."],
    ["🚪 Pakaian yang bersih disimpan rapi di dalam lemari.", "اَلْمَلَابِسُ فِي الْخِزَانَةِ.", "Apa arti dari kata خِزَانَةٌ?", ["خِزَانَةٌ (Lemari)", "مَكْتَبٌ (Meja)", "كُرْسِيٌّ (Kursi)", "سَرِيْرٌ (Kasur)"], 0, "خِزَانَةٌ artinya lemari."],
    ["💡 Nyalakan lampu agar kamar belajar menjadi terang.", "اِفْتَحِ الْمِصْبَاحَ!", "Benda apakah مِصْبَاحٌ?", ["Kipas angin", "Lampu", "Cermin", "Jam dinding"], 1, "مِصْبَاحٌ artinya lampu."],
    ["🥄 Kita makan nasi dan sup menggunakan sendok.", "آكُلُ الرُّزَّ بِالْمِلْعَقَةِ.", "Apa arti dari kata مِلْعَقَةٌ?", ["Garpu", "Piring", "Sendok", "Gelas"], 2, "مِلْعَقَةٌ artinya sendok."],
    ["🍽️ Ibu menata makanan lezat di atas piring bersih.", "الطَّعَامُ عَلَى الصَّحْنِ.", "Benda apakah صَحْنٌ?", ["صَحْنٌ (Piring)", "كُوْبٌ (Gelas)", "سِكِّيْنٌ (Pisau)", "قِدْرٌ (Panci)"], 0, "صَحْنٌ artinya piring."],
    ["🥛 Aku menuangkan air putih segar ke dalam gelas.", "الْمَاءُ فِي الْكُوْبِ.", "Apa arti dari kata كُوْبٌ?", ["Piring", "Gelas", "Sendok", "Teko"], 1, "كُوْبٌ artinya gelas atau cangkir."],
    ["🌀 Kipas angin berputar membuat ruangan terasa sejuk.", "الْمِرْوَحَةُ تَدُوْرُ بِسُرْعَةٍ.", "Benda apakah مِرْوَحَةٌ?", ["Lampu", "Televisi", "Kipas angin", "Jam"], 2, "مِرْوَحَةٌ artinya kipas angin."],
    ["⏰ Jam dinding menunjukkan pukul tujuh pagi.", "السَّاعَةُ عَلَى الْجِدَارِ.", "Apa arti dari kata سَاعَةٌ?", ["سَاعَةٌ (Jam)", "مِرْآةٌ (Cermin)", "صُوْرَةٌ (Foto)", "مِفْتَاحٌ (Kunci)"], 0, "سَاعَةٌ artinya jam."]
  ]);

  // =========================================================================
  // SESI 13: Profesi Sederhana (Al-Mihan)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi13"] = L([
    ["👨‍🏫 Pak guru mengajar pelajaran bahasa Arab dengan sabar.", "الْأُسْتَاذُ يُعَلِّمُ التَّلَامِيْذَ.", "Profesi apakah أُسْتَاذٌ?", ["أُسْتَاذٌ (Guru)", "طَبِيْبٌ (Dokter)", "فَلَّاحٌ (Petani)", "شُرْطِيٌّ (Polisi)"], 0, "أُسْتَاذٌ atau مُدَرِّسٌ artinya guru."],
    ["👨‍⚕️ Dokter memeriksa dan mengobati orang sakit di rumah sakit.", "يَعْمَلُ الطَّبِيْبُ فِي الْمُسْتَشْفَى.", "Apa arti dari kata طَبِيْبٌ?", ["Guru", "Dokter", "Pilot", "Nelayan"], 1, "طَبِيْبٌ artinya dokter."],
    ["👨‍🌾 Petani menanam padi setiap hari di sawah.", "يَذْهَبُ الْفَلَّاحُ إِلَى الْمَزْرَعَةِ.", "Profesi apakah فَلَّاحٌ?", ["Pedagang", "Sopir", "Petani", "Tukang kayu"], 2, "فَلَّاحٌ artinya petani."],
    ["👮 Polisi membantu mengatur lalu lintas di jalan raya.", "الشُّرْطِيُّ يُنَظِّمُ الْمُرُوْرَ.", "Apa arti dari kata شُرْطِيٌّ?", ["شُرْطِيٌّ (Polisi)", "جُنْدِيٌّ (Tentara)", "طَيَّارٌ (Pilot)", "سَائِقٌ (Sopir)"], 0, "شُرْطِيٌّ artinya polisi."],
    ["👨‍✈️ Pilot mengemudikan pesawat terbang di udara.", "الطَّيَّارُ يَقُوْدُ الطَّائِرَةَ.", "Profesi apakah طَيَّارٌ?", ["Nahkoda", "Pilot", "Dokter", "Guru"], 1, "طَيَّارٌ artinya pilot."],
    ["👨‍💼 Pedagang menjual berbagai barang di pasar.", "يَعْمَلُ التَّاجِرُ فِي السُّوْقِ.", "Apa arti dari kata تَاجِرٌ?", ["Petani", "Nelayan", "Pedagang", "Polisi"], 2, "تَاجِرٌ artinya pedagang."],
    ["👨‍🍳 Koki memasak makanan yang enak di dapur restoran.", "الطَّبَّاخُ يَطْبُخُ الطَّعَامَ.", "Profesi apakah طَبَّاخٌ?", ["طَبَّاخٌ (Koki / Juru masak)", "خَبَّازٌ (Tukang roti)", "بَائِعٌ (Penjual)", "نَجَّارٌ (Tukang kayu)"], 0, "طَبَّاخٌ artinya koki atau juru masak."],
    ["👷 Insinyur merancang gedung dan jembatan yang kokoh.", "هَذَا مُهَنْدِسٌ مَاهِرٌ.", "Apa arti dari kata مُهَنْدِسٌ?", ["Dokter", "Insinyur / Arsitek", "Pilot", "Guru"], 1, "مُهَنْدِسٌ artinya insinyur."],
    ["🎣 Nelayan pergi ke laut setiap malam untuk menangkap ikan.", "الصَّيَّادُ يَصْطَادُ السَّمَكَ.", "Profesi apakah صَيَّادٌ?", ["Petani", "Pedagang", "Nelayan", "Sopir"], 2, "صَيَّادٌ artinya nelayan."],
    ["🚌 Sopir mengemudikan bus dengan hati-hati di jalan.", "السَّائِقُ يَقُوْدُ الْحَافِلَةَ.", "Apa arti dari kata سَائِقٌ?", ["سَائِقٌ (Sopir)", "طَيَّارٌ (Pilot)", "شُرْطِيٌّ (Polisi)", "فَلَّاحٌ (Petani)"], 0, "سَائِقٌ artinya sopir atau pengemudi."]
  ]);

  // =========================================================================
  // SESI 14: Nama-nama Hari (Ayyamul Usbu')
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi14"] = L([
    ["📅 Hari Senin adalah awal masuk sekolah setiap pekan.", "يَوْمُ الْإِثْنَيْنِ أَوَّلُ أَيَّامِ الدِّرَاسَةِ.", "Hari apakah يَوْمُ الْإِثْنَيْنِ?", ["يَوْمُ الْإِثْنَيْنِ (Hari Senin)", "يَوْمُ الثُّلَاثَاءِ (Hari Selasa)", "يَوْمُ الْأَرْبِعَاءِ (Hari Rabu)", "يَوْمُ الْخَمِيْسِ (Hari Kamis)"], 0, "يَوْمُ الْإِثْنَيْنِ artinya hari Senin."],
    ["📅 Setelah hari Senin, kita memasuki hari Selasa.", "غَدًا يَوْمُ الثُّلَاثَاءِ.", "Apa arti dari يَوْمُ الثُّلَاثَاءِ?", ["Hari Senin", "Hari Selasa", "Hari Jumat", "Hari Sabtu"], 1, "يَوْمُ الثُّلَاثَاءِ artinya hari Selasa."],
    ["📅 Hari Rabu berada di tengah-tengah minggu.", "الْيَوْمُ يَوْمُ الْأَرْبِعَاءِ.", "Hari apakah يَوْمُ الْأَرْبِعَاءِ?", ["Hari Minggu", "Hari Kamis", "Hari Rabu", "Hari Sabtu"], 2, "يَوْمُ الْأَرْبِعَاءِ artinya hari Rabu."],
    ["📅 Besok hari Kamis, kami ada pelajaran olahraga.", "فِي يَوْمِ الْخَمِيْسِ دَرْسُ الرِّيَاضَةِ.", "Apa arti dari يَوْمُ الْخَمِيْسِ?", ["يَوْمُ الْخَمِيْسِ (Hari Kamis)", "يَوْمُ الْجُمُعَةِ (Hari Jumat)", "يَوْمُ السَّبْتِ (Hari Sabtu)", "يَوْمُ الْأَحَدِ (Hari Ahad)"], 0, "يَوْمُ الْخَمِيْسِ artinya hari Kamis."],
    ["🕌 Umat Islam melaksanakan salat Jumat pada hari Jumat.", "يَوْمُ الْجُمُعَةِ يَوْمٌ مُبَارَكٌ.", "Hari apakah يَوْمُ الْجُمُعَةِ?", ["Hari Sabtu", "Hari Jumat", "Hari Minggu", "Hari Senin"], 1, "يَوْمُ الْجُمُعَةِ artinya hari Jumat."],
    ["🏖️ Pada hari Sabtu, banyak anak membantu orang tua di rumah.", "أُسَاعِدُ أُمِّيْ يَوْمَ السَّبْتِ.", "Apa arti dari يَوْمُ السَّبْتِ?", ["Hari Jumat", "Hari Minggu", "Hari Sabtu", "Hari Selasa"], 2, "يَوْمُ السَّبْتِ artinya hari Sabtu."],
    ["☀️ Hari Ahad atau Minggu adalah hari libur sekolah.", "يَوْمُ الْأَحَدِ يَوْمُ الْعُطْلَةِ.", "Hari apakah يَوْمُ الْأَحَدِ?", ["يَوْمُ الْأَحَدِ (Hari Ahad / Minggu)", "يَوْمُ الْإِثْنَيْنِ (Hari Senin)", "يَوْمُ السَّبْتِ (Hari Sabtu)", "يَوْمُ الْجُمُعَةِ (Hari Jumat)"], 0, "يَوْمُ الْأَحَدِ artinya hari Ahad atau Minggu."],
    ["🗓️ Hari ini hari Jumat, maka besok adalah hari apa?", "إِذَا كَانَ الْيَوْمُ الْجُمُعَةَ، فَغَدًا يَوْمُ ...", "Lengkapi kalimat tersebut dengan nama hari yang benar!", ["يَوْمُ الْخَمِيْسِ (Hari Kamis)", "يَوْمُ السَّبْتِ (Hari Sabtu)", "يَوْمُ الْأَحَدِ (Hari Ahad)", "يَوْمُ الْإِثْنَيْنِ (Hari Senin)"], 1, "Setelah hari Jumat (الْجُمُعَةُ) adalah hari Sabtu (السَّبْتُ)."],
    ["🗓️ Kemarin hari Minggu, maka hari ini adalah hari apa?", "أَمْسِ يَوْمُ الْأَحَدِ، فَالْيَوْمُ يَوْمُ ...", "Lengkapi kalimat dengan hari setelah Ahad!", ["يَوْمُ السَّبْتِ (Hari Sabtu)", "يَوْمُ الثُّلَاثَاءِ (Hari Selasa)", "يَوْمُ الْإِثْنَيْنِ (Hari Senin)", "يَوْمُ الْأَرْبِعَاءِ (Hari Rabu)"], 2, "Setelah hari Ahad (الْأَحَدُ) adalah hari Senin (الْإِثْنَيْنُ)."],
    ["📅 Dalam satu minggu terdapat tujuh hari.", "فِي الْأُسْبُوْعِ سَبْعَةُ أَيَّامٍ.", "Apa arti dari kata أُسْبُوْعٌ?", ["أُسْبُوْعٌ (Minggu / Pekan)", "شَهْرٌ (Bulan)", "سَنَةٌ (Tahun)", "يَوْمٌ (Hari)"], 0, "أُسْبُوْعٌ artinya satu minggu atau satu pekan."]
  ]);

  // =========================================================================
  // SESI 15: Kata Tunjuk (Isim Isyarah: Hadza / Hadzihi / Dzalika / Tilka)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi15"] = L([
    ["📖 Ahmad menunjuk sebuah buku yang ada di dekatnya.", "... كِتَابٌ جَدِيْدٌ.", "Kata tunjuk dekat mana yang tepat untuk kata كِتَابٌ (mudzakkar)?", ["هَذَا (Ini - lk)", "هَذِهِ (Ini - pr)", "تِلْكَ (Itu - pr)", "نَحْنُ (Kami)"], 0, "كِتَابٌ adalah kata benda laki-laki (tidak ada ta marbuthah), jadi memakai هَذَا."],
    ["🎒 Rina menunjuk tas sekolah yang dipegangnya.", "... حَقِيْبَةٌ جَمِيْلَةٌ.", "Kata tunjuk dekat mana yang tepat untuk حَقِيْبَةٌ (muannats)?", ["هَذَا (Ini - lk)", "هَذِهِ (Ini - pr)", "ذَلِكَ (Itu - lk)", "هُوَ (Dia - lk)"], 1, "حَقِيْبَةٌ berakhiran ta marbuthah (ة), jadi memakai هَذِهِ."],
    ["🏫 Sekolahku terletak agak jauh di ujung jalan.", "... مَدْرَسَةٌ كَبِيْرَةٌ.", "Kata tunjuk jauh mana yang tepat untuk مَدْرَسَةٌ?", ["هَذَا (Ini - lk)", "ذَلِكَ (Itu - lk)", "تِلْكَ (Itu - pr)", "أَنْتَ (Kamu - lk)"], 2, "مَدْرَسَةٌ adalah muannats (ada ة), jadi kata tunjuk jauhnya adalah تِلْكَ."],
    ["🕌 Di seberang jalan itu ada sebuah masjid yang besar.", "... مَسْجِدٌ كَبِيْرٌ.", "Kata tunjuk jauh mana yang tepat untuk مَسْجِدٌ?", ["ذَلِكَ (Itu - lk)", "تِلْكَ (Itu - pr)", "هَذِهِ (Ini - pr)", "هِيَ (Dia - pr)"], 0, "مَسْجِدٌ adalah mudzakkar, jadi kata tunjuk jauhnya adalah ذَلِكَ."],
    ["✏️ Aku memegang sebuah pensil di tanganku.", "... قَلَمٌ أَزْرَقُ.", "Pilih kata tunjuk 'ini' yang benar untuk قَلَمٌ!", ["هَذِهِ (Ini - pr)", "هَذَا (Ini - lk)", "تِلْكَ (Itu - pr)", "أَنَا (Saya)"], 1, "قَلَمٌ tidak berakhiran ta marbuthah, maka memakai هَذَا."],
    ["📏 Ini adalah penggaris panjang milik Fatimah.", "... مِسْطَرَةٌ طَوِيْلَةٌ.", "Pilih kata tunjuk 'ini' yang benar untuk مِسْطَرَةٌ!", ["هَذَا (Ini - lk)", "ذَلِكَ (Itu - lk)", "هَذِهِ (Ini - pr)", "هُوَ (Dia - lk)"], 2, "مِسْطَرَةٌ berakhiran ta marbuthah (ة), maka memakai هَذِهِ."],
    ["👨 Itu adalah ayahku yang sedang membaca koran.", "... أَبِيْ.", "Kata tunjuk jauh manakah yang cocok untuk أَبِيْ?", ["ذَلِكَ (Itu - lk)", "تِلْكَ (Itu - pr)", "هَذِهِ (Ini - pr)", "أَنْتِ (Kamu - pr)"], 0, "أَبِيْ (ayahku) adalah laki-laki, maka menggunakan ذَلِكَ."],
    ["👩 Itu adalah ibuku yang sedang memasak di dapur.", "... أُمِّيْ.", "Kata tunjuk jauh manakah yang cocok untuk أُمِّيْ?", ["ذَلِكَ (Itu - lk)", "تِلْكَ (Itu - pr)", "هَذَا (Ini - lk)", "هُوَ (Dia - lk)"], 1, "أُمِّيْ (ibuku) adalah perempuan, maka menggunakan تِلْكَ."],
    ["🪑 Di dekatku ada sebuah kursi kayu.", "... كُرْسِيٌّ.", "Pilih kata tunjuk dekat yang benar!", ["هَذِهِ (Ini - pr)", "تِلْكَ (Itu - pr)", "هَذَا (Ini - lk)", "هِيَ (Dia - pr)"], 2, "كُرْسِيٌّ adalah kata benda mudzakkar, jadi memakai هَذَا."],
    ["📋 Papan tulis itu terpasang di depan kelas.", "... سَبُّوْرَةٌ.", "Pilih kata tunjuk 'ini' yang tepat untuk سَبُّوْرَةٌ!", ["هَذِهِ (Ini - pr)", "هَذَا (Ini - lk)", "ذَلِكَ (Itu - lk)", "هُوَ (Dia - lk)"], 0, "سَبُّوْرَةٌ berakhiran ta marbuthah (ة), jadi memakai هَذِهِ."]
  ]);

  // =========================================================================
  // SESI 16: Kata Ganti (Dhamir: Ana, Anta, Anti, Huwa, Hiya)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi16"] = L([
    ["👦 Aku adalah seorang siswa kelas lima SD.", "... تِلْمِيْذٌ فِي الصَّفِّ الْخَامِسِ.", "Kata ganti 'saya/aku' dalam bahasa Arab adalah?", ["أَنَا (Saya)", "أَنْتَ (Kamu - lk)", "هُوَ (Dia - lk)", "هِيَ (Dia - pr)"], 0, "أَنَا artinya saya atau aku."],
    ["👨‍🏫 Kamu adalah seorang guru yang baik (ditujukan ke laki-laki).", "... مُدَرِّسٌ نَشِيْطٌ.", "Kata ganti 'kamu laki-laki' yang tepat adalah?", ["أَنْتِ (Kamu - pr)", "أَنْتَ (Kamu - lk)", "هِيَ (Dia - pr)", "أَنَا (Saya)"], 1, "أَنْتَ artinya kamu untuk laki-laki."],
    ["👧 Kamu adalah siswi yang rajin belajar (ditujukan ke perempuan).", "... تِلْمِيْذَةٌ مُجْتَهِدَةٌ.", "Kata ganti 'kamu perempuan' yang tepat adalah?", ["أَنْتَ (Kamu - lk)", "هُوَ (Dia - lk)", "أَنْتِ (Kamu - pr)", "أَنَا (Saya)"], 2, "أَنْتِ artinya kamu untuk perempuan."],
    ["👨‍⚕️ Dia adalah seorang dokter (laki-laki).", "... طَبِيْبٌ.", "Kata ganti 'dia laki-laki' yang tepat adalah?", ["هُوَ (Dia - lk)", "هِيَ (Dia - pr)", "أَنْتَ (Kamu - lk)", "أَنْتِ (Kamu - pr)"], 0, "هُوَ artinya dia untuk laki-laki."],
    ["👩‍⚕️ Dia adalah seorang perawat (perempuan).", "... مُمَرِّضَةٌ.", "Kata ganti 'dia perempuan' yang tepat adalah?", ["هُوَ (Dia - lk)", "هِيَ (Dia - pr)", "أَنْتَ (Kamu - lk)", "نَحْنُ (Kami)"], 1, "هِيَ artinya dia untuk perempuan."],
    ["👨‍👩‍👧‍👦 Kami semua adalah keluarga yang bahagia.", "... أُسْرَةٌ سَعِيْدَةٌ.", "Kata ganti 'kami / kita' dalam bahasa Arab adalah?", ["أَنَا (Saya)", "هُوَ (Dia - lk)", "نَحْنُ (Kami / Kita)", "هِيَ (Dia - pr)"], 2, "نَحْنُ artinya kami atau kita."],
    ["👦 Itu adalah Hasan. Dia temanku.", "ذَلِكَ حَسَنٌ، ... صَدِيْقِيْ.", "Kata ganti apa yang cocok untuk menggantikan Hasan?", ["هُوَ (Dia - lk)", "هِيَ (Dia - pr)", "أَنْتِ (Kamu - pr)", "نَحْنُ (Kami)"], 0, "Hasan adalah laki-laki, sehingga kata gantinya adalah هُوَ."],
    ["👧 Itu adalah Maryam. Dia adikku.", "تِلْكَ مَرْيَمُ، ... أُخْتِيْ.", "Kata ganti apa yang cocok untuk menggantikan Maryam?", ["هُوَ (Dia - lk)", "هِيَ (Dia - pr)", "أَنْتَ (Kamu - lk)", "أَنَا (Saya)"], 1, "Maryam adalah perempuan, sehingga kata gantinya adalah هِيَ."],
    ["❓ Aisyah bertanya kepada Ahmad: 'Apakah kamu suka membaca?'", "هَلْ ... تُحِبُّ الْقِرَاءَةَ يَا أَحْمَدُ؟", "Kata ganti 'kamu' yang tepat untuk Ahmad adalah?", ["أَنْتِ (Kamu - pr)", "هِيَ (Dia - pr)", "أَنْتَ (Kamu - lk)", "نَحْنُ (Kami)"], 2, "Karena berbicara langsung dengan Ahmad (lk), dipakai أَنْتَ."],
    ["❓ Umar bertanya kepada Fatimah: 'Apakah kamu siap?'", "هَلْ ... مُسْتَعِدَّةٌ يَا فَاطِمَةُ؟", "Kata ganti 'kamu' yang tepat untuk Fatimah adalah?", ["أَنْتِ (Kamu - pr)", "أَنْتَ (Kamu - lk)", "هُوَ (Dia - lk)", "نَحْنُ (Kami)"], 0, "Karena berbicara langsung dengan Fatimah (pr), dipakai أَنْتِ."]
  ]);

  // =========================================================================
  // SESI 17: Kata Tanya Dasar (Istifham)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi17"] = L([
    ["❓ Guru bertanya tentang nama sebuah benda di meja.", "... هَذَا؟ هَذَا كِتَابٌ.", "Kata tanya 'apa' untuk benda adalah?", ["مَا (Apa)", "مَنْ (Siapa)", "أَيْنَ (Di mana)", "مَتَى (Kapan)"], 0, "مَا digunakan untuk menanyakan benda, artinya 'apa'."],
    ["❓ Siswa baru bertanya tentang siapa laki-laki itu.", "... ذَلِكَ؟ ذَلِكَ الْأُسْتَاذُ.", "Kata tanya 'siapa' untuk orang adalah?", ["مَا (Apa)", "مَنْ (Siapa)", "كَمْ (Berapa)", "كَيْفَ (Bagaimana)"], 1, "مَنْ digunakan untuk menanyakan orang, artinya 'siapa'."],
    ["❓ Ibu mencari di mana letak buku tulis adik.", "... كُرَّاسَتِيْ؟ عَلَى الْمَكْتَبِ.", "Kata tanya 'di mana' dalam bahasa Arab adalah?", ["مَتَى (Kapan)", "كَمْ (Berapa)", "أَيْنَ (Di mana)", "مَنْ (Siapa)"], 2, "أَيْنَ artinya 'di mana' untuk menanyakan tempat."],
    ["❓ Temanmu menanyakan jumlah pensil di dalam tas.", "... قَلَمًا فِي الْحَقِيْبَةِ؟ خَمْسَةُ أَقْلَامٍ.", "Kata tanya 'berapa' dalam bahasa Arab adalah?", ["كَمْ (Berapa)", "مَا (Apa)", "أَيْنَ (Di mana)", "مَتَى (Kapan)"], 0, "كَمْ digunakan untuk menanyakan jumlah, artinya 'berapa'."],
    ["❓ Ali bertanya kapan jam masuk sekolah dimulai.", "... تَذْهَبُ إِلَى الْمَدْرَسَةِ؟ فِي السَّابِعَةِ.", "Kata tanya 'kapan' dalam bahasa Arab adalah?", ["مَنْ (Siapa)", "مَتَى (Kapan)", "كَيْفَ (Bagaimana)", "هَلْ (Apakah)"], 1, "مَتَى artinya 'kapan' untuk menanyakan waktu."],
    ["❓ Guru menanyakan kabar muridnya di pagi hari.", "... حَالُكَ يَا بُنَيَّ؟", "Kata tanya 'bagaimana' dalam bahasa Arab adalah?", ["أَيْنَ (Di mana)", "مَا (Apa)", "كَيْفَ (Bagaimana)", "كَمْ (Berapa)"], 2, "كَيْفَ artinya 'bagaimana'."],
    ["❓ Ibu memastikan apakah kamu sudah sarapan pagi.", "... أَنْتَ جَاهِزٌ؟ نَعَمْ، أَنَا جَاهِزٌ.", "Kata tanya yang dijawab dengan نَعَمْ (ya) atau لَا (tidak) adalah?", ["هَلْ (Apakah)", "مَنْ (Siapa)", "أَيْنَ (Di mana)", "مَتَى (Kapan)"], 0, "هَلْ artinya 'apakah', dijawab dengan ya (نَعَمْ) atau tidak (لَا)."],
    ["❓ Siapa nama gurumu di kelas 6?", "... اِسْمُ أُسْتَاذِكَ؟ اِسْمُهُ عُمَرُ.", "Kata tanya yang tepat untuk menanyakan nama adalah?", ["أَيْنَ (Di mana)", "مَا (Apa/Siapa)", "كَمْ (Berapa)", "مَتَى (Kapan)"], 1, "Untuk menanyakan nama selalu digunakan مَا (مَا اسْمُكَ / مَا اسْمُ أُسْتَاذِكَ)."],
    ["❓ Di mana rumahmu wahai Hasan?", "... بَيْتُكَ يَا حَسَنُ؟", "Kata tanya tempat yang benar adalah?", ["مَنْ (Siapa)", "مَتَى (Kapan)", "أَيْنَ (Di mana)", "كَمْ (Berapa)"], 2, "أَيْنَ artinya di mana."],
    ["❓ Mengapa kamu tersenyum hari ini?", "... تَبْتَسِمُ الْيَوْمَ؟ لِأَنِّيْ سَعِيْدٌ.", "Kata tanya 'mengapa' dalam bahasa Arab adalah?", ["لِمَاذَا (Mengapa)", "مَا (Apa)", "أَيْنَ (Di mana)", "مَتَى (Kapan)"], 0, "لِمَاذَا artinya mengapa atau kenapa."]
  ]);

  // =========================================================================
  // SESI 18: Kata Kerja Sehari-hari (Fi'il Mudhari')
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi18"] = L([
    ["📖 Setiap sore aku membaca buku cerita di kamar.", "أَنَا أَقْرَأُ الْكِتَابَ.", "Apa arti dari kata أَقْرَأُ?", ["أَقْرَأُ (Saya membaca)", "أَكْتُبُ (Saya menulis)", "أَشْرَبُ (Saya minum)", "آكُلُ (Saya makan)"], 0, "أَقْرَأُ artinya saya membaca."],
    ["✍️ Aku menulis pelajaran dengan rapi di buku tulis.", "أَنَا أَكْتُبُ الدَّرْسَ.", "Apa arti dari kata أَكْتُبُ?", ["Saya tidur", "Saya menulis", "Saya bermain", "Saya duduk"], 1, "أَكْتُبُ artinya saya menulis."],
    ["🍚 Aku makan nasi goreng buatan ibu di pagi hari.", "أَنَا آكُلُ الرُّزَّ.", "Apa arti dari kata آكُلُ?", ["Saya minum", "Saya membaca", "Saya makan", "Saya pergi"], 2, "آكُلُ artinya saya makan."],
    ["🥛 Aku minum segelas susu hangat sebelum tidur.", "أَنَا أَشْرَبُ الْحَلِيْبَ.", "Apa arti dari kata أَشْرَبُ?", ["أَشْرَبُ (Saya minum)", "آكُلُ (Saya makan)", "أَنَامُ (Saya tidur)", "أَجْلِسُ (Saya duduk)"], 0, "أَشْرَبُ artinya saya minum."],
    ["🚶 Setiap pagi aku pergi ke sekolah bersama teman.", "أَنَا أَذْهَبُ إِلَى الْمَدْرَسَةِ.", "Apa arti dari kata أَذْهَبُ?", ["Saya pulang", "Saya pergi", "Saya lari", "Saya berdiri"], 1, "أَذْهَبُ artinya saya pergi."],
    ["🪑 Aku duduk di kursi depan saat guru menjelaskan.", "أَنَا أَجْلِسُ عَلَى الْكُرْسِيِّ.", "Apa arti dari kata أَجْلِسُ?", ["Saya berdiri", "Saya tidur", "Saya duduk", "Saya makan"], 2, "أَجْلِسُ artinya saya duduk."],
    ["😴 Pada malam hari aku tidur lebih awal agar tidak terlambat.", "أَنَا أَنَامُ مُبَكِّرًا.", "Apa arti dari kata أَنَامُ?", ["أَنَامُ (Saya tidur)", "أَسْتَيْقِظُ (Saya bangun)", "أَلْعَبُ (Saya bermain)", "أَقْرَأُ (Saya membaca)"], 0, "أَنَامُ artinya saya tidur."],
    ["⚽ Di sore hari aku bermain bola di lapangan.", "أَنَا أَلْعَبُ كُرَةَ الْقَدَمِ.", "Apa arti dari kata أَلْعَبُ?", ["Saya belajar", "Saya bermain", "Saya mandi", "Saya makan"], 1, "أَلْعَبُ artinya saya bermain."],
    ["🏠 Setelah bel berbunyi, aku pulang ke rumah.", "أَنَا أَرْجِعُ إِلَى الْبَيْتِ.", "Apa arti dari kata أَرْجِعُ?", ["Saya pergi", "Saya tidur", "Saya pulang / kembali", "Saya duduk"], 2, "أَرْجِعُ artinya saya pulang atau kembali."],
    ["🌅 Aku bangun pagi sebelum azan Subuh berkumandang.", "أَنَا أَسْتَيْقِظُ صَبَاحًا.", "Apa arti dari kata أَسْتَيْقِظُ?", ["أَسْتَيْقِظُ (Saya bangun)", "أَنَامُ (Saya tidur)", "أَشْرَبُ (Saya minum)", "أَكْتُبُ (Saya menulis)"], 0, "أَسْتَيْقِظُ artinya saya bangun."]
  ]);

  // =========================================================================
  // SESI 19: Kata Sifat Sederhana (As-Shifah)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi19"] = L([
    ["🐘 Gajah itu memiliki badan yang sangat besar.", "الْفِيْلُ حَيَوَانٌ كَبِيْرٌ.", "Apa arti dari kata كَبِيْرٌ?", ["كَبِيْرٌ (Besar)", "صَغِيْرٌ (Kecil)", "طَوِيْلٌ (Panjang)", "قَصِيْرٌ (Pendek)"], 0, "كَبِيْرٌ artinya besar."],
    ["🐜 Semut adalah hewan yang berukuran kecil.", "النَّمْلَةُ صَغِيْرَةٌ.", "Apa arti dari kata صَغِيْرَةٌ?", ["Besar", "Kecil", "Berat", "Ringan"], 1, "صَغِيْرٌ / صَغِيْرَةٌ artinya kecil."],
    ["✨ Kelas kami sangat bersih dan nyaman untuk belajar.", "فَصْلُنَا نَظِيْفٌ جِدًّا.", "Apa arti dari kata نَظِيْفٌ?", ["Kotor", "Lama", "Bersih", "Jauh"], 2, "نَظِيْفٌ artinya bersih."],
    ["📚 Aku membeli sebuah buku cerita yang baru.", "هَذَا كِتَابٌ جَدِيْدٌ.", "Apa arti dari kata جَدِيْدٌ?", ["جَدِيْدٌ (Baru)", "قَدِيْمٌ (Lama)", "جَمِيْلٌ (Indah)", "سَهْلٌ (Mudah)"], 0, "جَدِيْدٌ artinya baru."],
    ["🌸 Taman bunga di sekolah tampak sangat indah.", "الْحَدِيْقَةُ جَمِيْلَةٌ.", "Apa arti dari kata جَمِيْلَةٌ?", ["Jelek", "Indah / Cantik", "Tinggi", "Kecil"], 1, "جَمِيْلٌ / جَمِيْلَةٌ artinya indah atau cantik."],
    ["📏 Penggaris ini panjang sekali.", "هَذِهِ مِسْطَرَةٌ طَوِيْلَةٌ.", "Apa arti dari kata طَوِيْلَةٌ?", ["Pendek", "Kecil", "Panjang", "Besar"], 2, "طَوِيْلٌ / طَوِيْلَةٌ artinya panjang atau tinggi."],
    ["🐆 Harimau berlari dengan sangat cepat.", "النَّمِرُ سَرِيْعٌ جِدًّا.", "Apa arti dari kata سَرِيْعٌ?", ["سَرِيْعٌ (Cepat)", "بَطِيْءٌ (Lambat)", "ثَقِيْلٌ (Berat)", "خَفِيْفٌ (Ringan)"], 0, "سَرِيْعٌ artinya cepat."],
    ["📝 Soal ujian bahasa Arab hari ini terasa mudah.", "هَذَا السُّؤَالُ سَهْلٌ.", "Apa arti dari kata سَهْلٌ?", ["Sulit", "Mudah", "Panjang", "Lama"], 1, "سَهْلٌ artinya mudah."],
    ["😊 Siswa itu sangat rajin belajar setiap hari.", "هَذَا التِّلْمِيْذُ نَشِيْطٌ.", "Apa arti dari kata نَشِيْطٌ?", ["Malas", "Sedih", "Rajin / Semangat", "Marah"], 2, "نَشِيْطٌ artinya rajin atau semangat."],
    ["🎉 Kami merasa sangat gembira saat pergi berwisata.", "نَحْنُ سُعَدَاءُ الْيَوْمَ.", "Apa arti dari kata سُعَدَاءُ?", ["سُعَدَاءُ (Gembira / Bahagia)", "نَائِمٌ (Tidur)", "جَائِعٌ (Lapar)", "مَرِيْضٌ (Sakit)"], 0, "سُعَدَاءُ adalah bentuk jamak dari سَعِيْدٌ yang artinya gembira atau bahagia."]
  ]);

  // =========================================================================
  // SESI 20: Pemahaman Bacaan Mini (Qira'ah Qashirah)
  // =========================================================================
  window.BANK_SOAL_MASTER["toafl_sd_sesi20"] = L([
    ["📖 Bacalah teks singkat berikut: Nama saya Umar. Saya seorang murid kelas 5 SD.", "اِسْمِيْ عُمَرُ، أَنَا تِلْمِيْذٌ فِي الصَّفِّ الْخَامِسِ.", "Di kelas berapakah Umar belajar?", ["الصَّفُّ الْخَامِسُ (Kelas 5)", "الصَّفُّ الرَّابِعُ (Kelas 4)", "الصَّفُّ السَّادِسُ (Kelas 6)", "الصَّفُّ الثَّالِثُ (Kelas 3)"], 0, "Teks menyebutkan الصَّفِّ الْخَامِسِ yang artinya kelas lima."],
    ["📖 Bacalah teks singkat berikut: Ayahku seorang dokter. Ia bekerja di rumah sakit.", "أَبِيْ طَبِيْبٌ، هُوَ يَعْمَلُ فِي الْمُسْتَشْفَى.", "Di manakah ayah bekerja?", ["فِي الْمَدْرَسَةِ (Di sekolah)", "فِي الْمُسْتَشْفَى (Di rumah sakit)", "فِي السُّوْقِ (Di pasar)", "فِي الْمَزْرَعَةِ (Di sawah)"], 1, "Teks menyebutkan فِي الْمُسْتَشْفَى yang artinya di rumah sakit."],
    ["📖 Bacalah teks singkat berikut: Di dalam tasku ada tiga buku dan dua pena.", "فِي حَقِيْبَتِيْ ثَلَاثَةُ كُتُبٍ وَقَلَمَانِ.", "Berapa jumlah buku yang ada di dalam tas?", ["اِثْنَانِ (2)", "أَرْبَعَةٌ (4)", "ثَلَاثَةٌ (3)", "خَمْسَةٌ (5)"], 2, "Teks menyebutkan ثَلَاثَةُ كُتُبٍ artinya tiga buku."],
    ["📖 Bacalah teks singkat berikut: Hari ini hari Minggu. Kami pergi ke kebun binatang.", "الْيَوْمُ يَوْمُ الْأَحَدِ، نَذْهَبُ إِلَى حَدِيْقَةِ الْحَيَوَانَاتِ.", "Ke manakah mereka pergi pada hari Minggu?", ["حَدِيْقَةُ الْحَيَوَانَاتِ (Kebun binatang)", "الْمَدْرَسَةُ (Sekolah)", "الْمَسْجِدُ (Masjid)", "السُّوْقُ (Pasar)"], 0, "حَدِيْقَةُ الْحَيَوَانَاتِ artinya kebun binatang."],
    ["📖 Bacalah teks singkat berikut: Di rumahku ada kucing kecil berwarna putih.", "فِي بَيْتِيْ قِطٌّ صَغِيْرٌ لَوْنُهُ أَبْيَضُ.", "Apa warna kucing kecil tersebut?", ["أَسْوَدُ (Hitam)", "أَبْيَضُ (Putih)", "أَحْمَرُ (Merah)", "أَصْفَرُ (Kuning)"], 1, "Teks menyebutkan لَوْنُهُ أَبْيَضُ yang artinya warnanya putih."],
    ["📖 Bacalah teks singkat berikut: Fatimah suka makan apel merah dan minum susu.", "تُحِبُّ فَاطِمَةُ أَكْلَ التُّفَّاحِ وَشُرْبَ الْحَلِيْبِ.", "Buah apakah yang disukai Fatimah?", ["الْمَوْزُ (Pisang)", "الْبُرْتُقَالُ (Jeruk)", "التُّفَّاحُ (Apel)", "الْعِنَبُ (Anggur)"], 2, "Teks menyebutkan التُّفَّاحِ yang artinya apel."],
    ["📖 Bacalah teks singkat berikut: Aku pergi ke sekolah dengan naik bus.", "أَذْهَبُ إِلَى الْمَدْرَسَةِ بِالْحَافِلَةِ.", "Dengan kendaraan apakah ia pergi ke sekolah?", ["الْحَافِلَةُ (Bus)", "الدَّرَّاجَةُ (Sepeda)", "السَّيَّارَةُ (Mobil)", "الْقِطَارُ (Kereta)"], 0, "Teks menyebutkan بِالْحَافِلَةِ yang artinya dengan bus."],
    ["📖 Bacalah teks singkat berikut: Pak Ali seorang guru. Ia mengajar di kelas 4.", "الْأُسْتَاذُ عَلِيٌّ مُدَرِّسٌ، يَدْرُسُ فِي الصَّفِّ الرَّابِعِ.", "Apa profesi Pak Ali?", ["طَبِيْبٌ (Dokter)", "مُدَرِّسٌ (Guru)", "فَلَّاحٌ (Petani)", "شُرْطِيٌّ (Polisi)"], 1, "Teks menyebutkan مُدَرِّسٌ yang artinya guru."],
    ["📖 Bacalah teks singkat berikut: Rumahku bersih dan di depannya ada taman yang indah.", "بَيْتِيْ نَظِيْفٌ وَأَمَامَهُ حَدِيْقَةٌ جَمِيْلَةٌ.", "Apa yang ada di depan rumah tersebut?", ["مَدْرَسَةٌ (Sekolah)", "مَسْجِدٌ (Masjid)", "حَدِيْقَةٌ (Taman)", "سُوْقٌ (Pasar)"], 2, "أَمَامَهُ حَدِيْقَةٌ artinya di depannya ada taman."],
    ["📖 Bacalah teks singkat berikut: Selamat pagi! Nama saya Hasan, saya senang bertemu kamu.", "صَبَاحُ الْخَيْرِ! اِسْمِيْ حَسَنٌ، أَنَا سَعِيْدٌ بِلِقَائِكَ.", "Bagaimana perasaan Hasan saat bertemu temannya?", ["سَعِيْدٌ (Senang / Bahagia)", "حَزِيْنٌ (Sedih)", "غَاضِبٌ (Marah)", "تَعْبَانُ (Lelah)"], 0, "أَنَا سَعِيْدٌ artinya saya senang atau bahagia."]
  ]);
})();
