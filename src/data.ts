/* Ubah data kelas di file ini saja. Kata-kata, hobi, dan pengurus belum diisi. */

export const NAV = [
  ["home", "Home"],
  ["tentang", "Tentang"],
  ["walikelas", "Wali Kelas"],
  ["taruna", "Taruna"],
  ["perjalanan", "Perjalanan"],
  ["galeri", "Galeri"],
  ["kontak", "Kontak"],
] as const;

const NIT_AWAL = 2526371; // NIT absen 1; absen berikutnya +1
const NIT_LEWAT = [2526387]; // nomor yang tidak dipakai, dilompati

/** [nama, kata-kata, hobi]. Urutan daftar = nomor absen, tidak ada hubungannya dengan jabatan. Kata-kata dan hobi boleh dikosongkan ("") sampai diisi. */
const DAFTAR: readonly (readonly [string, string, string])[] = [
  ["Abel Yustianti", "", ""],
  ["Afriza Nur Fattah", "", ""],
  ["Aji Ratono", "", ""],
  ["Amalia Filzah Pirgaos", "", ""],
  ["Andini Julianti", "Kesuksesan membutuhkan kegigihan, dan kegagalan merupakan bagian dari proses yang harus dijadikan pelajaran. Melangkah perlahan jauh lebih baik daripada diam karena takut salah", "Badminton"],
  ["Aura Makaila Fakhira", "Sehebat apapun kata dan rasa, kalau Tuhan bilang tidak, mau apa?", ""],
  ["Bainal Hakim Alfa Raihan", "", ""],
  ["Carnesih", "", ""],
  ["Damar Ali Nurahman", "", ""],
  ["Davit Raffael", "", ""],
  ["Denis Suketa", "", ""],
  ["Dewi", "Seburuk apapun halaman sebelumnya. langkah mu tetap masa depan. tugas mu hanya menjadi lebih baik. bukan menjadi sempurna, hanya perlu menjadi baik dari hari kemarin. Bukan lebih baik dari orang lain", ""],
  ["Dizan Renaldi Saputra", "Bermimpilah setinggi langit, maka jika engkau jatuh, engkau akan jatuh di antara bintang-bintang", "Running, Swimming kalo ada money"],
  ["Fadila Nurahman", "", ""],
  ["Fatimah Nur Azka Juliani", "", ""],
  ["Ivan Nur Rohman", "Jadikan kegagalan sebagai pembelajaran yang lebih baik kedepannya", "Mancing"],
  ["Kayla Anisa Puteri", "Ibu melahirkanku bercucuran darah, ayah menafkahi ku bagaikan kesatria tak kenal lelah,sebutlah aku pecundang jika aku tumbang hanya karna omongan seseorang", "Badminton"],
  ["Marsya Angelita", "", ""],
  ["Mas Rafa Aryo Pratama", "", ""],
  ["Mohamad Iqbal Nugraha", "", ""],
  ["Muhamad Sukmabudi Wibawa", "Laki laki pergi menantang takdir dengan bekingan doa ibu,jangankan kalah, imbang pun tak sudi", "Main Gitar"],
  ["Nafisha Sherana", "", ""],
  ["Nazwa Aulia Novianti", "", "Renang"],
  ["Novita Dali Mutiara", "", ""],
  ["Nurul Azizah", "", "Lari dan Muncak"],
  ["Radif Musyafa Maysaputra", "", ""],
  ["Rahma Niansyah", "", ""],
  ["Rhevan Pebrian", "Menutup satu bab yang menyesakkan adalah langkah pertama untuk memberi ruang bagi lembaran baru yang jauh lebih damai", "Membaca"],
  ["Ridan Saepuloh Budiana", "", ""],
  ["Sahrul Gunawan", "akulah raja iblis yang tersakiti ingin membunuh semua umat manusia", "Mancing"],
  ["Sri Gumilang Sari", "", ""],
  ["Vhalent Damar Prawihiant", "", ""],
  ["Widya Apriliani Warman", "", "Memasak"],
  ["Wily Widiansyah", "Kulibat kan Allah di setiap langkah ku", "Public speaking"],
  ["Yulia Agustia", "", ""],
  ["Zahara Apriliani", "", ""],
];

/** Jabatan pengurus: tulis nama persis seperti di DAFTAR. Yang tidak tercatat otomatis "Taruna".
 *  URUTAN BARIS DI SINI = urutan tampil di filter "Pengurus" (Danton paling awal, Bendahara 2 paling akhir). Di "Semua" tetap urut absen.
 *  Isi nama Danton pada baris pertama (sekarang masih ""). */
const PENGURUS: Record<string, string> = {"": "Danton",
                                          "Sahrul Gunawan": "Wakil Danton",
                                          "Ridan Saepuloh Budiana": "Sekretaris 1",
                                          "Zahara Apriliani": "Sekretaris 2",
                                          "Dewi": "Bendahara 1",
                                          "Bainal Hakim Alfa Raihan": "Bendahara 2",};

