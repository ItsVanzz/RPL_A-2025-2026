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
  ["Aura Makaila Fakhira", "", ""],
  ["Bainal Hakim Alfa Raihan", "", ""],
  ["Carnesih", "", ""],
  ["Damar Ali Nurahman", "", ""],
  ["Davit Raffael", "", ""],
  ["Denis Suketa", "", ""],
  ["Dewi", "", ""],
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
  ["2025-07-14", "Hari pertama di kelas XI", "Pembagian struktur kelas dan kesepakatan aturan bersama."],
  ["2025-08-17", "Lomba 17 Agustus", "Juara 2 lomba estafet kelereng tingkat jurusan."],
  ["2025-10-02", "Kunjungan industri", "Belajar alur kerja tim developer di software house lokal."],
  ["2025-12-05", "Pameran proyek semester 1", "Tujuh aplikasi web kelompok dipresentasikan ke guru dan adik kelas."],
  ["2026-02-20", "Classmeeting futsal", "Kalah di semifinal, tapi suporter paling ramai."],
  ["2026-06-10", "Rencana: persiapan PKL", "Pembekalan dan pembagian tempat praktik kerja lapangan."],
];

/** [keterangan, file foto]. Taruh foto di public/galeri/ dengan nama file persis seperti di sini. Tanpa file, tampil kotak penanda. */
export const GALLERY: readonly (readonly [string, string])[] = [
  ["Masa Pengenalan Lingkungan Sekolah", "/galeri/upacara-17-agustus.jpg"],
  ["Upacara 17 Agustus", "/galeri/upacara-17-agustus.jpg"],
  ["Praktik di lab RPL", "/galeri/praktik-lab-rpl.jpg"],
  ["Kunjungan industri", "/galeri/kunjungan-industri.jpg"],
  ["Classmeeting futsal", "/galeri/classmeeting-futsal.jpg"],
  ["Foto bersama akhir semester", "/galeri/foto-bersama.jpg"],
  ["Belajar kelompok", "/galeri/belajar-kelompok.jpg"],
  ["Buka puasa bersama", "/galeri/buka-puasa-bersama.jpg"],
];

export const STACK = ["HTML", "CSS", "TypeScript", "Tailwind", "Vite", "PHP", "Laravel", "MySQL", "Git", "Linux", "Figma", "Node.js"] as const;

/** [judul, artis, file]. Taruh file mp3 di public/music/ lalu ganti isi daftar ini. */
export const PLAYLIST: readonly (readonly [string, string, string])[] = [
  ["About You", "The 1975", "music/The_1975-About_You.mp3"],
  ["Serana", "For Revenge", "music/For_Revenge-Serana.mp3"],
  ["Firasat", "Marcell", "music/Firasat-Marcell.mp3"],
  ["Kaulah Ahlinya Bagiku", "Voor Dilan", "music/Voor_Dilan-Kaulah_Ahlinya_Bagiku.mp3"],
  ["Seasons", "Wave To Earth", "music/wave_to_earth-seasons.mp3"],
];
