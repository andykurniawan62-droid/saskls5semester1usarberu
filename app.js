const SUBJECTS = [
  {
    id: "matematika",
    title: "Matematika",
    icon: "🧮",
    color: "linear-gradient(135deg, #2563eb, #3b82f6)",
    questions: [
      { id: 1, type: "pg", stimulus: "Papan Informasi Balai Desa Plampang menunjukkan: <strong>Jumlah Penduduk: 456.702 jiwa</strong>.", q: "Angka pada papan informasi balai desa tersebut dibaca...", opts: ["Empat ratus lima puluh enam ribu tujuh ratus dua", "Empat ratus lima enam ribu tujuh ratus dua", "Empat ratus lima puluh enam ribu tujuh nol dua", "Empat ratus lima puluh enam ribu tujuh ratus dua puluh"], ans: 0, exp: "456.702 dibaca empat ratus lima puluh enam ribu tujuh ratus dua." },
      { id: 2, type: "pg", stimulus: "Nomor Seri Tiket Kereta Api Eksekutif: <strong>893.125</strong>.", q: "Pada nomor seri tiket di atas, angka 9 menempati nilai tempat...", opts: ["Ratusan ribu", "Puluhan ribu", "Ribuan", "Ratusan"], ans: 1, exp: "Pada bilangan 893.125, angka 8 = ratusan ribu, angka 9 = puluhan ribu (90.000)." },
      { id: 3, type: "pg", stimulus: "Daftar Menu Kedai: Susu Cokelat Rp12.000 | Roti Bakar Rp15.000 | Kentang Goreng Rp18.000 | Jus Jeruk Rp10.000.", q: "Andi memesan 2 porsi Roti Bakar dan 1 gelas Jus Jeruk. Total uang yang harus dibayarkan Andi adalah...", opts: ["Rp25.000", "Rp30.000", "Rp40.000", "Rp45.000"], ans: 2, exp: "(2 × Rp15.000) + Rp10.000 = Rp30.000 + Rp10.000 = Rp40.000." },
      { id: 4, type: "pg", q: "Seorang pemborong membutuhkan 85.000 batu bata. Saat ini, di lokasi proyek sudah tersedia 32.500 batu bata. Banyaknya batu bata yang masih harus didatangkan adalah...", opts: ["52.500 buah", "53.500 buah", "42.500 buah", "43.500 buah"], ans: 0, exp: "85.000 - 32.500 = 52.500 buah." },
      { id: 5, type: "pg", stimulus: "Lintasan lompat kelinci pada deretan wortel bernomor 1, 2, 3, 4, 5, 6, ...", q: "Kelinci selalu melompat melewati 5 wortel. Jika ia mulai melompat dari angka 0, bilangan berapa saja yang akan ia lewati?", opts: ["2, 4, 6, 8, 10", "5, 10, 15, 20", "5, 9, 14, 19", "5, 11, 16, 21"], ans: 1, exp: "Kelipatan 5 dimulai dari 0 adalah 5, 10, 15, 20, dan seterusnya." },
      { id: 6, type: "pg", stimulus: "Keranjang A berisi <strong>18 buah apel</strong> dan Keranjang B berisi <strong>24 buah jeruk</strong>.", q: "Ibu ingin membagikan Apel 18 dan Jeruk 24 ke dalam piring dengan jumlah yang sama untuk setiap jenis buah. Paling banyak piring yang dibutuhkan Ibu adalah...", opts: ["3", "4", "6", "8"], ans: 2, exp: "FPB dari 18 dan 24 adalah 6 (18 = 2×3², 24 = 2³×3 → FPB = 2×3 = 6)." },
      { id: 7, type: "pg", stimulus: "Jadwal Jaga Posko Oktober: Regu Elang (setiap 3 hari), Regu Harimau (setiap 4 hari).", q: "Regu Elang berjaga di posko setiap 3 hari sekali, sedangkan regu Harimau berjaga setiap 4 hari sekali. Jika mereka berjaga bersama pada tanggal 3 Oktober, tanggal berapa mereka akan berjaga bersama lagi?", opts: ["10 Oktober", "12 Oktober", "15 Oktober", "18 Oktober"], ans: 2, exp: "KPK dari 3 dan 4 adalah 12. Tanggal 3 Oktober + 12 hari = 15 Oktober." },
      { id: 8, type: "pg", stimulus: "Cokelat A tersisa 1/3 bagian, Cokelat B tersisa 1/2 bagian, Cokelat C tersisa 1/4 bagian.", q: "Urutan sisa cokelat dari yang paling sedikit ke yang paling banyak adalah...", opts: ["Cokelat C, Cokelat A, Cokelat B", "Cokelat C, Cokelat B, Cokelat A", "Cokelat A, Cokelat C, Cokelat B", "Cokelat B, Cokelat A, Cokelat C"], ans: 0, exp: "Samakan penyebut menjadi 12: C = 3/12, A = 4/12, B = 6/12. Urutan terkecil: C, A, B." },
      { id: 9, type: "pg", stimulus: "Budi membayar menggunakan selembar uang <strong>Rp50.000</strong>.", q: "Budi membeli alat tulis dengan total harga Rp34.500. Jika Budi membayar dengan selembar uang Rp50.000, kembalian yang diterima Budi adalah...", opts: ["Rp14.500", "Rp15.500", "Rp16.500", "Rp25.500"], ans: 1, exp: "Rp50.000 - Rp34.500 = Rp15.500." },
      { id: 10, type: "pg", q: "Lampu Merah berkedip setiap 10 detik, Kuning setiap 15 detik, dan Biru setiap 20 detik. Jika pukul 20.00 ketiga lampu berkedip bersamaan, pukul berapa ketiganya akan berkedip bersamaan lagi?", opts: ["Pukul 20.01", "Pukul 20.02", "Pukul 20.03", "Pukul 20.04"], ans: 0, exp: "KPK dari 10, 15, dan 20 adalah 60 detik = 1 menit. Jadi berkedip bersamaan lagi pukul 20.01." },
      { id: 11, type: "pgk", stimulus: "Ilustrasi Uang Monopoli: pecahan 500.000, 8.000, 400, dan 30.", q: "Berdasarkan nilai tempatnya, manakah bentuk komposisi yang benar untuk bilangan 508.430? (Pilih 2 jawaban benar)", opts: ["500.000 + 8.000 + 400 + 30", "5 ratus ribuan + 0 puluhan ribu + 8 ribuan + 4 ratusan + 3 puluhan + 0 satuan", "500.000 + 80.000 + 400 + 30", "5 ratus ribuan + 8 puluhan ribu + 4 ratusan + 3 puluhan"], ans: [0, 1], exp: "508.430 = 500.000 + 8.000 + 400 + 30 (angka 8 berada di ribuan, bukan puluhan ribu)." },
      { id: 12, type: "pgk", q: "Berdasarkan aturan operasi hitung, pilihlah operasi yang menghasilkan nilai lebih dari 45.000! (Pilih 2 jawaban benar)", opts: ["15.000 + 32.000", "90.000 - 50.000", "11.000 × 5", "80.000 : 2"], ans: [0, 2], exp: "15.000 + 32.000 = 47.000 (>45.000) dan 11.000 × 5 = 55.000 (>45.000)." },
      { id: 13, type: "pgk", q: "Ibu membuat kue membutuhkan 1 1/2 kg terigu dan 2 3/4 kg gula. Pernyataan manakah yang bernilai benar? (Pilih 3 jawaban benar)", opts: ["Bentuk pecahan biasa dari terigu adalah 3/2 kg.", "Total berat terigu dan gula jika disatukan adalah 4 1/4 kg.", "Gula yang dibutuhkan lebih sedikit daripada terigu.", "Pecahan 1 1/2 senilai dengan 1 2/4."], ans: [0, 1, 3], exp: "1 1/2 = 3/2 = 1 2/4. Total = 1 2/4 + 2 3/4 = 3 5/4 = 4 1/4 kg." },
      { id: 14, type: "match", q: "Jodohkan Pernyataan Matematika (No. 14–18) dengan Pilihan Jawaban yang tepat!", pairs: [
        { left: "14. Cara membaca bilangan 312.015", right: "Tiga ratus dua belas ribu lima belas" },
        { left: "15. Semua faktor pembagi dari 12", right: "1, 2, 3, 4, 6, 12" },
        { left: "16. KPK dari bilangan 3 dan 4", right: "12" },
        { left: "17. Pecahan yang senilai dengan 1/2", right: "3/6" },
        { left: "18. Total nilai uang 2 lembar dua puluh ribuan", right: "Rp40.000" }
      ], exp: "312.015 = Tiga ratus dua belas ribu lima belas; Faktor 12 = 1,2,3,4,6,12; KPK(3,4) = 12; 1/2 = 3/6; 2 × Rp20.000 = Rp40.000." },
      { id: 19, type: "tf", stimulus: "Peta Dua Kota Bertetangga: <strong>Kota Makmur (125.600 penduduk)</strong> dan <strong>Kota Sejahtera (126.500 penduduk)</strong>.", q: "Tentukan BENAR atau SALAH pernyataan berikut!", items: [
        { text: "19. Jumlah penduduk Kota Makmur lebih banyak dibandingkan Kota Sejahtera.", ans: "Salah" },
        { text: "20. Bilangan 16, 24, dan 32 merupakan bilangan kelipatan bilangan 8.", ans: "Benar" },
        { text: "21. Jika panitia memiliki 20 liter minyak dan 30 kg beras, paket bantuan terbanyak dengan isi sama rata adalah 15 paket.", ans: "Salah" }
      ], exp: "19: Salah (125.600 < 126.500). 20: Benar (8×2=16, 8×3=24, 8×4=32). 21: Salah (FPB dari 20 dan 30 adalah 10 paket, bukan 15)." },
      { id: 22, type: "isian", q: "Seorang petani memanen 24.500 buah jeruk. Jeruk tersebut dijual ke pasar sebanyak 18.250 buah. Petani memanen lagi sebanyak 3.000 buah keesokan harinya. Total jeruk yang dimiliki petani sekarang adalah ... buah. (Tulis angkanya saja)", ans: ["9250", "9.250"], exp: "24.500 - 18.250 + 3.000 = 6.250 + 3.000 = 9.250 buah." },
      { id: 23, type: "isian", q: "Bibi membeli 2 1/2 kg daging sapi dan 1 1/2 kg kentang. Total berat belanjaan Bibi keseluruhan adalah ... kg. (Tulis angkanya saja)", ans: ["4", "4 kg"], exp: "2 1/2 + 1 1/2 = 3 + 1 = 4 kg." },
      { id: 24, type: "uraian", q: "Panitia perkemahan memiliki dana Rp200.000 untuk konsumsi regu (Beras 3 kg @Rp15.000/kg, Telur 2 kg @Rp26.000/kg, Mi instan 10 bungkus @Rp3.000/bungkus). Hitung total biaya yang diperlukan dan sisa dananya beserta langkah penyelesaiannya!", keywords: ["127", "73", "45.000", "52.000", "30.000"], exp: "Beras = 3 × 15.000 = Rp45.000; Telur = 2 × 26.000 = Rp52.000; Mi = 10 × 3.000 = Rp30.000. Total biaya = Rp127.000. Sisa dana = Rp200.000 - Rp127.000 = Rp73.000." },
      { id: 25, type: "uraian", q: "Truk A mengirim paket setiap 6 hari sekali, Truk B setiap 8 hari sekali, dan Truk C setiap 12 hari sekali. Jika pada 2 Mei 2026 ketiga truk berangkat bersama, tentukan tanggal keberangkatan bersama berikutnya menggunakan konsep KPK!", keywords: ["24", "26 mei"], exp: "KPK dari 6, 8, dan 12 adalah 24 hari. Tanggal 2 Mei 2026 + 24 hari = 26 Mei 2026." }
    ]
  },
  {
    id: "bahasa_indonesia",
    title: "Bahasa Indonesia",
    icon: "📖",
    color: "linear-gradient(135deg, #db2777, #ec4899)",
    questions: [
      { id: 1, type: "pg", stimulus: "\"Pada liburan semester lalu, Bayu dan keluarganya berkunjung ke rumah nenek di Desa Sukamaju. Mereka menikmati pemandangan sawah yang hijau di pagi hari.\"", q: "Manakah latar waktu dan tempat yang terdapat pada cerita di atas?", opts: ["Hari Minggu di pasar tradisional", "Liburan semester lalu di Desa Sukamaju", "Siang hari di pemandangan pantai", "Tahun baru di rumah kakek"], ans: 1, exp: "Latar waktu adalah 'liburan semester lalu' dan latar tempat adalah 'Desa Sukamaju'." },
      { id: 2, type: "pg", stimulus: "Ilustrasi cerita dongeng imajinasi tentang pohon ajaib berbuah emas yang menangis saat daunnya dipetik secara serakah.", q: "Manakah keterkaitan antara ilustrasi gambar dengan pesan moral cerita yang paling tepat?", opts: ["Pohon emas hanya tumbuh di hutan belantara yang jauh.", "Memetik daun emas dapat membuat seseorang menjadi kaya mendadak.", "Sifat serakah merusak kelestarian alam dan membawa kemalangan.", "Pohon ajaib harus disiram dengan air berharga setiap hari."], ans: 2, exp: "Pesan moral dongeng tersebut menegaskan bahwa keserakahan merusak alam dan merugikan diri sendiri." },
      { id: 3, type: "pg", stimulus: "\"Museum Nasional Indonesia menyimpan ribuan benda bersejarah dari seluruh penjuru nusantara. Pengunjung dapat melihat prasasti, arca, hingga emas peninggalan kerajaan masa lalu.\"", q: "Apakah topik utama dari teks di atas?", opts: ["Koleksi benda bersejarah di Museum Nasional Indonesia", "Cara merawat arca dan prasasti emas", "Sejarah berdirinya Kerajaan Nusantara", "Harga tiket masuk ke Museum Nasional"], ans: 0, exp: "Kalimat utama membahas koleksi ribuan benda bersejarah di Museum Nasional Indonesia." },
      { id: 4, type: "pg", stimulus: "\"Setelah seharian berwisata di Taman Safari, kami merasa lelah namun sangat puas dapat melihat aneka satwa dari dekat.\"", q: "Kalimat penutup yang paling tepat untuk melengkapi narasi tersebut adalah...", opts: ["Pengalaman hari ini menjadi kenangan indah yang tidak akan kami lupakan.", "Oleh karena itu, kita harus rajin belajar agar pintar di sekolah.", "Ayah menyuruh kami segera membeli tiket bus untuk pulang.", "Hewan safari selalu diberi makan oleh petugas setiap pagi."], ans: 0, exp: "Kalimat penutup narasi pengalaman berisi kesan mendalam terhadap peristiwa yang dialami." },
      { id: 5, type: "pgk", stimulus: "Simpulan pidato: \"Membaca buku adalah kunci memperluas wawasan berpikir.\"", q: "Manakah argumen yang mendukung simpulan tersebut? (Pilih 2 jawaban benar)", opts: ["Buku memberikan pengetahuan baru yang belum pernah kita temui.", "Melalui membaca, kita dapat memahami berbagai budaya di dunia.", "Membeli buku di toko membutuhkan biaya uang yang banyak.", "Sampul buku yang tebal membuat tas sekolah menjadi berat."], ans: [0, 1], exp: "Pengetahuan baru dan pemahaman budaya dunia mendukung manfaat membaca buku." },
      { id: 6, type: "pgk", stimulus: "\"Pengumuman untuk murid Kelas 5. Kegiatan Lomba Bercerita akan dilaksanakan hari Selasa pukul 08.00 WIB di Aula Sekolah. Peserta wajib membawa teks cerita dan mengenakan pakaian adat.\"", q: "Manakah fakta yang sesuai dengan pengumuman tersebut? (Pilih 2 jawaban benar)", opts: ["Lomba dilaksanakan pada hari Selasa pukul 08.00 WIB.", "Lomba diperuntukkan bagi seluruh guru dan staf sekolah.", "Lokasi tempat kegiatan berlangsung adalah di Aula Sekolah.", "Peserta lomba wajib membawa peralatan melukis."], ans: [0, 2], exp: "Waktu lomba adalah Selasa pukul 08.00 WIB dan bertempat di Aula Sekolah." },
      { id: 7, type: "pgk", q: "Kata dasar berawalan huruf K, T, S, P akan meluluh jika diberi awalan me-N. Manakah pembentukan kata berimbuhan yang BENAR? (Pilih 2 jawaban benar)", opts: ["me- + tulis = menulis", "me- + pukul = mempukul", "me- + sapu = menyapu", "me- + karang = mengkarang"], ans: [0, 2], exp: "Huruf t pada tulis dan s pada sapu meluluh menjadi menulis dan menyapu." },
      { id: 8, type: "pgk", q: "Manakah kata serapan yang ejaannya BAKU sesuai KBBI? (Pilih 2 jawaban benar)", opts: ["Praktek", "Kreativitas", "Efektif", "Apotik"], ans: [1, 2], exp: "Kata baku yang benar adalah Kreativitas dan Efektif (bukan praktek/apotik, melainkan praktik/apotek)." },
      { id: 9, type: "tf", stimulus: "Berita Radio: \"Gunung Merapi mengalami erupsi kecil pagi tadi pukul 06.00 WIB. Warga diimbau menggunakan masker karena abu vulkanik membahayakan pernapasan.\"", q: "Tentukan BENAR atau SALAH pernyataan berikut!", items: [
        { text: "9a. Erupsi Gunung Merapi terjadi pada malam hari.", ans: "Salah" },
        { text: "9b. Warga disarankan memakai masker untuk menghindari abu vulkanik.", ans: "Benar" },
        { text: "10. Teks deskripsi adalah tipe teks yang menggambarkan objek secara rinci sehingga pembaca seolah melihat sendiri.", ans: "Benar" }
      ], exp: "9a: Salah (terjadi pagi pukul 06.00 WIB). 9b: Benar. 10: Benar (definisi teks deskripsi)." },
      { id: 11, type: "match", q: "Pasangkan gagasan penulisan dan makna imbuhan berikut dengan tepat!", pairs: [
        { left: "11a. Menceritakan urutan kejadian rekreasi keluarga", right: "Teks Narasi" },
        { left: "11b. Mengajak pembaca menghemat energi listrik", right: "Teks Persuasi" },
        { left: "11c. Menjelaskan tahapan cara membuat nasi goreng", right: "Teks Prosedur" },
        { left: "12a. Makna imbuhan kata 'Memperbesar'", right: "Membuat jadi lebih besar" },
        { left: "12b. Makna imbuhan kata 'Bermain'", right: "Melakukan kegiatan bersenang-senang" },
        { left: "12c. Makna imbuhan kata 'Makanan'", right: "Hasil atau hal yang dimakan" }
      ], exp: "Urutan kejadian = Narasi; Ajakan = Persuasi; Tahapan = Prosedur; Memperbesar = membuat lebih besar." },
      { id: 13, type: "isian", q: "Simak wawancara: \"Selamat pagi, Pak Rahmat. Bagaimana perkembangan panen padi di desa kita musim ini?\" Siapakah nama narasumber yang diwawancarai?", ans: ["pak rahmat", "rahmat"], exp: "Narasumber yang disapa dan diwawancarai adalah Pak Rahmat." },
      { id: 14, type: "isian", q: "Informasi lisan: \"Penyebab utama banjir di perkotaan adalah penyumbatan saluran air oleh sampah plastik.\" Saluran air tersumbat oleh sampah ...", ans: ["plastik", "sampah plastik"], exp: "Saluran air tersumbat oleh sampah plastik." },
      { id: 15, type: "isian", q: "Lengkapilah kata berimbuhan me-kan pada kata dasar 'tanggung': \"Pemerintah akan ... seluruh biaya perbaikan jalan desa.\"", ans: ["menanggung"], exp: "me- + tanggung = menanggung (huruf t meluluh)." },
      { id: 16, type: "isian", q: "Pada petunjuk alat perontok padi: \"Tekan tombol hijau untuk ... mesin\" (kata bermakna menghidupkan).", ans: ["menyalakan", "menghidupkan"], exp: "Kata yang tepat untuk melengkapi petunjuk tersebut adalah menyalakan." },
      { id: 17, type: "isian", q: "Pengumuman menyebutkan tiga perlengkapan kemah: tenda, lampu senter, dan obat pribadi. Perlengkapan untuk penerangan malam hari adalah ...", ans: ["lampu senter", "senter"], exp: "Perlengkapan penerangan malam hari yang disebutkan adalah lampu senter." },
      { id: 18, type: "uraian", q: "Rani lupa mengunci pintu kandang kelincinya sebelum berangkat sekolah sehingga kelincinya hilang. Mengapa Rani mengalami kejadian sedih tersebut dan apa pelajaran yang bisa ia petik?", keywords: ["lupa", "kunci", "tanggung jawab", "teliti"], exp: "Rani sedih karena kelincinya hilang akibat lupa mengunci kandang. Pelajarannya: harus lebih teliti dan bertanggung jawab merawat hewan peliharaan." },
      { id: 19, type: "uraian", q: "Berdasarkan ilustrasi anak laki-laki membuat sayap dari daun kering, analisislah bagaimana karakter pantang menyerah memengaruhi usahanya mewujudkan impian!", keywords: ["pantang menyerah", "berkreasi", "usaha", "impian"], exp: "Karakter pantang menyerah mendorong tokoh terus berusaha, berkreasi mengumpulkan daun kering, dan tidak berputus asa demi mewujudkan impiannya." },
      { id: 20, type: "uraian", q: "Pengumuman mengarahkan kerja bakti menanam pohon di halaman belakang, padahal sampah berserakan di lapangan depan. Jelaskan apakah pengumuman tersebut sudah efektif!", keywords: ["belum", "tidak efektif", "sampah", "depan"], exp: "Belum efektif karena mengarahkan penanaman pohon di halaman belakang, sementara masalah kebersihan utama adalah sampah di lapangan depan." },
      { id: 21, type: "uraian", q: "Bandingkan dua puisi: (A) \"Awan putih menari di langit biru, menyapa mentari yang tersenyum riang.\" dan (B) \"Angin malam berbisik perlahan...\" Jelaskan persamaan gaya bahasa (majas) keduanya!", keywords: ["personifikasi", "manusia"], exp: "Kedua puisi menggunakan majas personifikasi, yaitu mengumpamakan benda mati (awan, mentari, angin) berperilaku seperti manusia." }
    ]
  },
  {
    id: "ipas",
    title: "IPAS",
    icon: "🔬",
    color: "linear-gradient(135deg, #059669, #10b981)",
    questions: [
      { id: 1, type: "pg", q: "Cahaya Matahari dapat sampai ke Bumi meskipun melewati ruang hampa. Hal ini menunjukkan bahwa cahaya ....", opts: ["membutuhkan udara untuk merambat", "dapat merambat tanpa memerlukan medium", "hanya dapat merambat melalui benda bening", "selalu merambat dengan berbelok-belok"], ans: 1, exp: "Cahaya merupakan gelombang elektromagnetik yang dapat merambat di ruang hampa tanpa medium." },
      { id: 2, type: "pg", q: "Makhluk hidup yang dapat membuat makanannya sendiri melalui proses fotosintesis disebut ....", opts: ["konsumen", "predator", "produsen", "pengurai"], ans: 2, exp: "Tumbuhan hijau membuat makanan sendiri melalui fotosintesis sehingga disebut produsen." },
      { id: 3, type: "pg", q: "Lapisan udara yang menyelimuti Bumi disebut ....", opts: ["litosfer", "hidrosfer", "atmosfer", "biosfer"], ans: 2, exp: "Atmosfer adalah lapisan udara yang menyelimuti permukaan Bumi." },
      { id: 4, type: "pgk", q: "Berikut ini merupakan sifat-sifat cahaya. Pilihlah semua jawaban yang benar! (2 jawaban)", opts: ["Cahaya merambat lurus.", "Cahaya tidak dapat dipantulkan.", "Cahaya dapat menembus benda bening.", "Cahaya tidak dapat dibiaskan."], ans: [0, 2], exp: "Sifat cahaya antara lain merambat lurus, dapat dipantulkan, menembus benda bening, dan dapat dibiaskan." },
      { id: 5, type: "pgk", q: "Bagian-bagian telinga memiliki fungsi masing-masing dalam proses mendengar. Pilihlah pernyataan yang benar! (3 jawaban)", opts: ["Daun telinga menangkap bunyi.", "Gendang telinga bergetar ketika menerima gelombang bunyi.", "Tulang pendengaran meredam getaran bunyi.", "Saraf pendengaran meneruskan informasi ke otak.", "Daun telinga mengubah getaran menjadi sinyal listrik."], ans: [0, 1, 3], exp: "Daun telinga menangkap bunyi, gendang telinga bergetar, dan saraf pendengaran meneruskan impuls ke otak." },
      { id: 6, type: "match", stimulus: "Perhatikan rantai makanan: <strong>Rumput → Belalang → Katak → Ular → Elang</strong>.", q: "Pasangkan peran makhluk hidup pada rantai makanan tersebut!", pairs: [
        { left: "Produsen", right: "Rumput" },
        { left: "Konsumen tingkat I", right: "Belalang" },
        { left: "Konsumen tingkat II", right: "Katak" },
        { left: "Konsumen tertinggi (puncak)", right: "Elang" }
      ], exp: "Rumput = produsen, Belalang = konsumen I, Katak = konsumen II, Ular = konsumen III, Elang = konsumen puncak." },
      { id: 7, type: "pgk", q: "Berikut ini merupakan tindakan yang dapat menjaga keseimbangan ekosistem. Pilihlah semua jawaban yang benar! (3 jawaban)", opts: ["Melakukan penanaman kembali hutan yang gundul.", "Melakukan perburuan hewan secara berlebihan.", "Menjaga kelestarian habitat hewan.", "Membuang limbah ke sungai.", "Mengurangi penggunaan bahan kimia yang dapat mencemari lingkungan."], ans: [0, 2, 4], exp: "Reboisasi, menjaga habitat, dan mengurangi bahan kimia menjaga keseimbangan ekosistem." },
      { id: 8, type: "pgk", q: "Berikut ini merupakan contoh pemanfaatan magnet dalam kehidupan sehari-hari. Pilihlah semua jawaban yang benar! (3 jawaban)", opts: ["Pintu lemari pendingin.", "Kompas.", "Pengeras suara.", "Memasak nasi", "Gelas kaca biasa."], ans: [0, 1, 2], exp: "Magnet digunakan pada karet pintu kulkas, jarum kompas, dan speaker (pengeras suara)." },
      { id: 9, type: "isian", q: "Perubahan air menjadi uap air akibat panas Matahari dalam siklus air disebut ...", ans: ["evaporasi", "penguapan"], exp: "Evaporasi adalah proses penguapan air dari permukaan Bumi akibat panas Matahari." },
      { id: 10, type: "isian", q: "Benda yang memiliki kemampuan menarik benda-benda tertentu seperti besi dan baja disebut ...", ans: ["magnet"], exp: "Magnet memiliki gaya tarik terhadap benda magnetis seperti besi dan baja." },
      { id: 11, type: "isian", q: "Bagian mata yang berfungsi menangkap bayangan benda dan meneruskan informasi ke saraf mata adalah ...", ans: ["retina", "selaput jala"], exp: "Retina (selaput jala) menangkap bayangan cahaya dan mengirimkannya ke saraf optik." },
      { id: 12, type: "uraian", q: "Tuliskan tiga contoh sumber energi yang dapat digunakan untuk menghasilkan energi listrik!", keywords: ["air", "matahari", "angin"], exp: "Contoh sumber energi pembangkit listrik: aliran air (PLTA), cahaya Matahari (PLTS), dan angin (PLTB)." },
      { id: 13, type: "uraian", q: "Di dalam ruangan gelap benda sulit terlihat, tetapi setelah lampu dinyalakan benda terlihat jelas. Analisislah mengapa hal tersebut terjadi dengan menghubungkan sifat cahaya dan proses mata melihat!", keywords: ["pantul", "mata", "retina", "cahaya"], exp: "Lampu memancarkan cahaya ke benda, lalu benda memantulkan cahaya masuk ke mata menuju retina dan diteruskan saraf mata ke otak." },
      { id: 14, type: "uraian", q: "Petani menggunakan pestisida berlebihan sehingga jumlah belalang di sawah menurun drastis. Analisislah pengaruhnya terhadap katak dan keseimbangan ekosistem sawah!", keywords: ["katak", "berkurang", "rantai makanan", "terganggu"], exp: "Jumlah katak menurun karena kekurangan makanan (belalang), sehingga ular dan elang ikut terdampak dan keseimbangan ekosistem terganggu." },
      { id: 15, type: "uraian", q: "Jelaskan hubungan antara Matahari, tumbuhan, hewan herbivora, dan hewan karnivora dalam proses transfer energi!", keywords: ["fotosintesis", "herbivora", "karnivora", "produsen"], exp: "Energi Matahari diserap tumbuhan lewat fotosintesis, lalu berpindah ke herbivora yang memakan tumbuhan, dan diteruskan ke karnivora yang memakan herbivora." }
    ]
  },
  {
    id: "pancasila",
    title: "Pendidikan Pancasila",
    icon: "🦅",
    color: "linear-gradient(135deg, #dc2626, #ef4444)",
    questions: [
      { id: 1, type: "pg", q: "Hari lahir Pancasila diperingati setiap tanggal ....", opts: ["1 Juni", "17 Agustus", "18 Agustus", "28 Oktober"], ans: 0, exp: "Hari Lahir Pancasila diperingati setiap tanggal 1 Juni merujuk pidato Ir. Soekarno pada 1 Juni 1945." },
      { id: 2, type: "pg", q: "Tokoh yang menyampaikan pidato tentang dasar negara pada tanggal 1 Juni 1945 adalah ....", opts: ["Ki Hajar Dewantara", "Ir. Soekarno", "Jenderal Sudirman", "R.A. Kartini"], ans: 1, exp: "Ir. Soekarno menyampaikan pidato gagasan dasar negara Pancasila pada sidang BPUPKI tanggal 1 Juni 1945." },
      { id: 3, type: "pg", q: "Para pendiri bangsa memiliki perbedaan pendapat ketika merumuskan dasar negara. Sikap yang patut kita teladani adalah ....", opts: ["Memaksakan pendapat sendiri", "Mengutamakan kepentingan bangsa dan persatuan", "Menolak pendapat orang lain", "Mengutamakan kepentingan kelompok sendiri"], ans: 1, exp: "Para pendiri bangsa mengutamakan persatuan dan kepentingan bangsa di atas kepentingan pribadi/golongan." },
      { id: 4, type: "pg", q: "Ketentuan atau pedoman perilaku yang mengatur kehidupan manusia dalam masyarakat disebut ....", opts: ["Norma", "Hadiah", "Hukuman", "Kebiasaan bermain"], ans: 0, exp: "Norma adalah aturan atau kaidah yang menjadi pedoman perilaku manusia di masyarakat." },
      { id: 5, type: "isian", q: "Mendapatkan kasih sayang, perlindungan, dan pendidikan dari orang tua merupakan contoh ... anak di rumah.", ans: ["hak"], exp: "Kasih sayang, perlindungan, dan pendidikan adalah hak anak di rumah." },
      { id: 6, type: "isian", q: "Pengambilan keputusan bersama melalui pembahasan untuk mencapai kesepakatan disebut ...", ans: ["musyawarah"], exp: "Musyawarah adalah pembahasan bersama untuk mencapai mufakat/kesepakatan." },
      { id: 7, type: "pgk", q: "Pernyataan yang benar tentang sejarah kelahiran Pancasila adalah .... (Pilih 3 jawaban benar)", opts: ["Pancasila merupakan dasar negara Indonesia.", "Ir. Soekarno menyampaikan pidato tentang dasar negara pada 1 Juni 1945.", "Pancasila dirumuskan hanya untuk kepentingan satu golongan.", "Perumusan dasar negara melibatkan tokoh-tokoh bangsa."], ans: [0, 1, 3], exp: "Pancasila adalah dasar negara yang dirumuskan oleh para tokoh bangsa untuk seluruh rakyat Indonesia." },
      { id: 8, type: "pgk", q: "Sikap yang mencerminkan keteladanan para pendiri bangsa adalah .... (Pilih 2 jawaban benar)", opts: ["Rela berkorban demi kepentingan bangsa.", "Mengutamakan kepentingan pribadi.", "Menghargai pendapat orang lain.", "Memaksakan kehendak kepada orang lain."], ans: [0, 2], exp: "Rela berkorban dan menghargai perbedaan pendapat adalah teladan utama pendiri bangsa." },
      { id: 9, type: "pgk", q: "Pilihlah pernyataan yang merupakan contoh norma dalam kehidupan sehari-hari! (Pilih 3 jawaban benar)", opts: ["Berbicara sopan kepada orang tua.", "Mematuhi peraturan lalu lintas.", "Mengambil barang milik teman tanpa izin.", "Menjalankan ibadah sesuai agama dan kepercayaan masing-masing."], ans: [0, 1, 3], exp: "Berbicara sopan (norma kesopanan), taat lalu lintas (norma hukum), dan beribadah (norma agama)." },
      { id: 10, type: "pgk", q: "Berikut ini yang termasuk hak anak di rumah adalah .... (Pilih 3 jawaban benar)", opts: ["Mendapatkan makanan yang layak.", "Mendapatkan perlindungan dari orang tua.", "Membantu menjaga kebersihan rumah.", "Mendapatkan kasih sayang keluarga."], ans: [0, 1, 3], exp: "Makanan layak, perlindungan, dan kasih sayang adalah hak; membantu menjaga kebersihan adalah kewajiban." },
      { id: 11, type: "pgk", q: "Pilihlah semua contoh kewajiban murid di sekolah! (Pilih 3 jawaban benar)", opts: ["Mengerjakan tugas yang diberikan guru.", "Menjaga kebersihan kelas.", "Mendapatkan pelajaran dari guru.", "Mematuhi tata tertib sekolah."], ans: [0, 1, 3], exp: "Mengerjakan tugas, menjaga kebersihan, dan mematuhi tata tertib adalah kewajiban murid." },
      { id: 12, type: "pgk", q: "Sikap yang baik ketika mengikuti musyawarah adalah .... (Pilih 3 jawaban benar)", opts: ["Mendengarkan pendapat peserta lain.", "Memaksakan pendapat sendiri.", "Menghargai hasil keputusan bersama.", "Memberikan kesempatan kepada peserta lain untuk berbicara."], ans: [0, 2, 3], exp: "Musyawarah membutuhkan sikap saling mendengar, memberi kesempatan bicara, dan menghargai keputusan bersama." },
      { id: 13, type: "isian", q: "Sebelum kemerdekaan, para tokoh bangsa berdiskusi tentang dasar negara dalam badan resmi bernama BPUPKI. Kepanjangan BPUPKI adalah Badan Penyelidik Usaha-Usaha Persiapan ... Indonesia.", ans: ["kemerdekaan"], exp: "BPUPKI = Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia." },
      { id: 14, type: "uraian", q: "Rani ingin bermain setelah pulang sekolah, tetapi ibunya meminta Rani merapikan mainan dan membantu kebersihan rumah terlebih dahulu. Jelaskan hubungan antara hak, kewajiban, dan tanggung jawab Rani!", keywords: ["kewajiban", "hak", "tanggung jawab", "merapikan"], exp: "Rani berhak bermain, namun wajib membantu membersihkan rumah terlebih dahulu. Kewajiban harus dilaksanakan dengan penuh tanggung jawab sebelum menuntut hak." },
      { id: 15, type: "uraian", q: "Dalam rapat kelas terjadi perbedaan usulan kegiatan antara olahraga dan kebersihan kelas. Jelaskan mengapa masalah tersebut sebaiknya diselesaikan melalui musyawarah!", keywords: ["adil", "pendapat", "kesepakatan", "mufakat"], exp: "Musyawarah memberi kesempatan semua murid menyampaikan pendapat secara adil sehingga tercapai kesepakatan bersama tanpa pertengkaran." }
    ]
  },
  {
    id: "bahasa_inggris",
    title: "Bahasa Inggris",
    icon: "🇬🇧",
    color: "linear-gradient(135deg, #7c3aed, #8b5cf6)",
    questions: [
      { id: 1, type: "pg", stimulus: "Warung Ibu Sari Price List: Mangoes (Rp 25.000/kg), Spinach (Rp 5.000/bundle), Chili Peppers (Rp 30.000/kg).", q: "Ibu wants to buy one bundle of fresh spinach. How much does one bundle of spinach cost?", opts: ["Five thousand rupiahs (Rp 5.000)", "Fifteen thousand rupiahs (Rp 15.000)", "Twenty-five thousand rupiahs (Rp 25.000)", "Thirty thousand rupiahs (Rp 30.000)"], ans: 0, exp: "Harga satu ikat bayam (one bundle of spinach) adalah Rp 5.000 = Five thousand rupiahs." },
      { id: 2, type: "pg", stimulus: "The boy is tasting a yellow lemon slice and his face looks squeezed.", q: "\"How does the lemon taste?\" Jawaban yang paling tepat adalah...", opts: ["It tastes sweet", "It tastes sour", "It tastes salty", "It tastes plain"], ans: 1, exp: "Lemon rasanya asam, dalam Bahasa Inggris disebut 'sour' (It tastes sour)." },
      { id: 3, type: "pg", stimulus: "On the kitchen table: orange juice in a glass, meatball soup in a bowl, chocolate cake on a plate, warm tea in a cup.", q: "Mother asks Rani to bring the orange juice. Ungkapan takaran (quantifier) yang tepat adalah...", opts: ["A bowl of orange juice", "A slice of orange juice", "A glass of orange juice", "A cup of orange juice"], ans: 2, exp: "Jus jeruk disajikan dalam gelas, sehingga ungkapan takarannya 'A glass of orange juice'." },
      { id: 4, type: "pgk", stimulus: "Sinta: \"Good morning, Ibu Sari. Can I have some ripe mangoes and spinach?\"<br>Ibu Sari: \"Sure, Sinta! Here you are. Mangoes are Rp 25.000 per kilogram, and spinach is Rp 5.000 per bundle.\"", q: "Berdasarkan dialog di atas, pilihlah DUA (2) pernyataan yang BENAR!", opts: ["Sinta uses the polite expression \"Can I have some...?\" to buy mangoes and spinach.", "One kilogram of mangoes costs twenty thousand rupiahs (Rp 20.000).", "Ibu Sari says \"Here you are\" when giving the items to Sinta.", "Chili peppers are cheaper than one bundle of spinach."], ans: [0, 2], exp: "Sinta menggunakan ungkapan sopan 'Can I have some...?' dan Ibu Sari berkata 'Here you are'." },
      { id: 5, type: "pgk", q: "Pilihlah TIGA (3) pasangan makanan dan rasa (taste) dalam Bahasa Inggris yang tepat!", opts: ["Mango ice cream tastes sweet.", "Chili noodles taste bitter and cold.", "Potato chips (Kripik Asin) taste salty.", "Yellow lemon slice tastes sour."], ans: [0, 2, 3], exp: "Es krim mangga = sweet (manis), keripik = salty (asin), lemon = sour (asam)." },
      { id: 6, type: "pgk", stimulus: "Daftar Harga di Teras Rumah Bara: Jus Jeruk (Rp 7.000), Keripik Singkong (Rp 5.000), Roti Tawar (Rp 12.000).", q: "Pilihlah DUA (2) pernyataan tentang harga dan ungkapan jual beli yang BENAR!", opts: ["To ask the price of Jus Jeruk, Dinda says: \"How much does one bottle of orange juice cost?\"", "The price of the bread (Rp 12.000) in English is \"twenty thousand rupiahs\".", "One bottle of orange juice costs seven thousand rupiahs (Rp 7.000).", "Keripik Singkong is more expensive than a loaf of bread."], ans: [0, 2], exp: "Pertanyaan harga menggunakan 'How much does ... cost?' dan Rp 7.000 adalah 'seven thousand rupiahs'." },
      { id: 7, type: "isian", q: "Lengkapilah dialog berikut: Buyer: \"Excuse me, Ibu Sari. ... is one kilogram of chili peppers?\" Ibu Sari: \"It is thirty thousand rupiahs.\"", ans: ["how much"], exp: "Untuk menanyakan harga benda tunggal dalam Bahasa Inggris digunakan 'How much'." },
      { id: 8, type: "isian", q: "Grandfather likes drinking a ... of warm tea every day. (Isi kata wadah/takaran cangkir dalam Bahasa Inggris)", ans: ["cup"], exp: "Secangkir teh hangat = a cup of warm tea." },
      { id: 9, type: "isian", q: "Tuliskan kata takaran dalam Bahasa Inggris untuk semangkuk bakso: \"A ... of meatball soup\"", ans: ["bowl"], exp: "Semangkuk bakso = a bowl of meatball soup." },
      { id: 10, type: "isian", q: "Tuliskan cara membaca harga Rp 12.000 dalam Bahasa Inggris: \"... thousand rupiahs\"", ans: ["twelve", "twelve thousand rupiahs"], exp: "12.000 dalam Bahasa Inggris adalah twelve thousand rupiahs." },
      { id: 11, type: "uraian", q: "Mangoes cost Rp 25.000/kg and Spinach costs Rp 5.000/bundle. Jika Ibu membawa uang Rp 50.000 dan membeli 1 kg mangoes serta 2 bundles of spinach, berapa total belanjanya (tulis dalam kalimat Inggris 'It costs...') dan berapa kembaliannya?", keywords: ["35.000", "thirty-five", "15.000", "costs"], exp: "Total = Rp 25.000 + (2 × Rp 5.000) = Rp 35.000 (It costs thirty-five thousand rupiahs). Kembalian = Rp 50.000 - Rp 35.000 = Rp 15.000." },
      { id: 12, type: "uraian", q: "Raka sedang sakit tenggorokan (sore throat). Di meja ada: cold orange juice, spicy meatball soup, chocolate cake, dan warm tea. Mana yang PALING BAIK dipilih Raka dan mana yang DIHINDARI? Jelaskan alasannya (minimal 2 kalimat Bahasa Inggris)!", keywords: ["warm tea", "spicy", "cold", "because"], exp: "Raka should choose a cup of warm tea because it is good for his sore throat. He must avoid spicy meatball soup and cold orange juice." }
    ]
  },
  {
    id: "seni_rupa",
    title: "Seni Rupa",
    icon: "🎨",
    color: "linear-gradient(135deg, #d97706, #f59e0b)",
    questions: [
      { id: 1, type: "pg", q: "Teknik pewarnaan kain dengan cara mengikat bagian kain menggunakan tali/karet sebelum dicelupkan ke pewarna disebut teknik...", opts: ["Jumputan (ikat celup)", "Saring (sablon)", "Pahat ukir", "Kolase kertas"], ans: 0, exp: "Teknik mengikat kain lalu mencelupkannya ke pewarna disebut teknik jumputan (ikat celup)." },
      { id: 2, type: "pg", q: "Tekstur yang terlihat kasar pada gambar lukisan batang pohon tetapi ketika diraba terasa halus dinamakan tekstur...", opts: ["Nyata", "Alamiah", "Semu", "Buatan"], ans: 2, exp: "Tekstur semu adalah tekstur yang tampak berbeda antara penglihatan dan perabaan." },
      { id: 3, type: "pg", q: "Saat menguji coba teknik mengukir lunak pada media sabun batang, alat sederhana yang paling aman dan tepat untuk membentuk detail cekungan kecil adalah...", opts: ["Gergaji besi", "Tusuk gigi atau butsir kayu kecil", "Cutter besar tajam", "Gunting kain"], ans: 1, exp: "Tusuk gigi atau butsir kayu kecil aman digunakan anak SD untuk mengukir detail pada sabun." },
      { id: 4, type: "pg", q: "Unsur rupa dominan yang melengkung meliuk-liuk membentuk pola gelombang pada ragam hias dinamakan garis...", opts: ["Lurus horizontal", "Lengkung spiral", "Zig-zag tegak", "Patah-patah"], ans: 1, exp: "Garis yang melengkung meliuk-liuk disebut garis lengkung / spiral." },
      { id: 5, type: "pgk", q: "Pilihlah prinsip desain yang dapat menciptakan keseimbangan (balance) visual dalam karya seni rupa! (Pilih 2 jawaban benar)", opts: ["Keseimbangan Simetris", "Keseimbangan Tekstur", "Keseimbangan Asimetris", "Keseimbangan Gelap Terang"], ans: [0, 2], exp: "Prinsip keseimbangan dalam seni rupa terdiri dari keseimbangan simetris dan asimetris." },
      { id: 6, type: "pgk", q: "Pilihlah kombinasi pencampuran warna primer yang menghasilkan warna sekunder secara benar! (Pilih 2 jawaban benar)", opts: ["Merah + Kuning = Oranye", "Merah + Biru = Hijau", "Kuning + Biru = Cokelat", "Kuning + Biru = Hijau"], ans: [0, 3], exp: "Merah + Kuning = Oranye; Kuning + Biru = Hijau; Merah + Biru = Ungu." },
      { id: 7, type: "pgk", q: "Manakah pernyataan yang benar mengenai penerapan warna kontras (seperti hitam dan putih) dalam karya seni rupa? (Pilih 2 jawaban benar)", opts: ["Warna kontras membuat karya terlihat samar dan membosankan.", "Warna kontras dapat membuat objek utama tampak menonjol dan menjadi pusat perhatian.", "Perpaduan warna kontras memberikan kesan tegangan dan dinamisme visual yang kuat.", "Warna kontras selalu menghilangkan unsur garis dalam gambar."], ans: [1, 2], exp: "Warna kontras menonjolkan fokus utama dan memberi dinamisme visual." },
      { id: 8, type: "tf", q: "Tentukan BENAR atau SALAH pernyataan seni rupa berikut!", items: [
        { text: "8a. Pembagian gelap terang memberikan efek tiga dimensi dan kedalaman pada gambar dua dimensi.", ans: "Benar" },
        { text: "8b. Gelap terang hanya bisa dihasilkan apabila kita menggunakan cat minyak berwarna hitam saja.", ans: "Salah" },
        { text: "9a. Nilai estetis adalah keindahan yang dipancarkan oleh suatu karya seni rupa.", ans: "Benar" },
        { text: "9b. Apresiasi karya seni bertujuan utama untuk mencari kelemahan dan kesalahan pembuatnya saja.", ans: "Salah" }
      ], exp: "Gelap terang dapat dibuat dengan pensil/krayon/cat air; apresiasi bertujuan menghargai dan memahami nilai estetis karya." },
      { id: 10, type: "match", q: "Jodohkan bahan utama dan istilah apresiasi seni rupa berikut!", pairs: [
        { left: "10a. Cat minyak", right: "Minyak cat (terpentin) dan kanvas" },
        { left: "10b. Cat air", right: "Air bersih dan kertas gambar" },
        { left: "10c. Komposisi", right: "Tata letak dan penyusunan unsur-unsur rupa" },
        { left: "10d. Proporsi", right: "Perbandingan ukuran antarbagian objek seni" }
      ], exp: "Cat minyak memakai terpentin/kanvas; Cat air memakai air/kertas; Komposisi = tata letak; Proporsi = perbandingan ukuran." },
      { id: 11, type: "isian", q: "Karya seni rupa yang memiliki fungsi pakai dalam kehidupan sehari-hari disebut seni rupa ...", ans: ["terapan", "seni rupa terapan"], exp: "Seni rupa terapan (applied art) mengutamakan fungsi pakai selain keindahan." },
      { id: 12, type: "isian", q: "Gambar rancangan awal yang dibuat secara cepat dan tipis menggunakan pensil sebelum membuat karya lukis sesungguhnya dinamakan ...", ans: ["sketsa"], exp: "Sketsa adalah rancangan gambar awal sebelum pewarnaan." },
      { id: 13, type: "isian", q: "Pengulangan unsur seni rupa seperti garis, bentuk, atau warna secara teratur menghasilkan prinsip ...", ans: ["irama", "ritme"], exp: "Irama (ritme) tercipta dari pengulangan unsur rupa secara teratur." },
      { id: 14, type: "isian", q: "Teknik pewarnaan menggunakan cat air dengan sapuan warna yang tipis dan transparan disebut teknik ...", ans: ["akuarel", "aquarel"], exp: "Teknik akuarel menggunakan sapuan cat air tipis dan transparan." },
      { id: 15, type: "uraian", q: "Pada lukisan jalan raya, mengapa pohon di dekat depan tampak lebih besar daripada pohon yang jauh di ujung jalan? Hubungkan jawabanmu dengan konsep perspektif ruang!", keywords: ["perspektif", "jauh", "dekat", "ruang"], exp: "Karena menerapkan prinsip perspektif ruang: objek yang dekat dengan mata tampak lebih besar dan objek yang jauh tampak mengecil sehingga menimbulkan kesan kedalaman." }
    ]
  },
  {
    id: "koding_ai",
    title: "Koding & Kecerdasan Artifisial",
    icon: "🤖",
    color: "linear-gradient(135deg, #0891b2, #06b6d4)",
    questions: [
      { id: 1, type: "pg", q: "Urutan langkah-langkah yang logis dan teratur untuk menyelesaikan suatu masalah disebut ....", opts: ["Algoritma", "Password", "Internet", "Mouse"], ans: 0, exp: "Algoritma adalah urutan langkah logis dan teratur untuk menyelesaikan masalah." },
      { id: 2, type: "pg", q: "Berikut ini contoh algoritma dalam kehidupan sehari-hari adalah ....", opts: ["Bermain tanpa aturan", "Cara membuat teh: siapkan gelas, masukkan teh, tuang air panas, aduk", "Tidur tanpa jadwal", "Menonton TV seharian"], ans: 1, exp: "Langkah membuat teh secara berurutan merupakan contoh algoritma sehari-hari." },
      { id: 3, type: "pg", q: "Memecah masalah besar menjadi masalah-masalah kecil yang lebih mudah disebut ....", opts: ["Dekomposisi", "Abstraksi", "Debugging", "Coding"], ans: 0, exp: "Dekomposisi adalah memecah masalah kompleks menjadi bagian-bagian kecil." },
      { id: 4, type: "pg", q: "Ani ingin membuat jadwal piket kelas. Langkah pertama yang tepat adalah ....", opts: ["Langsung menulis nama siapa saja", "Menentukan tugas piket dan membagi anggota kelompok", "Menghapus jadwal lama tanpa dibaca", "Menunggu teman yang membuat"], ans: 1, exp: "Dalam dekomposisi pembuatan jadwal piket, langkah awal adalah menentukan tugas dan membagi anggota." },
      { id: 5, type: "pg", q: "Pola dalam berpikir komputasional artinya ....", opts: ["Menghafal semua jawaban", "Menemukan kesamaan / pengulangan dalam suatu masalah", "Mengganti komputer baru", "Bermain game terus-menerus"], ans: 1, exp: "Pengenalan pola adalah mencari kesamaan atau pengulangan dalam masalah." },
      { id: 6, type: "pg", q: "Perintah: 1) Maju 2 langkah, 2) Belok kanan, 3) Maju 1 langkah. Jika robot mengikuti perintah itu, robot akan ....", opts: ["Diam di tempat", "Bergerak sesuai urutan perintah", "Mundur terus", "Mati sendiri"], ans: 1, exp: "Robot menjalankan instruksi secara berurutan dari langkah 1 hingga 3." },
      { id: 7, type: "pg", q: "Dalam koding visual (blok), blok yang digunakan untuk mengulang perintah adalah ....", opts: ["Blok pengulangan / loop", "Blok suara saja", "Blok hapus", "Blok warna"], ans: 0, exp: "Blok loop (pengulangan) berfungsi menjalankan perintah berulang kali." },
      { id: 8, type: "pg", q: "Jika ada kesalahan dalam program sehingga program tidak berjalan benar, kesalahan itu disebut ....", opts: ["Bug", "Virus komputer", "Kabel putus", "Layar pecah"], ans: 0, exp: "Bug adalah kesalahan atau eror pada kode program." },
      { id: 9, type: "pg", q: "Proses memperbaiki kesalahan dalam program disebut ....", opts: ["Debugging", "Downloading", "Chatting", "Printing"], ans: 0, exp: "Debugging adalah proses mencari dan memperbaiki bug pada program." },
      { id: 10, type: "pg", q: "Perangkat keras (hardware) komputer di bawah ini adalah ....", opts: ["Aplikasi Paint", "Keyboard, mouse, dan monitor", "Sistem operasi Windows", "Game online"], ans: 1, exp: "Keyboard, mouse, dan monitor adalah komponen fisik (hardware) yang dapat disentuh." },
      { id: 11, type: "pg", q: "Perangkat lunak (software) komputer di bawah ini adalah ....", opts: ["Monitor", "Keyboard", "Aplikasi Scratch / Paint", "Printer"], ans: 2, exp: "Scratch dan Paint adalah program aplikasi (software)." },
      { id: 12, type: "pg", q: "Fungsi utama CPU pada komputer adalah ....", opts: ["Menyimpan foto saja", "Mengolah / memproses data dan perintah", "Menampilkan gambar", "Menghubungkan ke listrik"], ans: 1, exp: "CPU (Central Processing Unit) merupakan otak komputer yang memproses data dan perintah." },
      { id: 13, type: "pg", q: "Kecerdasan Artifisial (AI) adalah ....", opts: ["Robot yang bisa marah", "Teknologi yang membuat komputer dapat meniru cara berpikir manusia", "Komputer yang bisa tidur", "Kabel internet"], ans: 1, exp: "AI adalah teknologi kecerdasan buatan yang memungkinkan mesin meniru cara berpikir manusia." },
      { id: 14, type: "pg", q: "Contoh penggunaan AI dalam kehidupan sehari-hari adalah ....", opts: ["Asisten suara yang menjawab pertanyaan", "Buku tulis", "Pensil warna", "Papan tulis"], ans: 0, exp: "Asisten suara virtual memanfaatkan teknologi AI untuk memahami dan menjawab pertanyaan." },
      { id: 15, type: "pg", q: "Saat menggunakan internet / AI, sikap yang benar adalah ....", opts: ["Membagikan password ke teman", "Tidak membagikan data pribadi dan meminta izin guru / orang tua", "Menulis nama lengkap dan alamat rumah di internet", "Mengirim foto tanpa izin"], ans: 1, exp: "Menjaga kerahasiaan data pribadi dan meminta pendampingan guru/orang tua adalah langkah aman berinternet." },
      { id: 16, type: "pg", q: "Informasi dari AI / internet sebaiknya ....", opts: ["Langsung dipercaya semua", "Dicek kebenarannya dan dibandingkan dengan sumber lain", "Disebarkan tanpa dibaca", "Dihapus semuanya"], ans: 1, exp: "AI dapat keliru, sehingga informasinya perlu diperiksa ulang (verifikasi) dengan sumber terpercaya." },
      { id: 17, type: "pg", q: "Contoh tindakan yang TIDAK bertanggung jawab saat menggunakan teknologi digital adalah ....", opts: ["Menggunakan komputer untuk belajar", "Menonton video pembelajaran", "Mengejek teman di grup chat", "Membantu teman mencari materi"], ans: 2, exp: "Mengejek teman di ruang digital (cyberbullying) merupakan tindakan tidak bertanggung jawab." },
      { id: 18, type: "pg", q: "Untuk menjaga keamanan akun, password yang baik adalah ....", opts: ["Nama sendiri saja", "Tanggal lahir saja", "Kombinasi huruf, angka, dan simbol yang tidak mudah ditebak", "Angka 123456"], ans: 2, exp: "Kata sandi kuat memadukan huruf besar/kecil, angka, dan simbol unik." },
      { id: 19, type: "pg", q: "Jika temanmu mengirim pesan yang membuatmu tidak nyaman di internet, yang harus kamu lakukan adalah ....", opts: ["Membalas dengan ejekan", "Menyimpan sendiri dan takut bercerita", "Berhenti, simpan bukti, dan ceritakan kepada guru / orang tua", "Menyebarkan pesan itu ke semua orang"], ans: 2, exp: "Simpan bukti tangkapan layar dan segera laporkan kepada guru atau orang tua." },
      { id: 20, type: "pg", q: "Berikut ini sikap anak yang bijak dalam memanfaatkan AI untuk belajar adalah ....", opts: ["Menyalin semua jawaban AI tanpa memahami", "Memakai AI untuk membantu memahami, lalu mengerjakan sendiri", "Meminta AI mengerjakan ujian", "Tidak belajar sama sekali karena ada AI"], ans: 1, exp: "AI digunakan sebagai alat bantu memahami konsep, bukan untuk menyontek." },
      { id: 21, type: "isian", q: "Langkah-langkah yang teratur untuk menyelesaikan masalah disebut ...", ans: ["algoritma"], exp: "Algoritma adalah urutan langkah teratur untuk memecahkan masalah." },
      { id: 22, type: "isian", q: "Memecah masalah besar menjadi bagian-bagian kecil disebut ...", ans: ["dekomposisi"], exp: "Dekomposisi adalah pemecahan masalah besar menjadi bagian kecil." },
      { id: 23, type: "isian", q: "Bagian komputer yang bisa disentuh seperti keyboard dan monitor disebut ...", ans: ["hardware", "perangkat keras"], exp: "Perangkat keras (hardware) adalah komponen fisik komputer." },
      { id: 24, type: "isian", q: "Teknologi yang membuat komputer bisa meniru cara berpikir manusia disebut ...", ans: ["ai", "kecerdasan artifisial", "kecerdasan buatan"], exp: "Kecerdasan Artifisial (AI) membuat komputer meniru kecerdasan manusia." },
      { id: 25, type: "uraian", q: "Tuliskan algoritma (urutan langkah) cara menggosok gigi yang benar! Minimal 4 langkah.", keywords: ["sikat", "pasta", "gosok", "kumur"], exp: "1) Siapkan sikat dan pasta gigi; 2) Basahi sikat dan oleskan pasta gigi; 3) Gosok seluruh permukaan gigi secara merata; 4) Berkumur hingga bersih dan bilas sikat." }
    ]
  },
  {
    id: "mulok_sumbawa",
    title: "Mulok (Budaya Sumbawa)",
    icon: "🏛️",
    color: "linear-gradient(135deg, #15803d, #22c55e)",
    questions: [
      { id: 1, type: "pg", q: "Salah satu peninggalan sejarah Kesultanan Sumbawa yang menjadi kebanggaan masyarakat Sumbawa adalah ....", opts: ["Candi Borobudur", "Istana Dalam Loka", "Istana Maimun", "Keraton Yogyakarta"], ans: 1, exp: "Istana Dalam Loka adalah istana kayu bersejarah kebanggaan Kesultanan Sumbawa." },
      { id: 2, type: "pg", q: "Istana Dalam Loka dibangun pada tahun 1885 pada masa pemerintahan ....", opts: ["Sultan Muhammad Jalaluddin Syah III", "Sultan Hasanuddin", "Sultan Agung", "Sultan Iskandar Muda"], ans: 0, exp: "Istana Dalam Loka dibangun pada tahun 1885 oleh Sultan Muhammad Jalaluddin Syah III." },
      { id: 3, type: "pg", q: "Salah satu bangunan bersejarah di Kabupaten Sumbawa yang dikenal sebagai tempat penyimpanan benda-benda pusaka Kesultanan Sumbawa adalah ....", opts: ["Istana Bala Kuning", "Monumen Nasional", "Benteng Rotterdam", "Candi Prambanan"], ans: 0, exp: "Istana Bala Kuning menyimpan berbagai benda pusaka Kesultanan Sumbawa." },
      { id: 4, type: "pg", q: "Tradisi masyarakat Sumbawa yang menggunakan kerbau untuk perlombaan di sawah berlumpur disebut ....", opts: ["Bau Nyale", "Barapan Kebo", "Karapan Sapi", "Pacu Jalur"], ans: 1, exp: "Barapan Kebo adalah tradisi balapan kerbau di sawah berlumpur khas Sumbawa." },
      { id: 5, type: "pg", q: "Salah satu objek wisata alam terkenal di Kabupaten Sumbawa yang memiliki hutan tropis dan keindahan bawah laut adalah ....", opts: ["Pulau Moyo", "Pulau Bali", "Pulau Komodo", "Pulau Lombok"], ans: 0, exp: "Pulau Moyo terletak di Kabupaten Sumbawa dengan keindahan hutan tropis dan taman laut." },
      { id: 6, type: "pg", q: "Air terjun bertingkat yang menjadi daya tarik wisata di Pulau Moyo adalah ....", opts: ["Air Terjun Tiu Kelep", "Air Terjun Mata Jitu", "Air Terjun Sendang Gile", "Air Terjun Benang Kelambu"], ans: 1, exp: "Air Terjun Mata Jitu merupakan air terjun berundak terkenal di Pulau Moyo." },
      { id: 7, type: "pgk", q: "Pernyataan yang benar mengenai Istana Dalam Loka adalah .... (Pilih 3 jawaban benar)", opts: ["Dibangun pada tahun 1885.", "Dibangun pada masa Sultan Muhammad Jalaluddin Syah III.", "Memiliki 99 tiang kayu.", "Merupakan bangunan peninggalan Kerajaan Majapahit."], ans: [0, 1, 2], exp: "Istana Dalam Loka dibangun tahun 1885 pada masa Sultan Muhammad Jalaluddin Syah III dan ditopang 99 tiang kayu." },
      { id: 8, type: "pgk", q: "Berikut ini yang termasuk situs atau bangunan bersejarah dan budaya di Kabupaten Sumbawa adalah .... (Pilih 3 jawaban benar)", opts: ["Istana Dalam Loka.", "Istana Bala Kuning.", "Liang Petang.", "Candi Borobudur."], ans: [0, 1, 2], exp: "Istana Dalam Loka, Istana Bala Kuning, dan Liang Petang berada di Kabupaten Sumbawa." },
      { id: 9, type: "pgk", q: "Berikut ini merupakan kegiatan atau tradisi budaya yang dikenal di Kabupaten Sumbawa adalah .... (Pilih 3 jawaban benar)", opts: ["Barapan Kebo.", "Main Jaran (pacuan kuda).", "Sakeco.", "Karapan Sapi Madura."], ans: [0, 1, 2], exp: "Barapan Kebo, Main Jaran, dan kesenian tutur Sakeco adalah budaya khas Sumbawa." },
      { id: 10, type: "pgk", q: "Kegiatan budaya yang dapat ditemukan di Desa Poto, Kecamatan Moyo Hilir adalah .... (Pilih 3 jawaban benar)", opts: ["Tenunan tradisional.", "Pembuatan gerabah.", "Permainan rakyat dan pacuan kuda.", "Pembuatan kapal pesiar modern sebagai tradisi utama."], ans: [0, 1, 2], exp: "Desa Poto terkenal dengan tenun tradisional, gerabah, dan permainan rakyat." },
      { id: 11, type: "pgk", q: "Berikut ini merupakan objek wisata alam yang terdapat di Kabupaten Sumbawa adalah .... (Pilih 3 jawaban benar)", opts: ["Pantai Kencana.", "Pantai Saliper Ate.", "Pulau Moyo.", "Candi Borobudur."], ans: [0, 1, 2], exp: "Pantai Kencana, Pantai Saliper Ate, dan Pulau Moyo adalah wisata alam Sumbawa." },
      { id: 12, type: "pgk", q: "Tindakan yang tepat untuk melestarikan situs budaya dan sejarah Sumbawa adalah .... (Pilih 3 jawaban benar)", opts: ["Tidak mencoret-coret bangunan bersejarah.", "Menjaga kebersihan lingkungan situs.", "Merusak benda-benda peninggalan sejarah.", "Mempelajari sejarah peninggalan Kesultanan Sumbawa."], ans: [0, 1, 3], exp: "Melestarikan situs dilakukan dengan menjaga kebersihan, tidak mencoret-coret, dan mempelajari sejarahnya." },
      { id: 13, type: "uraian", q: "Jelaskan hubungan antara keberadaan Istana Dalam Loka dengan sejarah dan identitas masyarakat Kabupaten Sumbawa! Mengapa bangunan tersebut perlu dilestarikan?", keywords: ["kesultanan", "identitas", "kebanggaan", "generasi"], exp: "Istana Dalam Loka adalah bukti sejarah Kesultanan Sumbawa serta identitas kebanggaan masyarakat Samawa yang harus dilestarikan agar generasi mendatang mengenal sejarah daerahnya." },
      { id: 14, type: "uraian", q: "Desa Poto dikenal dengan kerajinan tenun tradisional dan pembuatan gerabah. Jelaskan hubungan antara kegiatan wisata budaya dengan peningkatan ekonomi masyarakat setempat!", keywords: ["penghasilan", "usaha", "wisatawan", "tenun"], exp: "Wisatawan yang berkunjung membeli produk tenun dan gerabah sehingga membuka peluang usaha dan menambah penghasilan pengrajin lokal." }
    ]
  }
];