/** Urutan jabatan untuk filter "Pengurus" (sama dengan urutan baris di PENGURUS). */
export const URUTAN = Object.values(PENGURUS);

/** [nama, peran, kata-kata, NIT, hobi, no. absen]. Urutan = absen. */
export const MEMBERS = DAFTAR.map(([n, k, h], i) =>
  [n, PENGURUS[n] ?? "Taruna", k, String(NIT_LEWAT.reduce((v, x) => (v >= x ? v + 1 : v), NIT_AWAL + i)), h, i + 1] as const);

/** [tanggal ISO, judul, keterangan] */
export const HOPS: readonly (readonly [string, string, string])[] = [
  ["2025-07-14", "Hari pertama MPLS", "Pembagian struktur kelas dan kesepakatan aturan bersama."],
  ["2025-07-21", "Latdastar", "Latihan dasar taruna untuk pembentukan karater taruna."],
  ["2025-10-22", "Pelantikan angkatan XXIV", "Momen bahagia setelah pelatihan 3 bulan resmi dilantik menjadi Taruna."],
  ["2025-12-25", "Pembagian Raport semester 1", "Hasil belajar selama 6 bulan pertama."],
  ["2026-04-23", "Kunjungan Industri", "Kunjungan ke Jakarta Smart City, belajar mengenai JAKI dan belajar sejarah di Monas."],
  ["2026-07-15", "Naik ke tingkat XI", "Memulai pembelajaran lanjut"],
];

