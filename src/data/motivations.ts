export interface SlideMotivation {
  header: string;
  footer: string;
}

/**
 * 16 distinct pairs (Cover + 15 slides) of smart, witty, encouraging
 * SNBT 2027 motivational quotes so header & footer never repeat across slides.
 */
export const COVER_MOTIVATION: SlideMotivation = {
  header: 'Fokus tajam, logika tenang, SNBT 2027 bukan lawan yang tidak bisa ditaklukkan.',
  footer: 'Jangan tunggu nilai sempurna untuk mulai; nilai sempurna lahir dari latihan yang dimulai hari ini.',
};

export const SLIDE_MOTIVATIONS: SlideMotivation[] = [
  {
    header: 'Jangan takut melihat angka besar, yang penting jangan besar pasak daripada tiang.',
    footer: 'Prioritas operasi itu mirip prioritas hidup: kerjakan yang paling kuat dulu baru sisanya.',
  },
  {
    header: 'Akar boleh bertumpuk-tumpuk, tapi pikiranmu harus tetap lurus dan jernih.',
    footer: 'Kalau soal terasa sulit, ingat biaya kuliah jalur lain juga tidak kalah menantang.',
  },
  {
    header: 'Hati-hati kata "dari": salah urutan sedikit, mantan pun bisa balik lagi.',
    footer: 'Jangan menyerah, kursi PTN tidak akan datang mengetuk pintu kamar tidurmu.',
  },
  {
    header: 'Matriks itu seperti pertemanan: urutan AB belum tentu sama rasanya dengan BA.',
    footer: 'Determinan yang tepat bisa memotong setengah waktu hitung dan menyelamatkan skor.',
  },
  {
    header: 'Sudut boleh tumpul atau lancip, asal semangat belajar jangan ikut tumpul.',
    footer: 'Rumus boleh rumit, tapi rencana masa depan jangan sampai ikut kusut.',
  },
  {
    header: 'Geser parabola ke kiri boleh, asal progres persiapanmu tetap geser ke kanan.',
    footer: 'Puncak kurva saja butuh koordinat jelas, apalagi target jurusan impianmu.',
  },
  {
    header: 'Jajar genjang punya dua pasang sisi sejajar—beda sama janji manis sebelum ujian.',
    footer: 'Satu gambar yang terbaca utuh seringkali bernilai lebih mahal dari tiga halaman coretan.',
  },
  {
    header: 'Di kaidah pencacahan, kasus tumpang tindih wajib dipisah biar tidak salah hitung.',
    footer: 'Menghitung peluang masuk PTN memang seru, tapi memperjuangkannya jauh lebih pasti.',
  },
  {
    header: 'Tidak semua perkalian harus dihitung sampai tuntas; kadang otak cerdas menang dari kalkulator.',
    footer: 'Waktu terus berjalan, dan jam ujian tidak pernah mau diajak kompromi.',
  },
  {
    header: 'Kuadrat sempurna itu seperti tidur cukup: semua pangkat primanya harus genap dan seimbang.',
    footer: 'Jangan menilai bilangan dari sampulnya—bongkar dulu sampai ke faktor primanya.',
  },
  {
    header: 'Satu titik meleset saja bisa keluar dari garis—sama seperti tebakan tanpa bukti.',
    footer: 'Teliti membaca kata "tidak" di soal adalah investasi skor paling murah di SNBT.',
  },
  {
    header: 'Operasi baru bukan untuk ditakuti; cukup ikuti aturan mainnya dengan kepala dingin.',
    footer: 'Jangan asal menebak D saat melihat kata "atau"—hitung dulu kedua kemungkinannya.',
  },
  {
    header: 'Fungsi invers itu jago membalik keadaan, persis seperti nilaimu setelah rajin latihan.',
    footer: 'Bandingkan P dan Q pakai logika pasti, bukan pakai firasat jam 2 pagi.',
  },
  {
    header: 'Di soal kecukupan data, kamu tidak selalu diminta mencari angka—cukup tahu apakah itu pasti.',
    footer: 'Ketenangan membaca kuadran menyelamatkanmu dari jebakan tanda negatif.',
  },
  {
    header: 'Babak terakhir! Satu langkah lagi menuju garis finis—jangan kendor di tikungan akhir.',
    footer: 'Hasil terbaik datang kepada mereka yang berani berpikir sampai tuntas sebelum menekan selesai.',
  },
];

export function getSlideMotivation(groupIndex: number): SlideMotivation {
  const safeIndex = Math.abs(groupIndex) % SLIDE_MOTIVATIONS.length;
  return SLIDE_MOTIVATIONS[safeIndex];
}