let currentSubject = null;
let timerInterval = null;
let timeLeft = 90 * 60;
let isSubmitted = false;
let isRemedialMode = false;
let userAnswers = {};
let questionStatus = {};
let completedScores = {};

function renderSubjectGrid() {
  const grid = document.getElementById("subject-grid");
  grid.innerHTML = "";
  SUBJECTS.forEach(sub => {
    const scoreBadge = completedScores[sub.id] !== undefined
      ? `<span class="status-pill">✅ Nilai: ${completedScores[sub.id]}</span>`
      : `<span class="status-pill">⏱️ 90 Menit</span>`;
    grid.innerHTML += `
      <div class="subject-card" style="background:${sub.color}" onclick="startSubject('${sub.id}')">
        ${scoreBadge}
        <div>
          <div class="icon">${sub.icon}</div>
          <h3>${sub.title}</h3>
        </div>
        <div class="meta">${sub.questions.length} Butir Soal • Kelas V</div>
      </div>
    `;
  });
}

function startSubject(subId) {
  const nameInput = document.getElementById("student-name").value.trim();
  const absenInput = document.getElementById("student-absen").value.trim();
  if (!nameInput || !absenInput) {
    alert("⚠️ Silakan isi Nama Lengkap dan Nomor Absen terlebih dahulu ya!");
    document.getElementById("student-name").focus();
    return;
  }

  currentSubject = SUBJECTS.find(s => s.id === subId);
  userAnswers = {};
  questionStatus = {};
  isSubmitted = false;
  isRemedialMode = false;
  timeLeft = 90 * 60;

  document.getElementById("home-view").classList.add("hidden");
  document.getElementById("exam-view").classList.remove("hidden");
  document.getElementById("result-section").classList.add("hidden");
  document.getElementById("remedial-banner").classList.add("hidden");
  document.getElementById("exam-actions").classList.remove("hidden");
  document.getElementById("btn-submit-exam").innerHTML = "✅ Selesai & Lihat Nilai";

  document.getElementById("exam-student-label").textContent = `Murid: ${nameInput} (Absen: ${absenInput})`;
  document.getElementById("exam-subject-title").textContent = `${currentSubject.icon} ${currentSubject.title}`;

  renderQuestions();
  startTimer();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startTimer() {
  clearInterval(timerInterval);
  updateTimerUI();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      alert("⏰ Waktu 90 menit telah habis! Jawabanmu akan dikumpulkan otomatis.");
      submitExam();
    }
  }, 1000);
}

