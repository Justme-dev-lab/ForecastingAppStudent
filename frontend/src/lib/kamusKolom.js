// Dihasilkan dari Ketentuan_Kolom.xlsx, aturan unggah backend, dan daftar fitur model. Jangan diedit manual.
export const KAMUS_KOLOM = {
 "kd_siswa": {
  "arti": "Kode unik siswa.",
  "tipe": "Teks",
  "isi": "Kode apa saja asalkan unik. Tidak boleh ganda dalam satu berkas.",
  "wajib": true,
  "dipakai": false
 },
 "tahun": {
  "arti": "Tahun data.",
  "tipe": "Angka",
  "isi": "4 digit, misalnya 2025.",
  "wajib": true,
  "dipakai": false
 },
 "lit": {
  "arti": "Skor literasi siswa.",
  "tipe": "Angka",
  "isi": "0 sampai 100. Desimal boleh memakai titik atau koma.",
  "wajib": true,
  "dipakai": false
 },
 "num": {
  "arti": "Skor numerasi siswa.",
  "tipe": "Angka",
  "isi": "0 sampai 100. Desimal boleh memakai titik atau koma.",
  "wajib": true,
  "dipakai": false
 },
 "kd_sekolah": {
  "arti": "Kode sekolah (NPSN).",
  "tipe": "Teks",
  "isi": "Boleh dikosongkan. Bila diisi harus sama dengan NPSN sekolah Anda.",
  "wajib": false,
  "dipakai": false
 },
 "jenis_sek": {
  "arti": "Jenis satuan pendidikan.",
  "tipe": "Kategori",
  "isi": "Pilih salah satu, tulis huruf kecil.",
  "nilai": [
   "sma",
   "smk",
   "ma",
   "paket c",
   "pps ulya",
   "smagk",
   "smtk"
  ],
  "wajib": false,
  "dipakai": true
 },
 "sts_sek": {
  "arti": "Status pengelolaan sekolah.",
  "tipe": "Kategori",
  "isi": "Tulis kata lengkap dengan huruf kecil. Singkatan N atau S tidak diterima.",
  "nilai": [
   "negeri",
   "swasta"
  ],
  "wajib": false,
  "dipakai": true
 },
 "kurikulum": {
  "arti": "Kurikulum yang diterapkan sekolah.",
  "tipe": "Kategori",
  "isi": "Pilih salah satu, tulis huruf kecil. Model hanya mengenal kurikulum 2013 dan kurikulum merdeka.",
  "nilai": [
   "kurikulum 2013",
   "kurikulum merdeka",
   "kurikulum darurat"
  ],
  "wajib": false,
  "dipakai": true
 },
 "daerah_khusus": {
  "arti": "Apakah sekolah berada di daerah khusus (kondisi geografis sulit).",
  "tipe": "Kategori",
  "isi": "Tulis ya atau tidak, huruf kecil.",
  "nilai": [
   "ya",
   "tidak"
  ],
  "wajib": false,
  "dipakai": true
 },
 "kd_kokab": {
  "arti": "Kode kabupaten/kota lokasi sekolah.",
  "tipe": "Kode",
  "isi": "Kode angka kabupaten/kota sesuai kamus data.",
  "nilai": null,
  "wajib": false,
  "dipakai": true
 },
 "wilayah_bagian": {
  "arti": "Wilayah menurut zona waktu Indonesia.",
  "tipe": "Kategori",
  "isi": "Pilih salah satu, tulis huruf kecil.",
  "nilai": [
   "indonesia barat",
   "indonesia tengah",
   "indonesia timur"
  ],
  "wajib": false,
  "dipakai": true
 },
 "jenis_wilayah": {
  "arti": "Bentuk wilayah tempat sekolah berada.",
  "tipe": "Kategori",
  "isi": "Pilih salah satu, tulis huruf kecil.",
  "nilai": [
   "kabupaten",
   "kota"
  ],
  "wajib": false,
  "dipakai": true
 },
 "status_wilayah": {
  "arti": "Kondisi wilayah sekolah.",
  "tipe": "Kategori",
  "isi": "Urban berarti perkotaan, rural berarti perdesaan. Tulis huruf kecil.",
  "nilai": [
   "urban",
   "rural"
  ],
  "wajib": false,
  "dipakai": true
 },
 "proporsi_pendidik_min_s1": {
  "arti": "Persentase guru berpendidikan minimal S1 dari seluruh guru.",
  "tipe": "Angka",
  "isi": "Persen, 0 sampai 100.",
  "wajib": false,
  "dipakai": true
 },
 "proporsi_pendidik_sertifikasi": {
  "arti": "Persentase guru bersertifikat pendidik dari seluruh guru.",
  "tipe": "Angka",
  "isi": "Persen, 0 sampai 100.",
  "wajib": false,
  "dipakai": true
 },
 "rasio_siswa_penerima_pip": {
  "arti": "Persentase siswa penerima Program Indonesia Pintar (PIP) dari seluruh siswa.",
  "tipe": "Angka",
  "isi": "Persen, 0 sampai 100.",
  "wajib": false,
  "dipakai": true
 },
 "jumlah_peserta_didik": {
  "arti": "Total siswa di sekolah.",
  "tipe": "Angka",
  "isi": "Bilangan bulat, 0 atau lebih.",
  "wajib": false,
  "dipakai": true
 },
 "jumlah_pendidik": {
  "arti": "Total guru di sekolah.",
  "tipe": "Angka",
  "isi": "Bilangan bulat, 0 atau lebih.",
  "wajib": false,
  "dipakai": true
 },
 "jumlah_r_kelas": {
  "arti": "Banyaknya ruang kelas.",
  "tipe": "Angka",
  "isi": "Bilangan bulat, 0 atau lebih.",
  "wajib": false,
  "dipakai": true
 },
 "jumlah_komp_milik": {
  "arti": "Banyaknya komputer milik sekolah.",
  "tipe": "Angka",
  "isi": "Bilangan bulat, 0 atau lebih.",
  "wajib": false,
  "dipakai": true
 },
 "jumlah_perpus": {
  "arti": "Banyaknya perpustakaan.",
  "tipe": "Angka",
  "isi": "Bilangan bulat, 0 atau lebih.",
  "wajib": false,
  "dipakai": true
 },
 "jumlah_rombel": {
  "arti": "Banyaknya kelas (rombongan belajar).",
  "tipe": "Angka",
  "isi": "Bilangan bulat, 0 atau lebih.",
  "wajib": false,
  "dipakai": true
 },
 "jumlah_siswa_rombel": {
  "arti": "Banyaknya siswa dalam satu kelas sasaran Asesmen Nasional (kelas V, VIII, atau XI).",
  "tipe": "Angka",
  "isi": "Bilangan bulat, 0 atau lebih.",
  "wajib": false,
  "dipakai": true
 },
 "jumlah_siswa_penerima_pip": {
  "arti": "Banyaknya siswa penerima PIP.",
  "tipe": "Angka",
  "isi": "Bilangan bulat, 0 atau lebih.",
  "wajib": false,
  "dipakai": true
 },
 "rasio_pendidik_peserta_didik": {
  "arti": "Perbandingan jumlah guru dengan jumlah siswa.",
  "tipe": "Angka",
  "isi": "Angka perbandingan.",
  "catatan": "Satuan di kamus data tidak jelas (tertulis 0%-100%). Di data pelatihan nilai tengahnya sekitar 13,5, kemungkinan jumlah siswa per guru. Samakan dengan data sumber Anda.",
  "wajib": false,
  "dipakai": true
 },
 "ketersediaan_internet": {
  "arti": "Apakah sekolah memiliki sambungan internet.",
  "tipe": "Kategori",
  "isi": "Tulis ada atau tidak ada, huruf kecil.",
  "nilai": [
   "ada",
   "tidak ada"
  ],
  "wajib": false,
  "dipakai": true
 },
 "ketersediaan_listrik": {
  "arti": "Apakah sekolah memiliki listrik.",
  "tipe": "Kategori",
  "isi": "Tulis ada atau tidak ada, huruf kecil.",
  "nilai": [
   "ada",
   "tidak ada"
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg1": {
  "arti": "Apakah kamu perempuan atau laki-laki?",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A1/P",
    "Perempuan"
   ],
   [
    "B1/L",
    "Laki-laki"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg2": {
  "arti": "Ada berapa keluarga yang tinggal bersama di rumahmu?",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A1",
    "Hanya keluarga intiku sendiri (orang tua dan saudara kandungku saja)"
   ],
   [
    "B1",
    "Keluargaku bersama satu keluarga lain"
   ],
   [
    "C1",
    "Keluargaku bersama dua keluarga lain"
   ],
   [
    "D1",
    "Keluargaku bersama tiga atau lebih keluarga lain"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg3": {
  "arti": "Apa jenjang sekolah tertinggi yang diselesaikan ayahmu?",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A1",
    "SD"
   ],
   [
    "B1",
    "SMP"
   ],
   [
    "C1",
    "SMA/SMK"
   ],
   [
    "D1",
    "Diploma (D1, D2, atau D3)"
   ],
   [
    "E1",
    "Sarjana (S1)"
   ],
   [
    "F1",
    "Master (S2)"
   ],
   [
    "G1",
    "Doktor (S3)"
   ],
   [
    "H1",
    "Tidak Tahu"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg4": {
  "arti": "Apa jenjang sekolah tertinggi yang diselesaikan ibumu?",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A1",
    "SD"
   ],
   [
    "B1",
    "SMP"
   ],
   [
    "C1",
    "SMA/SMK"
   ],
   [
    "D1",
    "Diploma (D1, D2, atau D3)"
   ],
   [
    "E1",
    "Sarjana (S1)"
   ],
   [
    "F1",
    "Master (S2)"
   ],
   [
    "G1",
    "Doktor (S3)"
   ],
   [
    "H1",
    "Tidak Tahu"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg5": {
  "arti": "Apa pekerjaan ayahmu?",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A1",
    "Tidak bekerja (termasuk jika sudah meninggal), mengurus rumah tangga (termasuk ibu rumah tangga), atau kerja serabutan (tidak jelas)"
   ],
   [
    "B1",
    "Pensiunan dari karyawan pemerintah, perusahaan swasta, militer, atau polisi"
   ],
   [
    "C1",
    "Anggota militer (TNI/tentara) atau polisi (Polri)"
   ],
   [
    "D1",
    "Perwira militer (TNI/tentara) atau polisi (Polri)"
   ],
   [
    "E1",
    "Buruh pabrik/tani/tambang, asisten/pembantu rumah tangga, pengemudi/sopir (termasuk taksi online), petugas keamanan, petugas kebersihan, dan karyawan usaha kecil (pelayan toko, mini market, dll)"
   ],
   [
    "F1",
    "Bekerja mandiri dengan keterampilan khusus (seperti montir bengkel, penjahit, tukang kayu, bertani di ladang sendiri, nelayan dengan kapal sendiri, dll.)"
   ],
   [
    "G1",
    "Tenaga pemasaran (seperti sales, marketing)"
   ],
   [
    "H1",
    "Pekerja administratif (seperti sekretaris, tata usaha, receptionist, front office, costumer service) di kantor pemerintah (termasuk PNS), di perusahaan BUMN, dan di perusahaan swasta."
   ],
   [
    "I1",
    "Manajer atau pemimpin/kepala/pejabat di kantor pemerintah, perusahaan BUMN, atau perusahaan swasta."
   ],
   [
    "J1",
    "Profesional (seperti dosen, guru, dokter, bidan, pengacara, jaksa, insinyur/engineer, musisi, nakoda kapal, pilot, dll.)"
   ],
   [
    "K1",
    "Anggota legislatif (DPR atau DPRD) atau pemimpin pemerintah (seperti gubernur, walikota, bupati)"
   ],
   [
    "L1",
    "Pemilik usaha kecil (seperti pemilik toko kecil, bengkel, warung, pemilik rental mobil, dll.)"
   ],
   [
    "M1",
    "Pemilik perusahaan besar (seperti pabrik besar, restoran besar, toko dengan banyak cabang, dll."
   ],
   [
    "N1",
    "Tidak tahu."
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg6": {
  "arti": "Apa pekerjaan ibumu?",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A1",
    "Tidak bekerja (termasuk jika sudah meninggal), mengurus rumah tangga (termasuk ibu rumah tangga), atau kerja serabutan (tidak jelas)"
   ],
   [
    "B1",
    "Pensiunan dari karyawan pemerintah, perusahaan swasta, militer, atau polisi"
   ],
   [
    "C1",
    "Anggota militer (TNI/tentara) atau polisi (Polri)"
   ],
   [
    "D1",
    "Perwira militer (TNI/tentara) atau polisi (Polri)"
   ],
   [
    "E1",
    "Buruh pabrik/tani/tambang, asisten/pembantu rumah tangga, pengemudi/sopir (termasuk taksi online), petugas keamanan, petugas kebersihan, dan karyawan usaha kecil (pelayan toko, mini market, dll)"
   ],
   [
    "F1",
    "Bekerja mandiri dengan keterampilan khusus (seperti montir bengkel, penjahit, tukang kayu, bertani di ladang sendiri, nelayan dengan kapal sendiri, dll.)"
   ],
   [
    "G1",
    "Tenaga pemasaran (seperti sales, marketing)"
   ],
   [
    "H1",
    "Pekerja administratif (seperti sekretaris, tata usaha, receptionist, front office, costumer service) di kantor pemerintah (termasuk PNS), di perusahaan BUMN, dan di perusahaan swasta."
   ],
   [
    "I1",
    "Manajer atau pemimpin/kepala/pejabat di kantor pemerintah, perusahaan BUMN, atau perusahaan swasta."
   ],
   [
    "J1",
    "Profesional (seperti dosen, guru, dokter, bidan, pengacara, jaksa, insinyur/engineer, musisi, nakoda kapal, pilot, dll.)"
   ],
   [
    "K1",
    "Anggota legislatif (DPR atau DPRD) atau pemimpin pemerintah (seperti gubernur, walikota, bupati)"
   ],
   [
    "L1",
    "Pemilik usaha kecil (seperti pemilik toko kecil, bengkel, warung, pemilik rental mobil, dll.)"
   ],
   [
    "M1",
    "Pemilik perusahaan besar (seperti pabrik besar, restoran besar, toko dengan banyak cabang, dll."
   ],
   [
    "N1",
    "Tidak tahu."
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg7": {
  "arti": "Kepemilikan Meja belajar di rumah",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A1",
    "Tidak ada"
   ],
   [
    "B1",
    "Ada"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg8": {
  "arti": "Kamar tidur untuk dirimu sendiri (tidak berbagi dengan saudara atau orang lain)",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A2",
    "Tidak ada"
   ],
   [
    "B2",
    "Ada"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg9": {
  "arti": "Tempat belajar yang tenang di rumah",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A3",
    "Tidak ada"
   ],
   [
    "B3",
    "Ada"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg10": {
  "arti": "Listrik dan lampu untuk belajar di rumah pada malam hari",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A4",
    "Tidak ada"
   ],
   [
    "B4",
    "Ada"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg11": {
  "arti": "Komputer, laptop, atau tablet yang bisa kamu pakai untuk keperluan belajar atau tugas sekolah",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A5",
    "Tidak ada"
   ],
   [
    "B5",
    "Ada"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg12": {
  "arti": "Kepemilikan perangkat lunak (software atau program komputer) pendidikan",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A6",
    "Tidak ada"
   ],
   [
    "B6",
    "Ada"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg15": {
  "arti": "Kepemilikan buku-buku fiksi/sastra seperti novel, kumpulan cerpen, atau kumpulan puisi",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A1",
    "Tidak ada"
   ],
   [
    "B1",
    "Kira-kira 1-10 buku"
   ],
   [
    "C1",
    "Kira-kira 11-25 buku"
   ],
   [
    "D1",
    "Kira-kira 26-100 buku"
   ],
   [
    "E1",
    "Kira-kira lebih dari 100 buku"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg16": {
  "arti": "Kepemilikan buku-buku tentang sains atau teknologi",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A2",
    "Tidak ada"
   ],
   [
    "B2",
    "Kira-kira 1-10 buku"
   ],
   [
    "C2",
    "Kira-kira 11-25 buku"
   ],
   [
    "D2",
    "Kira-kira 26-100 buku"
   ],
   [
    "E2",
    "Kira-kira lebih dari 100 buku"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg17": {
  "arti": "Kepemilikan buku-buku tentang seni, musik, atau desain",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A3",
    "Tidak ada"
   ],
   [
    "B3",
    "Kira-kira 1-10 buku"
   ],
   [
    "C3",
    "Kira-kira 11-25 buku"
   ],
   [
    "D3",
    "Kira-kira 26-100 buku"
   ],
   [
    "E3",
    "Kira-kira lebih dari 100 buku"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg18": {
  "arti": "Kepemilikan buku-buku tentang bahasa, termasuk kamus",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A4",
    "Tidak ada"
   ],
   [
    "B4",
    "Kira-kira 1-10 buku"
   ],
   [
    "C4",
    "Kira-kira 11-25 buku"
   ],
   [
    "D4",
    "Kira-kira 26-100 buku"
   ],
   [
    "E4",
    "Kira-kira lebih dari 100 buku"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg19": {
  "arti": "Kepemilikan buku-buku yang bisa membantumu mengerjakan tugas-tugas sekolah",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A5",
    "Tidak ada"
   ],
   [
    "B5",
    "Kira-kira 1-10 buku"
   ],
   [
    "C5",
    "Kira-kira 11-25 buku"
   ],
   [
    "D5",
    "Kira-kira 26-100 buku"
   ],
   [
    "E5",
    "Kira-kira lebih dari 100 buku"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg20": {
  "arti": "Kepemilikan televisi layar datar",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A1",
    "Tidak ada"
   ],
   [
    "B1",
    "Satu"
   ],
   [
    "C1",
    "Dua"
   ],
   [
    "D1",
    "Tiga atau lebih"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg21": {
  "arti": "Kepemilikan mobil",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A2",
    "Tidak ada"
   ],
   [
    "B2",
    "Satu"
   ],
   [
    "C2",
    "Dua"
   ],
   [
    "D2",
    "Tiga atau lebih"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg22": {
  "arti": "Kepemilikan Pendingin Ruangan (AC)",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A3",
    "Tidak ada"
   ],
   [
    "B3",
    "Satu"
   ],
   [
    "C3",
    "Dua"
   ],
   [
    "D3",
    "Tiga atau lebih"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg23": {
  "arti": "Kepemilikan telepon seluler (handphone) dengan akses internet (misal, smartphone)",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A4",
    "Tidak ada"
   ],
   [
    "B4",
    "Satu"
   ],
   [
    "C4",
    "Dua"
   ],
   [
    "D4",
    "Tiga atau lebih"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg24": {
  "arti": "Kepemilikan komputer tablet (Tab/iPad)",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A5",
    "Tidak ada"
   ],
   [
    "B5",
    "Satu"
   ],
   [
    "C5",
    "Dua"
   ],
   [
    "D5",
    "Tiga atau lebih"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "bg25": {
  "arti": "Kpemilikan karya-karya seni (misal: lukisan/patung seni)",
  "tipe": "Kode jawaban",
  "isi": "Isi dengan kode pilihan jawaban siswa (huruf diikuti angka). Model membaca huruf pertama.",
  "pilihan": [
   [
    "A6",
    "Tidak ada"
   ],
   [
    "B6",
    "Satu"
   ],
   [
    "C6",
    "Dua"
   ],
   [
    "D6",
    "Tiga atau lebih"
   ]
  ],
  "wajib": false,
  "dipakai": true
 },
 "ses_siswa": {
  "arti": "Tingkat sosial-ekonomi keluarga siswa. Indeks status sosial-ekonomi siswa dari Asesmen Nasional.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "ach": {
  "arti": "Harapan akademik dari guru. Seberapa tinggi harapan guru terhadap capaian siswa, menurut siswa.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "ain": {
  "arti": "Pembelajaran disesuaikan dengan kemampuan siswa. Seberapa jauh guru menyesuaikan pengajaran dengan kemampuan tiap siswa.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "akc": {
  "arti": "Bimbingan guru dalam belajar. Seberapa jelas guru membimbing siswa dalam belajar, menurut siswa.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "bul": {
  "arti": "Keamanan siswa dari perundungan. Seberapa aman siswa dari perundungan (bullying). Makin tinggi, makin sedikit perundungan.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "caf": {
  "arti": "Umpan balik membangun dari guru. Seberapa sering guru memberi umpan balik yang membantu siswa memperbaiki diri.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "dib": {
  "arti": "Perilaku terhadap siswa penyandang disabilitas. Bagaimana warga sekolah bersikap kepada siswa disabilitas.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "dic": {
  "arti": "Pendapat tentang siswa penyandang disabilitas. Pandangan warga sekolah tentang siswa disabilitas.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "die": {
  "arti": "Perasaan terhadap siswa penyandang disabilitas. Perasaan warga sekolah terhadap siswa disabilitas.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "ecp": {
  "arti": "Keamanan siswa dari hukuman fisik. Seberapa aman siswa dari hukuman fisik. Makin tinggi, makin sedikit praktik hukuman fisik.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "enp": {
  "arti": "Penerapan praktik pembelajaran inovatif. Seberapa sering guru menerapkan cara mengajar yang baru.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "eqc": {
  "arti": "Dukungan sekolah pada kesetaraan budaya. Dukungan pimpinan dan guru terhadap kesetaraan budaya.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "eqr": {
  "arti": "Dukungan sekolah pada kesetaraan agama. Dukungan pimpinan dan guru terhadap kesetaraan agama.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "esa": {
  "arti": "Keamanan sekolah dari penyalahgunaan zat. Seberapa bebas sekolah dari penyalahgunaan narkoba, rokok, dan zat adiktif. Makin tinggi, makin aman.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "esv": {
  "arti": "Keamanan siswa dari kekerasan seksual. Seberapa aman siswa dari kekerasan seksual. Makin tinggi, makin aman.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "isb": {
  "arti": "Sikap tidak membeda-bedakan dalam pembelajaran (siswa). Penilaian siswa soal sikap non-diskriminasi di kelas.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "itb": {
  "arti": "Sikap tidak membeda-bedakan dalam pembelajaran (guru). Penilaian guru soal sikap non-diskriminasi di kelas.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "kkg": {
  "arti": "Pemahaman siswa tentang kesetaraan gender. Pemahaman siswa tentang kesetaraan gender.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "occ": {
  "arti": "Suasana kelas yang mendukung belajar. Seberapa kondusif suasana kelas untuk belajar.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "pbr": {
  "arti": "Penghargaan dan sanksi yang adil. Seberapa proporsional penghargaan dan sanksi di kelas.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "pbu": {
  "arti": "Program sekolah mencegah perundungan. Kelengkapan program dan kebijakan sekolah tentang perundungan.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "pcp": {
  "arti": "Program sekolah mencegah hukuman fisik. Kelengkapan program dan kebijakan sekolah tentang hukuman fisik.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "pkg": {
  "arti": "Perilaku siswa terhadap kesetaraan gender. Perilaku siswa terkait kesetaraan gender.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "plit": {
  "arti": "Kualitas pembelajaran literasi. Seberapa baik pembelajaran literasi berjalan di kelas.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "pmu": {
  "arti": "Keterlibatan siswa dalam belajar. Seberapa aktif siswa berpartisipasi dalam kegiatan belajar.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "pnum": {
  "arti": "Kualitas pembelajaran numerasi. Seberapa baik pembelajaran numerasi berjalan di kelas.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "pot": {
  "arti": "Keterlibatan orang tua. Seberapa aktif orang tua terlibat dalam pendidikan anak.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "psa": {
  "arti": "Program sekolah mencegah rokok, miras, dan narkoba. Kelengkapan program dan kebijakan sekolah tentang penyalahgunaan zat.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "psv": {
  "arti": "Program sekolah mencegah kekerasan seksual. Kelengkapan program dan kebijakan sekolah tentang kekerasan seksual.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "rkg": {
  "arti": "Kebijakan sekolah mendukung kesetaraan gender. Kelengkapan kebijakan sekolah tentang kesetaraan gender.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "rpi": {
  "arti": "Program sekolah mencegah intoleransi. Kelengkapan program sekolah untuk mencegah intoleransi.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "saf": {
  "arti": "Rasa aman siswa di sekolah. Seberapa aman siswa merasa saat berada di sekolah.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "sbu": {
  "arti": "Keyakinan siswa mampu menghadapi perundungan. Seberapa yakin siswa dapat menghadapi atau melaporkan perundungan.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "skg": {
  "arti": "Sikap siswa terhadap kesetaraan gender. Sikap siswa terhadap kesetaraan gender.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "tas": {
  "arti": "Perhatian dan kepedulian guru. Seberapa peduli guru kepada siswa, menurut siswa.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "toc": {
  "arti": "Toleransi budaya pimpinan dan guru. Tingkat toleransi budaya di kalangan pimpinan dan guru.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "tor": {
  "arti": "Toleransi agama pimpinan dan guru. Tingkat toleransi agama di kalangan pimpinan dan guru.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "tsc": {
  "arti": "Kegiatan belajar yang interaktif. Seberapa sering kegiatan belajar melibatkan interaksi aktif.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "wel": {
  "arti": "Rasa nyaman siswa di sekolah. Seberapa nyaman siswa merasa di sekolah.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": true
 },
 "ses_sekolah": {
  "arti": "Tingkat sosial-ekonomi sekolah. Indeks sosial-ekonomi sekolah (gabungan IASP dan Asesmen Nasional).",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": false
 },
 "iasp": {
  "arti": "Indeks akses sekolah. Indeks Akses Satuan Pendidikan dari data SUSENAS.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": false,
  "dipakai": false
 },
 "spab_1": {
  "arti": "Pemahaman risiko bencana. Pemahaman dan sikap terhadap risiko bencana.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": true,
  "dipakai": false
 },
 "spab_2": {
  "arti": "Manajemen penanggulangan bencana sekolah. Kesiapan sekolah mengelola bencana dan menjaga kesinambungan belajar.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": true,
  "dipakai": false
 },
 "spab_3": {
  "arti": "Sarana keselamatan bencana. Ketersediaan sarana dan prasarana keselamatan bencana.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": true,
  "dipakai": false
 },
 "nkre": {
  "arti": "Refleksi etis dalam mengambil keputusan. Kemampuan siswa mempertimbangkan etika saat mengambil keputusan.",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "opsional": true,
  "dipakai": false
 },
 "pendidikan_sederajat": {
  "arti": "Jenjang pendidikan sekolah.",
  "tipe": "Teks",
  "isi": "Misalnya SMA/SMK/MA.",
  "wajib": false,
  "dipakai": false
 },
 "pip_recalc": {
  "arti": "Persentase penerima PIP hasil hitung ulang (tidak ada definisi di kamus data).",
  "tipe": "Angka",
  "isi": "Angka sesuai data sumber.",
  "wajib": false,
  "dipakai": false
 },
 "bcp": {
  "arti": "Pemahaman dan sikap terhadap hukuman fisik (makin tinggi, makin kuat penolakan).",
  "tipe": "Angka",
  "isi": "Skor indeks, 0 sampai 100.",
  "wajib": false,
  "dipakai": false
 }
};