/** [judul album, [file foto...]]. Satu entri = satu kartu. Taruh foto di public/galeri/ dengan nama file persis seperti di sini. Tanpa file, tampil kotak penanda. */
export const GALLERY: readonly (readonly [string, readonly string[]])[] = [
  ["MPLS", ["/galeri/mpls/mpls1.jpg", "/galeri/mpls/mpls2.jpg", "/galeri/mpls/mpls3.jpg", "/galeri/mpls/mpls4.jpg", "/galeri/mpls/mpls5.jpg", "/galeri/mpls/mpls6.jpg", "/galeri/mpls/mpls7.jpg", "/galeri/mpls/mpls8.jpg", "/galeri/mpls/mpls9.jpg", "/galeri/mpls/mpls10.jpg", "/galeri/mpls/mpls11.jpg", "/galeri/mpls/mpls12.jpg"]],
  ["Latdastar", ["/galeri/latdastar/latdastar74.jpg", "/galeri/latdastar/latdastar75.jpg", "/galeri/latdastar/latdastar76.jpg", "/galeri/latdastar/latdastar77.jpg", "/galeri/latdastar/latdastar78.jpg", "/galeri/latdastar/latdastar79.jpg", "/galeri/latdastar/latdastar80.jpg", "/galeri/latdastar/latdastar81.jpg", "/galeri/latdastar/latdastar82.jpg", "/galeri/latdastar/latdastar117.jpg", "/galeri/latdastar/latdastar118.jpg", "/galeri/latdastar/latdastar134.jpg", "/galeri/latdastar/latdastar135.jpg", "/galeri/latdastar/latdastar136.jpg", "/galeri/latdastar/latdastar137.jpg", "/galeri/latdastar/latdastar138.jpg", "/galeri/latdastar/latdastar139.jpg", "/galeri/latdastar/latdastar191.jpg", "/galeri/latdastar/latdastar192.jpg", "/galeri/latdastar/latdastar193.jpg", "/galeri/latdastar/latdastar194.jpg", "/galeri/latdastar/latdastar195.jpg", "/galeri/latdastar/latdastar196.jpg"]],
  ["Kebersamaan", ["/galeri/kebersamaan/IMG-20260429-WA0010.jpg", "/galeri/kebersamaan/IMG-20260429-WA0011.jpg", "/galeri/kebersamaan/IMG-20260429-WA0012.jpg", "/galeri/kebersamaan/IMG-20260429-WA0013.jpg", "/galeri/kebersamaan/IMG-20260624-WA0003.jpg", "/galeri/kebersamaan/IMG-20260624-WA0004.jpg", "/galeri/kebersamaan/IMG-20260624-WA0005.jpg", "/galeri/kebersamaan/IMG-20260624-WA0006.jpg", "/galeri/kebersamaan/IMG-20260624-WA0007.jpg", "/galeri/kebersamaan/IMG-20260624-WA0009.jpg", "/galeri/kebersamaan/IMG-20260624-WA0011.jpg", "/galeri/kebersamaan/IMG-20260624-WA0013.jpg", "/galeri/kebersamaan/IMG-20260624-WA0021.jpg", "/galeri/kebersamaan/IMG-20260624-WA0023.jpg", "/galeri/kebersamaan/IMG-20260813-WA0010.jpg", "/galeri/kebersamaan/IMG-20260813-WA0013.jpg", "/galeri/kebersamaan/IMG-20260813-WA0014.jpg", "/galeri/kebersamaan/IMG-20260813-WA0016.jpg", "/galeri/kebersamaan/IMG-20260813-WA0017.jpg", "/galeri/kebersamaan/IMG-20260813-WA0018.jpg", "/galeri/kebersamaan/IMG-20260813-WA0019.jpg", "/galeri/kebersamaan/IMG-20260813-WA0021.jpg", "/galeri/kebersamaan/IMG-20260813-WA0022.jpg", "/galeri/kebersamaan/IMG-20260813-WA0023.jpg", "/galeri/kebersamaan/IMG-20260813-WA0024.jpg", "/galeri/kebersamaan/IMG-20260813-WA0026.jpg", "/galeri/kebersamaan/reorientasi1.jpeg", "/galeri/kebersamaan/reorientasi2.jpeg", "/galeri/kebersamaan/reorientasi3.jpeg", "/galeri/kebersamaan/reorientasi4.jpeg", "/galeri/kebersamaan/reorientasi5.jpeg"]],
  ["The Boys", ["/galeri/boys/IMG-20260603-WA0007.jpg", "/galeri/boys/IMG-20260603-WA0009.jpg", "/galeri/boys/IMG-20260603-WA0018.jpg", "/galeri/boys/IMG-20260603-WA0020.jpg", "/galeri/boys/IMG-20260603-WA0025.jpg", "/galeri/boys/IMG-20260603-WA0027.jpg", "/galeri/boys/IMG-20260603-WA0030.jpg", "/galeri/boys/IMG-20260603-WA0031.jpg", "/galeri/boys/IMG-20260603-WA0032.jpg", "/galeri/boys/IMG-20260624-WA0062.jpg", "/galeri/boys/IMG-20260624-WA0063.jpg", "/galeri/boys/IMG-20260624-WA0066.jpg", "/galeri/boys/IMG-20260624-WA0071.jpg", "/galeri/boys/IMG-20260730-WA0004.jpg", "/galeri/boys/IMG-20260730-WA0008.jpg", "/galeri/boys/IMG-20260730-WA0012.jpg", "/galeri/boys/IMG-20260730-WA0021.jpg", "/galeri/boys/IMG-20260730-WA0022.jpg", "/galeri/boys/IMG-20260730-WA0024.jpg", "/galeri/boys/IMG-20260730-WA0027.jpg", "/galeri/boys/IMG-20260730-WA0029.jpg"]],
  ["Sumpah Pemuda", ["/galeri/sumpah-pemuda/DSC_2870 (1).JPG", "/galeri/sumpah-pemuda/DSC_2871.JPG", "/galeri/sumpah-pemuda/DSC_2906.JPG", "/galeri/sumpah-pemuda/DSC_2907.JPG", "/galeri/sumpah-pemuda/DSC_2908.JPG"]],
  ["Buka Bersama", ["/galeri/bukber/IMG-20260304-WA0080.jpg", "/galeri/bukber/IMG-20260304-WA0081.jpg", "/galeri/bukber/IMG-20260717-WA0037.jpg"]],
  ["The Girls", ["/galeri/girls/IMG-20260813-WA0015.jpg", "/galeri/girls/IMG-20260813-WA0020.jpg", "/galeri/girls/IMG-20260813-WA0025.jpg", "/galeri/girls/WhatsApp Image 2026-12-11 at 13.22.09.jpeg", "/galeri/girls/WhatsApp Image 2026-12-11 at 13.22.10.jpeg"]],
  ["Hari Guru", ["/galeri/hari-guru/hari-guru1.jpeg", "/galeri/hari-guru/hari-guru2.jpeg", "/galeri/hari-guru/hari-guru3.jpeg", "/galeri/hari-guru/hari-guru4.jpeg", "/galeri/hari-guru/hari-guru5.jpeg", "/galeri/hari-guru/hari-guru6.jpeg"]],
];

export const STACK = ["HTML", "CSS", "TypeScript", "Tailwind", "PHP", "Laravel", "MySQL", "Git", "Linux", "Figma", "Node.js"] as const;

/** [judul, artis, file]. Taruh file mp3 di public/music/ lalu ganti isi daftar ini. */
export const PLAYLIST: readonly (readonly [string, string, string])[] = [
  ["About You", "The 1975", "music/The_1975-About_You.mp3"],
  ["Serana", "For Revenge", "music/For_Revenge-Serana.mp3"],
  ["Firasat", "Marcell", "music/Firasat-Marcell.mp3"],
  ["Kaulah Ahlinya Bagiku", "Voor Dilan", "music/Voor_Dilan-Kaulah_Ahlinya_Bagiku.mp3"],
  ["Seasons", "Wave To Earth", "music/wave_to_earth-seasons.mp3"],
];