function updateTimerUI() {
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const el = document.getElementById("timer-display");
  el.textContent = `⏱️ ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  el.className = "timer-box " + (mins > 15 ? "safe" : mins > 5 ? "warn" : "");
}

function backToHome() {
  if (!isSubmitted && !confirm("Yakin kembali ke Beranda? Progres ujian saat ini belum disimpan.")) return;
  clearInterval(timerInterval);
  document.getElementById("exam-view").classList.add("hidden");
  document.getElementById("home-view").classList.remove("hidden");
  renderSubjectGrid();
}

function renderQuestions() {
  const container = document.getElementById("questions-container");
  container.innerHTML = "";

  currentSubject.questions.forEach((q, idx) => {
    if (isRemedialMode && questionStatus[q.id] === true) return;

    const typeLabels = {
      pg: "Pilihan Ganda",
      pgk: "Pilihan Ganda Kompleks",
      isian: "Isian Singkat",
      uraian: "Uraian Analisis",
      match: "Menjodohkan",
      tf: "Benar / Salah"
    };

    let inputHTML = "";

    if (q.type === "pg") {
      const letters = ["A", "B", "C", "D", "E"];
      inputHTML = `<div class="opt-list">` + q.opts.map((opt, i) => `
        <label class="opt-label">
          <input type="radio" name="q_${q.id}" value="${i}" ${userAnswers[q.id] === i ? "checked" : ""} ${isSubmitted && !isRemedialMode ? "disabled" : ""} onchange="userAnswers[${q.id}]=${i}">
          <span><strong>${letters[i]}.</strong> ${opt}</span>
        </label>
      `).join("") + `</div>`;
    } else if (q.type === "pgk") {
      const letters = ["A", "B", "C", "D", "E"];
      const saved = userAnswers[q.id] || [];
      inputHTML = `<div class="opt-list">` + q.opts.map((opt, i) => `
        <label class="opt-label">
          <input type="checkbox" value="${i}" ${saved.includes(i) ? "checked" : ""} ${isSubmitted && !isRemedialMode ? "disabled" : ""} onchange="togglePGK(${q.id}, ${i}, this.checked)">
          <span><strong>${letters[i]}.</strong> ${opt}</span>
        </label>
      `).join("") + `</div>`;
    } else if (q.type === "isian") {
      const val = userAnswers[q.id] || "";
      inputHTML = `<input type="text" class="text-answer" placeholder="Ketik jawaban singkatmu di sini..." value="${val}" ${isSubmitted && !isRemedialMode ? "disabled" : ""} oninput="userAnswers[${q.id}]=this.value">`;
    } else if (q.type === "uraian") {
      const val = userAnswers[q.id] || "";
      inputHTML = `<textarea class="text-answer" placeholder="Tuliskan jawaban uraian beserta alasanmu dengan lengkap..." ${isSubmitted && !isRemedialMode ? "disabled" : ""} oninput="userAnswers[${q.id}]=this.value">${val}</textarea>`;
    } else if (q.type === "match") {
      const rightOptions = [...q.pairs.map(p => p.right)].sort();
      const saved = userAnswers[q.id] || {};
      inputHTML = `<table class="mini-table">
        <tr><th>Pernyataan / Premis</th><th>Pasangan Jawaban</th></tr>
        ${q.pairs.map((p, pIdx) => `
          <tr>
            <td>${p.left}</td>
            <td>
              <select class="match-select" ${isSubmitted && !isRemedialMode ? "disabled" : ""} onchange="setMatch(${q.id}, ${pIdx}, this.value)">
                <option value="">-- Pilih Jawaban --</option>
                ${rightOptions.map(ro => `<option value="${ro}" ${saved[pIdx] === ro ? "selected" : ""}>${ro}</option>`).join("")}
              </select>
            </td>
          </tr>
        `).join("")}
      </table>`;
    } else if (q.type === "tf") {
      const saved = userAnswers[q.id] || {};
      inputHTML = `<table class="mini-table">
        <tr><th>Pernyataan</th><th style="width:140px;">Pilihan</th></tr>
        ${q.items.map((it, iIdx) => `
          <tr>
            <td>${it.text}</td>
            <td>
              <select class="match-select" ${isSubmitted && !isRemedialMode ? "disabled" : ""} onchange="setTF(${q.id}, ${iIdx}, this.value)">
                <option value="">-- Pilih --</option>
                <option value="Benar" ${saved[iIdx] === "Benar" ? "selected" : ""}>Benar</option>
                <option value="Salah" ${saved[iIdx] === "Salah" ? "selected" : ""}>Salah</option>
              </select>
            </td>
          </tr>
        `).join("")}
      </table>`;
    }

    let feedbackHTML = "";
    let cardStateClass = "";
    if (isSubmitted && !isRemedialMode) {
      const st = questionStatus[q.id];
      if (st === true) {
        cardStateClass = "correct-box";
        feedbackHTML = `<div class="pembahasan-box" style="border-color:#10b981; background:#ecfdf5;">
          <span class="status-tag tag-benar">✅ JAWABAN KAMU BENAR</span>
          <div><strong>Pembahasan:</strong> ${q.exp}</div>
        </div>`;
      } else {
        cardStateClass = "wrong-box";
        feedbackHTML = `<div class="pembahasan-box">
          <span class="status-tag tag-salah">❌ PERLU DIPERBAIKI / BELUM TEPAT</span>
          <div><strong>Pembahasan:</strong> ${q.exp}</div>
        </div>`;
      }
    }

    container.innerHTML += `
      <div class="q-item ${cardStateClass}" id="card_q_${q.id}">
        <div class="q-header">
          <span class="q-num">Soal No. ${idx + 1}</span>
          <span class="q-type">${typeLabels[q.type]}</span>
        </div>
        ${q.stimulus ? `<div class="q-stimulus">${q.stimulus}</div>` : ""}
        <div class="q-text">${q.q}</div>
        ${inputHTML}
        ${feedbackHTML}
      </div>
    `;
  });
}

function togglePGK(qId, optIdx, checked) {
  if (!userAnswers[qId]) userAnswers[qId] = [];
  if (checked) {
    if (!userAnswers[qId].includes(optIdx)) userAnswers[qId].push(optIdx);
  } else {
    userAnswers[qId] = userAnswers[qId].filter(i => i !== optIdx);
  }
}

function setMatch(qId, pIdx, val) {
  if (!userAnswers[qId]) userAnswers[qId] = {};
  userAnswers[qId][pIdx] = val;
}

function setTF(qId, iIdx, val) {
  if (!userAnswers[qId]) userAnswers[qId] = {};
  userAnswers[qId][iIdx] = val;
}

function submitExam() {
  clearInterval(timerInterval);
  isSubmitted = true;
  isRemedialMode = false;

  let earnedPoints = 0;
  let maxPoints = 0;
  let wrongCount = 0;

  currentSubject.questions.forEach(q => {
    const weight = q.type === "uraian" ? 4 : (q.type === "pgk" || q.type === "match" || q.type === "tf") ? 3 : 2;
    maxPoints += weight;

    let isCorrect = false;
    const ans = userAnswers[q.id];

    if (q.type === "pg") {
      isCorrect = ans === q.ans;
    } else if (q.type === "pgk") {
      const uArr = (ans || []).slice().sort();
      const kArr = q.ans.slice().sort();
      isCorrect = uArr.length === kArr.length && uArr.every((v, i) => v === kArr[i]);
    } else if (q.type === "isian") {
      const clean = (ans || "").toString().trim().toLowerCase();
      isCorrect = q.ans.some(k => clean === k.toLowerCase() || (clean.length > 2 && clean.includes(k.toLowerCase())));
    } else if (q.type === "match") {
      const uObj = ans || {};
      isCorrect = q.pairs.every((p, idx) => uObj[idx] === p.right);
    } else if (q.type === "tf") {
      const uObj = ans || {};
      isCorrect = q.items.every((it, idx) => uObj[idx] === it.ans);
    } else if (q.type === "uraian") {
      const clean = (ans || "").toString().trim().toLowerCase();
      const matched = q.keywords.filter(kw => clean.includes(kw.toLowerCase())).length;
      isCorrect = matched >= Math.min(2, q.keywords.length) && clean.length >= 12;
    }

    questionStatus[q.id] = isCorrect;
    if (isCorrect) {
      earnedPoints += weight;
    } else {
      wrongCount++;
    }
  });

  const finalScore = Math.round((earnedPoints / maxPoints) * 100);
  completedScores[currentSubject.id] = finalScore;

  renderQuestions();

  document.getElementById("exam-actions").classList.add("hidden");
  document.getElementById("remedial-banner").classList.add("hidden");
  document.getElementById("result-section").classList.remove("hidden");

  const correctCount = currentSubject.questions.length - wrongCount;
  document.getElementById("score-summary-text").innerHTML =
    `Skor Akhir: <span style="font-size:1.6rem; color:var(--primary);">${finalScore}</span> / 100 &nbsp;|&nbsp; Benar: <strong>${correctCount}</strong> soal, Perlu Perbaikan: <strong style="color:var(--danger);">${wrongCount}</strong> soal`;

  const btnRemedial = document.getElementById("btn-remedial");
  if (wrongCount === 0) {
    btnRemedial.classList.add("hidden");
  } else {
    btnRemedial.classList.remove("hidden");
    btnRemedial.textContent = `🔄 Perbaiki ${wrongCount} Soal yang Salah`;
  }

  const sName = document.getElementById("student-name").value.trim().toUpperCase();
  const sAbsen = document.getElementById("student-absen").value.trim();
  const sDate = document.getElementById("student-date").value.trim();

  document.getElementById("cert-student-name").textContent = sName;
  document.getElementById("cert-student-meta").textContent = `Kelas V (Lima) • No. Absen: ${sAbsen} • SD Negeri Usar Beru`;
  document.getElementById("cert-subject-name").textContent = currentSubject.title.toUpperCase();
  document.getElementById("cert-final-score").textContent = finalScore;
  document.getElementById("cert-date-text").textContent = `Usar Beru, ${sDate}`;

  let pred = "PERLU BIMBINGAN";
  if (finalScore >= 90) pred = "PREDIKAT: SANGAT BAIK (A)";
  else if (finalScore >= 75) pred = "PREDIKAT: BAIK (B)";
  else if (finalScore >= 60) pred = "PREDIKAT: CUKUP (C)";
  document.getElementById("cert-predicate").textContent = pred;

  document.getElementById("result-section").scrollIntoView({ behavior: "smooth" });
}

function startRemedial() {
  isRemedialMode = true;
  document.getElementById("result-section").classList.add("hidden");
  document.getElementById("remedial-banner").classList.remove("hidden");
  document.getElementById("exam-actions").classList.remove("hidden");
  document.getElementById("btn-submit-exam").innerHTML = "✨ Simpan & Nilai Perbaikan";

  renderQuestions();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function downloadCertificate() {
  const certEl = document.getElementById("certificate-area");
  const sName = document.getElementById("student-name").value.trim().replace(/\s+/g, "_");
  html2canvas(certEl, { scale: 2, backgroundColor: "#fffdf7" }).then(canvas => {
    const link = document.createElement("a");
    link.download = `Sertifikat_SAS_${currentSubject.id}_${sName}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
}

renderSubjectGrid();
