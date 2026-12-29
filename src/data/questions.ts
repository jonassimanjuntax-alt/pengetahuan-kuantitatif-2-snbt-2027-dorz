import type { QuestionGroup, QuestionItem } from '../types/exam';

/**
 * Exact 20 modified SNBT 2027 questions mapped 1-to-1 to the attached PDF
 * (PROSUS INTEN Try Out ke-11 Pengetahuan Kuantitatif — 20 soal).
 *
 * All answers and calculations are cross-verified in src/utils/mathVerification.test.ts.
 */
export const QUESTIONS: QuestionItem[] = [
  // ===================== SOAL 1 =====================
  {
    number: 1,
    kind: 'multiple-choice',
    topic: 'Aljabar & Operasi',
    difficultyLabel: 'Mudah',
    irtA: 1.0,
    irtB: -0.9,
    language: 'id',
    prompt: 'Jika nilai {{var:K}} memenuhi persamaan 42 − {{var:K}} : 6 + 3 = 31, maka nilai {{var:K}} adalah …',
    promptSpeech: 'Jika nilai K memenuhi persamaan 42 dikurang K dibagi 6 ditambah 3 sama dengan 31, maka nilai K adalah?',
    options: [
      { key: 'A', label: '48' },
      { key: 'B', label: '66' },
      { key: 'C', label: '78' },
      { key: 'D', label: '84' },
      { key: 'E', label: '102' },
    ],
    correctAnswer: 'D',
    explanation: {
      correctAnswerLabel: 'D. 84',
      coreConcept: 'Prioritas operasi hitung campuran (PEMDAS/KABATAKU) dan penyelesaian persamaan linear satu variabel.',
      stimulusKeyInfo: 'Persamaan 42 − K : 6 + 3 = 31 tidak memiliki tanda kurung, sehingga pembagian K : 6 harus dikerjakan terlebih dahulu sebelum penjumlahan dan pengurangan.',
      formalSteps: [
        'Tulis ulang pembagian dalam bentuk pecahan: 42 − (K/6) + 3 = 31.',
        'Sederhanakan konstanta di ruas kiri: (42 + 3) − (K/6) = 31 ⇒ 45 − (K/6) = 31.',
        'Pindahkan suku konstanta ke ruas kanan: K/6 = 45 − 31 = 14.',
        'Kalikan kedua ruas dengan 6: K = 14 × 6 = 84.',
        'Uji balik ke persamaan awal: 42 − (84 : 6) + 3 = 42 − 14 + 3 = 31 (benar!).',
      ],
      calculationSummary: '45 − K/6 = 31 ⇒ K/6 = 14 ⇒ K = 84',
      whyCorrect: 'Hanya K = 84 yang saat dibagi 6 menghasilkan 14, sehingga 42 − 14 + 3 tepat sama dengan 31.',
      distractorTraps: [
        'Opsi B (66): muncul jika lupa menambahkan +3 sehingga mengira 42 − 31 = 11 lalu dikali 6.',
        'Opsi E (102): muncul jika salah pindah ruas sehingga 45 − 31 + 3 = 17 lalu dikali 6.',
      ],
      fastTrickTitle: 'Trik Gabung Cepat & Uji Balik',
      fastTrickSteps: [
        'Langsung gabung 42 + 3 = 45 di kepala.',
        'Tanyakan: "45 dikurang berapa supaya jadi 31?" Jawabannya 14.',
        'Karena itu hasil bagi 6, langsung kalikan 14 × 6 = 84 (kurang dari 8 detik!).',
      ],
      speechSummary: 'Jawaban benar adalah D, yaitu 84. Gabungkan 42 tambah 3 menjadi 45. Lalu 45 dikurang K per 6 sama dengan 31, sehingga K per 6 sama dengan 14. Kalikan 14 dengan 6, didapat K sama dengan 84.',
    },
  },

  // ===================== SOAL 2 =====================
  {
    number: 2,
    kind: 'multiple-choice',
    topic: 'Aljabar & Operasi',
    difficultyLabel: 'Sedang',
    irtA: 1.15,
    irtB: -0.4,
    language: 'id',
    prompt:
      'Jika {{root:4|5{{var:p}} − 4}} = 3 dan {{root:2|21 + {{root:2|2{{var:q}} − 10}}}} = 5, maka manakah hubungan yang tepat antara {{var:p}} dan {{var:q}}?',
    promptSpeech:
      'Jika akar pangkat 4 dari (5p dikurang 4) sama dengan 3, dan akar kuadrat dari (21 ditambah akar kuadrat dari (2q dikurang 10)) sama dengan 5, maka manakah hubungan yang tepat antara p dan q?',
    options: [
      { key: 'A', label: '{{var:p}} = {{var:q}}' },
      { key: 'B', label: '{{var:p}} < {{var:q}}' },
      { key: 'C', label: '{{var:p}} = {{var:q}} + 2' },
      { key: 'D', label: '{{var:p}} = {{var:q}} + 4' },
      { key: 'E', label: 'Hubungan {{var:p}} dan {{var:q}} tidak dapat ditentukan' },
    ],
    correctAnswer: 'D',
    explanation: {
      correctAnswerLabel: 'D. p = q + 4',
      coreConcept: 'Invers operasi akar ke pangkat serta penyelesaian akar bersarang.',
      stimulusKeyInfo: 'Dua persamaan terpisah: satu dengan akar pangkat 4 dan satu dengan akar kuadrat bersarang.',
      formalSteps: [
        'Dari {{root:4|5p − 4}} = 3, pangkatkan kedua ruas dengan 4: 5p − 4 = 3⁴ = 81.',
        'Selesaikan untuk p: 5p = 85 ⇒ p = 17.',
        'Dari {{root:2|21 + {{root:2|2q − 10}}}} = 5, kuadratkan kedua ruas: 21 + {{root:2|2q − 10}} = 25.',
        'Kurangkan 21 di kedua ruas: {{root:2|2q − 10}} = 4.',
        'Kuadratkan lagi: 2q − 10 = 16 ⇒ 2q = 26 ⇒ q = 13.',
        'Bandingkan p dan q: p − q = 17 − 13 = 4, sehingga p = q + 4.',
      ],
      calculationSummary: '5p − 4 = 81 ⇒ p = 17 | 2q − 10 = 16 ⇒ q = 13 | p = q + 4',
      whyCorrect: 'Karena 17 = 13 + 4, persamaan p = q + 4 bernilai tepat dan pasti.',
      distractorTraps: [
        'Opsi A (p = q): jebakan bagi yang terbiasa dengan soal lama atau salah menghitung 3⁴ sebagai 27.',
        'Opsi C (p = q + 2): jebakan jika salah mengurangkan 25 − 21 sebagai 2 bukan 4.',
      ],
      fastTrickTitle: 'Kupas Bawang dari Luar ke Dalam',
      fastTrickSteps: [
        'Persamaan pertama: 3⁴ = 81 → tambah 4 = 85 → bagi 5 = 17.',
        'Persamaan kedua: 5² = 25 → kurang 21 = 4 → kuadratkan = 16 → tambah 10 = 26 → bagi 2 = 13.',
        'Selisih p − q = 17 − 13 = 4, jadi p = q + 4.',
      ],
      speechSummary: 'Jawaban benar adalah D, p sama dengan q ditambah 4. Dari akar pangkat empat 5p minus 4 sama dengan 3, didapat 5p minus 4 sama dengan 81, sehingga p sama dengan 17. Dari akar bersarang, didapat 2q minus 10 sama dengan 16, sehingga q sama dengan 13. Karena 17 sama dengan 13 tambah 4, maka p sama dengan q tambah 4.',
    },
  },

  // ===================== SOAL 3 =====================
  {
    number: 3,
    kind: 'multiple-choice',
    topic: 'Aljabar & Operasi',
    difficultyLabel: 'Mudah',
    irtA: 1.05,
    irtB: -0.6,
    language: 'id',
    prompt: 'Hasil pengurangan {{frac:3{{var:m}} − 2{{var:n}}|4}} dari {{frac:2{{var:m}} + {{var:n}}|6}} adalah …',
    promptSpeech: 'Hasil pengurangan pecahan (3m dikurang 2n) per 4 dari pecahan (2m ditambah n) per 6 adalah?',
    options: [
      { key: 'A', label: '{{frac:5{{var:m}} − 8{{var:n}}|12}}' },
      { key: 'B', label: '{{frac:8{{var:n}} − 5{{var:m}}|12}}' },
      { key: 'C', label: '{{frac:−5{{var:m}} − 4{{var:n}}|12}}' },
      { key: 'D', label: '{{frac:5{{var:m}} + 4{{var:n}}|12}}' },
      { key: 'E', label: '{{frac:13{{var:m}} − 4{{var:n}}|12}}' },
    ],
    correctAnswer: 'B',
    explanation: {
      correctAnswerLabel: 'B. (8n − 5m)/12',
      coreConcept: 'Operasi pengurangan pecahan aljabar dengan tanda distribusi negatif.',
      stimulusKeyInfo: 'Frasa "pengurangan X dari Y" selalu bermakna Y − X, bukan X − Y.',
      formalSteps: [
        'Susun sesuai arti kalimat: (2m + n)/6 − (3m − 2n)/4.',
        'Samakan penyebut menggunakan KPK(6, 4) = 12.',
        'Ubah pembilang: [2(2m + n) − 3(3m − 2n)] / 12.',
        'Distribusikan dengan teliti: (4m + 2n − 9m + 6n) / 12.',
        'Gabungkan suku sejenis: (−5m + 8n) / 12 = (8n − 5m) / 12.',
      ],
      calculationSummary: '[2(2m + n) − 3(3m − 2n)] / 12 = (8n − 5m) / 12',
      whyCorrect: 'Tanda minus di depan 3(3m − 2n) mengubah −6n menjadi +6n, sehingga koefisien n adalah 2 + 6 = 8 dan koefisien m adalah 4 − 9 = −5.',
      distractorTraps: [
        'Opsi A ((5m − 8n)/12): jebakan paling umum akibat membalik urutan menjadi (3m−2n)/4 − (2m+n)/6.',
        'Opsi C ((−5m − 4n)/12): lupa bahwa (−3) × (−2n) = +6n, bukan −6n.',
        'Opsi E ((13m − 4n)/12): keliru menjumlahkan kedua pecahan.',
      ],
      fastTrickTitle: 'Cek Uji Nilai Sederhana (m = 0, n = 6)',
      fastTrickSteps: [
        'Pilih m = 0 dan n = 6: Y = 6/6 = 1, X = −12/4 = −3.',
        'Maka Y − X = 1 − (−3) = 4.',
        'Substitusi (0, 6) ke opsi: hanya opsi B menghasilkan 48/12 = 4!',
      ],
      speechSummary: 'Jawaban benar adalah B, pecahan 8n dikurang 5m per 12. Ingat, pengurangan A dari B artinya B dikurang A. Dengan penyebut persekutuan 12, pembilangnya menjadi 4m tambah 2n dikurang 9m tambah 6n, sehingga hasilnya 8n dikurang 5m per 12.',
    },
  },

  // ===================== SOAL 4 (GRUP A) =====================
  {
    number: 4,
    kind: 'multiple-choice',
    topic: 'Matriks',
    difficultyLabel: 'Sedang',
    irtA: 1.2,
    irtB: -0.2,
    language: 'id',
    prompt: 'Berdasarkan matriks {{var:A}} dan {{var:B}} di atas, hasil perkalian matriks {{var:AB}} adalah …',
    promptSpeech: 'Berdasarkan matriks A dan B di atas, hasil perkalian matriks A kali B adalah?',
    options: [
      {
        key: 'A',
        label: 'Matriks 2×2 baris 1: (2x + 9, 3y + 4); baris 2: (x + 12, 4y + 2)',
        speechLabel: 'baris pertama 2x tambah 9 dan 3y tambah 4; baris kedua x tambah 12 dan 4y tambah 2',
        matrixRows: [
          ['2x + 9', '3y + 4'],
          ['x + 12', '4y + 2'],
        ],
      },
      {
        key: 'B',
        label: 'Matriks 2×2 baris 1: (2x + 2, 3x + 8); baris 2: (y + 6, 4y + 9)',
        speechLabel: 'baris pertama 2x tambah 2 dan 3x tambah 8; baris kedua y tambah 6 dan 4y tambah 9',
        matrixRows: [
          ['2x + 2', '3x + 8'],
          ['y + 6', '4y + 9'],
        ],
      },
      {
        key: 'C',
        label: 'Matriks 2×2 baris 1: (2x, 6); baris 2: (3, 4y)',
        speechLabel: 'baris pertama 2x dan 6; baris kedua 3 dan 4y',
        matrixRows: [
          ['2x', '6'],
          ['3', '4y'],
        ],
      },
      {
        key: 'D',
        label: 'Matriks 2×2 baris 1: (2x + 9, x + 12); baris 2: (3y + 4, 4y + 2)',
        speechLabel: 'baris pertama 2x tambah 9 dan x tambah 12; baris kedua 3y tambah 4 dan 4y tambah 2',
        matrixRows: [
          ['2x + 9', 'x + 12'],
          ['3y + 4', '4y + 2'],
        ],
      },
      {
        key: 'E',
        label: 'Matriks 2×2 baris 1: (2x + 3, 3y + 4); baris 2: (x + 4, 4y + 2)',
        speechLabel: 'baris pertama 2x tambah 3 dan 3y tambah 4; baris kedua x tambah 4 dan 4y tambah 2',
        matrixRows: [
          ['2x + 3', '3y + 4'],
          ['x + 4', '4y + 2'],
        ],
      },
    ],
    correctAnswer: 'A',
    explanation: {
      correctAnswerLabel: 'A. [2x+9, 3y+4 ; x+12, 4y+2]',
      coreConcept: 'Perkalian dua matriks ordo 2×2 dengan aturan "baris kali kolom".',
      stimulusKeyInfo: 'A = [2, 3 ; 1, 4] di kiri dan B = [x, 2 ; 3, y] di kanan. Perkalian matriks tidak komutatif (AB ≠ BA).',
      formalSteps: [
        'Elemen (1,1): (2)(x) + (3)(3) = 2x + 9.',
        'Elemen (1,2): (2)(2) + (3)(y) = 4 + 3y = 3y + 4.',
        'Elemen (2,1): (1)(x) + (4)(3) = x + 12.',
        'Elemen (2,2): (1)(2) + (4)(y) = 2 + 4y = 4y + 2.',
        'Gabungkan seluruh elemen menjadi matriks AB = [2x + 9, 3y + 4 ; x + 12, 4y + 2].',
      ],
      calculationSummary: 'Baris 1: [2x+9, 3y+4] | Baris 2: [x+12, 4y+2]',
      whyCorrect: 'Setiap elemen (i, j) merupakan hasil kali titik antara baris ke-i matriks A dan kolom ke-j matriks B.',
      distractorTraps: [
        'Opsi B: sebenarnya adalah hasil perkalian terbalik BA.',
        'Opsi C: jebakan mengalikan elemen seletak satu per satu.',
        'Opsi D: sebenarnya adalah transpos (AB)ᵀ.',
      ],
      fastTrickTitle: 'Cek Kolom Pertama Saja',
      fastTrickSteps: [
        'Hitung elemen (1,2) dan (2,1): (1,2) = 4 + 3y dan (2,1) = x + 12.',
        'Dari bentuk ini saja, opsi B, C, D, dan E langsung gugur — tersisa opsi A!',
      ],
      speechSummary: 'Jawaban benar adalah A. Kalikan baris matriks A dengan kolom matriks B: baris pertama menjadi 2x tambah 9 dan 3y tambah 4; baris kedua menjadi x tambah 12 dan 4y tambah 2.',
    },
  },

  // ===================== SOAL 5 (GRUP A) =====================
  {
    number: 5,
    kind: 'multiple-choice',
    topic: 'Matriks',
    difficultyLabel: 'Sedang',
    irtA: 1.35,
    irtB: 0.4,
    language: 'id',
    prompt: 'Jika determinan matriks {{var:AB}} adalah 15, maka nilai dari {{var:xy}} adalah …',
    promptSpeech: 'Jika determinan matriks A kali B adalah 15, maka nilai dari x kali y adalah?',
    options: [
      { key: 'A', label: '3' },
      { key: 'B', label: '6' },
      { key: 'C', label: '9' },
      { key: 'D', label: '12' },
      { key: 'E', label: '21' },
    ],
    correctAnswer: 'C',
    explanation: {
      correctAnswerLabel: 'C. 9',
      coreConcept: 'Sifat multiplikatif determinan: det(AB) = det(A) × det(B).',
      stimulusKeyInfo: 'A = [2, 3 ; 1, 4], B = [x, 2 ; 3, y], dan diketahui det(AB) = 15.',
      formalSteps: [
        'Gunakan sifat determinan perkalian matriks: det(AB) = det(A) · det(B).',
        'Hitung det(A) = (2)(4) − (3)(1) = 8 − 3 = 5.',
        'Hitung det(B) = (x)(y) − (2)(3) = xy − 6.',
        'Substitusi ke persamaan: 5(xy − 6) = 15.',
        'Bagi kedua ruas dengan 5: xy − 6 = 3 ⇒ xy = 9.',
      ],
      calculationSummary: 'det(A) = 5, det(B) = xy − 6 ⇒ 5(xy − 6) = 15 ⇒ xy = 9',
      whyCorrect: 'Sifat det(AB) = det(A)·det(B) konsisten dengan perhitungan langsung dari matriks AB pada soal nomor 4: (2x+9)(4y+2) − (3y+4)(x+12) = 5xy − 30 = 15 ⇒ xy = 9.',
      distractorTraps: [
        'Opsi A (3): berhenti pada nilai xy − 6 = 3 tanpa menambahkan 6.',
        'Opsi E (21): lupa membagi 15 dengan det(A) = 5 sehingga menulis xy − 6 = 15.',
      ],
      fastTrickTitle: 'Jangan Kalikan Matriksnya Lagi!',
      fastTrickSteps: [
        'Langsung hitung det(A) = 8 − 3 = 5.',
        'Bagi det(AB) dengan det(A): 15 ÷ 5 = 3, ini adalah det(B).',
        'Karena det(B) = xy − 6 = 3, langsung dapat xy = 9!',
      ],
      speechSummary: 'Jawaban benar adalah C, yaitu 9. Gunakan sifat determinan AB sama dengan determinan A dikali determinan B. Determinan A adalah 5. Maka 15 dibagi 5 sama dengan 3, sehingga determinan B yaitu xy minus 6 sama dengan 3. Jadi xy sama dengan 9.',
    },
  },

  // ===================== SOAL 6 (GEOMETRI SVG) =====================
  {
    number: 6,
    kind: 'multiple-choice',
    topic: 'Geometri & Sudut',
    difficultyLabel: 'Sedang',
    irtA: 1.25,
    irtB: 0.3,
    language: 'id',
    prompt:
      'Pada jajar genjang {{var:PQRS}} di atas, titik {{var:T}} terletak pada sisi {{var:QP}}. Jika besar ∠{{var:PST}} = 28° dan ∠{{var:QTS}} = 146°, maka besar ∠{{var:QRS}} adalah …',
    promptSpeech:
      'Pada jajar genjang P Q R S di atas, titik T terletak pada sisi Q P. Jika besar sudut P S T sama dengan 28 derajat dan sudut Q T S sama dengan 146 derajat, maka besar sudut Q R S adalah?',
    options: [
      { key: 'A', label: '108°' },
      { key: 'B', label: '118°' },
      { key: 'C', label: '122°' },
      { key: 'D', label: '134°' },
      { key: 'E', label: '146°' },
    ],
    correctAnswer: 'B',
    explanation: {
      correctAnswerLabel: 'B. 118°',
      coreConcept: 'Sifat sudut jajar genjang (sudut berhadapan sama besar), sudut berpelurus, dan jumlah sudut dalam segitiga (180°).',
      stimulusKeyInfo: 'Sisi QP sejajar RS, titik T berada di segmen QP, ∠PST = 28°, dan ∠QTS = 146°.',
      formalSteps: [
        'Karena Q, T, P segaris, maka ∠QTS dan ∠PTS saling berpelurus: ∠PTS = 180° − 146° = 34°.',
        'Perhatikan segitiga PTS. Jumlah sudut dalamnya 180°, sehingga ∠SPT = 180° − (∠PTS + ∠PST) = 180° − (34° + 28°) = 180° − 62° = 118°.',
        'Pada jajar genjang PQRS, sudut yang saling berhadapan sama besar, yaitu ∠QRS = ∠QPS = ∠SPT.',
        'Maka besar ∠QRS = 118°.',
      ],
      calculationSummary: '∠PTS = 34° ⇒ ∠SPT = 180° − 34° − 28° = 118° ⇒ ∠QRS = 118°',
      whyCorrect: 'Dapat diverifikasi lewat sudut dalam sepihak: ∠TSR = 180° − 146° = 34°, sehingga ∠PSR = 28° + 34° = 62°. Maka ∠QRS = 180° − 62° = 118°.',
      distractorTraps: [
        'Opsi E (146°): mengira ∠QRS sama besar dengan ∠QTS padahal bukan sudut sehadap/berseberangan.',
        'Opsi C (122°): kekeliruan hitung saat mengurangkan 180° − 62°.',
      ],
      fastTrickTitle: 'Trik Sudut Luar Segitiga',
      fastTrickSteps: [
        'Sudut ∠QTS (146°) adalah sudut luar segitiga PTS.',
        'Sudut luar = jumlah dua sudut dalam di seberangnya: 146° = ∠SPT + 28°.',
        'Langsung dapat ∠SPT = 146° − 28° = 118° = ∠QRS!',
      ],
      speechSummary: 'Jawaban benar adalah B, 118 derajat. Dengan trik sudut luar segitiga P T S, sudut Q T S sebesar 146 derajat sama dengan sudut S P T ditambah 28 derajat. Jadi sudut S P T sama dengan 118 derajat. Karena berhadapan pada jajar genjang, sudut Q R S juga 118 derajat.',
    },
  },

  // ===================== SOAL 7 (GRUP B) =====================
  {
    number: 7,
    kind: 'multiple-choice',
    topic: 'Fungsi & Kurva',
    difficultyLabel: 'Mudah',
    irtA: 1.1,
    irtB: -0.3,
    language: 'id',
    prompt: 'Berdasarkan informasi di atas, kurva {{var:g}}({{var:x}}) memotong sumbu-{{var:y}} di titik …',
    promptSpeech: 'Berdasarkan informasi di atas, kurva g x memotong sumbu y di titik?',
    options: [
      { key: 'A', label: '(0, 16)' },
      { key: 'B', label: '(0, 15)' },
      { key: 'C', label: '(15, 0)' },
      { key: 'D', label: '(5, 0)' },
      { key: 'E', label: '(−3, 0)' },
    ],
    correctAnswer: 'B',
    explanation: {
      correctAnswerLabel: 'B. (0, 15)',
      coreConcept: 'Titik potong grafik fungsi terhadap sumbu-y terjadi ketika absis x = 0.',
      stimulusKeyInfo: 'Pertanyaan menanyakan kurva awal g(x) = 16 − (x − 1)², bukan kurva hasil geser f(x)!',
      formalSteps: [
        'Syarat memotong sumbu-y adalah x = 0.',
        'Substitusi x = 0 ke fungsi g(x) = 16 − (x − 1)².',
        'g(0) = 16 − (0 − 1)² = 16 − (−1)² = 16 − 1 = 15.',
        'Jadi koordinat titik potong sumbu-y adalah (0, 15).',
      ],
      calculationSummary: 'g(0) = 16 − (−1)² = 15 ⇒ titik (0, 15)',
      whyCorrect: 'Titik potong sumbu-y selalu berbentuk (0, y), dan nilai g(0) tepat sama dengan 15.',
      distractorTraps: [
        'Opsi A ((0, 16)): jebakan bagi yang langsung mengambil konstanta 16 tanpa menghitung (−1)².',
        'Opsi C ((15, 0)): koordinat terbalik; itu berada di sumbu-x, bukan sumbu-y.',
      ],
      fastTrickTitle: 'Fokus ke Nama Fungsi!',
      fastTrickSteps: [
        'Pastikan membaca "g(x)" bukan "f(x)".',
        'Tutup x = 0 → sisa 16 − 1 = 15, langsung pilih (0, 15).',
      ],
      speechSummary: 'Jawaban benar adalah B, titik 0 koma 15. Syarat memotong sumbu y adalah x sama dengan 0. Masukkan x sama dengan 0 ke g x, didapat 16 dikurang kuadrat dari minus 1, yaitu 16 dikurang 1 sama dengan 15.',
    },
  },

  // ===================== SOAL 8 (GRUP B) =====================
  {
    number: 8,
    kind: 'multiple-choice',
    topic: 'Fungsi & Kurva',
    difficultyLabel: 'Sedang',
    irtA: 1.25,
    irtB: 0.2,
    language: 'id',
    prompt: 'Titik puncak kurva {{var:f}}({{var:x}}) adalah …',
    promptSpeech: 'Titik puncak kurva f x adalah?',
    options: [
      { key: 'A', label: '(4, 11)' },
      { key: 'B', label: '(−2, 21)' },
      { key: 'C', label: '(−2, 11)' },
      { key: 'D', label: '(4, 21)' },
      { key: 'E', label: '(2, −11)' },
    ],
    correctAnswer: 'C',
    explanation: {
      correctAnswerLabel: 'C. (−2, 11)',
      coreConcept: 'Translasi (pergeseran) titik puncak parabola y = a(x − h)² + k.',
      stimulusKeyInfo: 'g(x) = 16 − (x − 1)² digeser 3 satuan ke kiri dan 5 satuan ke bawah menghasilkan f(x).',
      formalSteps: [
        'Identifikasi titik puncak awal g(x) = −(x − 1)² + 16, yaitu (h, k) = (1, 16).',
        'Translasi 3 satuan ke kiri mengubah koordinat x menjadi x′ = 1 − 3 = −2.',
        'Translasi 5 satuan ke bawah mengubah koordinat y menjadi y′ = 16 − 5 = 11.',
        'Atau lewat persamaan: f(x) = g(x + 3) − 5 = 16 − (x + 2)² − 5 = 11 − (x + 2)², dengan puncak (−2, 11).',
      ],
      calculationSummary: '(1, 16) + (−3, −5) = (−2, 11)',
      whyCorrect: 'Geser kiri mengurangi nilai x dan geser bawah mengurangi nilai y.',
      distractorTraps: [
        'Opsi A ((4, 11)): menggeser ke kanan (+3) alih-alih ke kiri (−3).',
        'Opsi B ((−2, 21)): menggeser ke atas (+5) alih-alih ke bawah (−5).',
      ],
      fastTrickTitle: 'Geser Titiknya Saja, Jangan Ubah Persamaannya!',
      fastTrickSteps: [
        'Puncak g(x): (1, 16).',
        'Kiri 3 → 1 − 3 = −2. Bawah 5 → 16 − 5 = 11.',
        'Titik puncak baru langsung (−2, 11)!',
      ],
      speechSummary: 'Jawaban benar adalah C, titik minus 2 koma 11. Puncak awal kurva g x ada di 1 koma 16. Karena digeser 3 satuan ke kiri, absis menjadi 1 dikurang 3 yaitu minus 2. Karena digeser 5 satuan ke bawah, ordinat menjadi 16 dikurang 5 yaitu 11.',
    },
  },

  // ===================== SOAL 9 (GRUP B) =====================
  {
    number: 9,
    kind: 'multiple-choice',
    topic: 'Fungsi & Kurva',
    difficultyLabel: 'Sedang',
    irtA: 1.3,
    irtB: 0.6,
    language: 'id',
    prompt: 'Pernyataan yang **benar** mengenai kurva {{var:f}}({{var:x}}) adalah …',
    promptSpeech: 'Pernyataan yang benar mengenai kurva f x adalah?',
    options: [
      { key: 'A', label: 'Terbuka ke atas' },
      { key: 'B', label: 'Melalui titik (0, 0)' },
      { key: 'C', label: 'Menyinggung sumbu-{{var:x}}' },
      { key: 'D', label: 'Memiliki sumbu simetri {{var:x}} = 2' },
      { key: 'E', label: 'Titik puncak berada di kuadran II' },
    ],
    correctAnswer: 'E',
    explanation: {
      correctAnswerLabel: 'E. Titik puncak berada di kuadran II',
      coreConcept: 'Analisis karakteristik parabola (arah bukaan, titik potong sumbu, diskriminan, sumbu simetri, dan posisi kuadran).',
      stimulusKeyInfo: 'Dari soal sebelumnya, f(x) = 11 − (x + 2)² = −x² − 4x + 7 dengan puncak (−2, 11).',
      formalSteps: [
        'Uji A: koefisien x² adalah −1 (< 0), sehingga kurva terbuka ke bawah (A salah).',
        'Uji B: f(0) = 11 − 4 = 7 ≠ 0, jadi tidak melalui (0, 0) (B salah).',
        'Uji C: karena puncak di atas sumbu-x (y = 11 > 0) dan terbuka ke bawah, kurva memotong sumbu-x di dua titik berbeda (D = 44 > 0), bukan menyinggung (C salah).',
        'Uji D: sumbu simetri melewati absis puncak, yaitu x = −2, bukan x = 2 (D salah).',
        'Uji E: puncak (−2, 11) memiliki x < 0 dan y > 0, tepat berada di kuadran II (E benar!).',
      ],
      calculationSummary: 'Puncak (−2, 11): x < 0 dan y > 0 ⇒ Kuadran II',
      whyCorrect: 'Kuadran II mencakup seluruh titik dengan koordinat x negatif dan y positif.',
      distractorTraps: [
        'Opsi D (x = 2): jebakan salah tanda dari faktor (x + 2)², padahal pembuat nolnya adalah x = −2.',
        'Opsi A: lupa tanda negatif di depan (x − 1)².',
      ],
      fastTrickTitle: 'Lihat Puncak (−2, 11) Langsung Tentukan Kuadran',
      fastTrickSteps: [
        'Tanda koordinat puncak adalah (−, +).',
        'Urutan kuadran: I (+,+), II (−,+), III (−,−), IV (+,−).',
        'Jadi (−2, 11) pasti berada di kuadran II!',
      ],
      speechSummary: 'Jawaban benar adalah E, titik puncak berada di kuadran dua. Karena titik puncak f x adalah minus 2 koma 11 dengan nilai x negatif dan y positif, posisinya berada di kuadran dua.',
    },
  },

  // ===================== SOAL 10 (GRUP C — GEOMETRI KOORDINAT) =====================
  {
    number: 10,
    kind: 'multiple-choice',
    topic: 'Geometri & Sudut',
    difficultyLabel: 'Sedang',
    irtA: 1.25,
    irtB: 0.3,
    language: 'id',
    prompt: 'Berdasarkan gambar dan informasi di atas, panjang sisi {{var:CD}} adalah …',
    promptSpeech: 'Berdasarkan gambar dan informasi di atas, panjang sisi C D adalah?',
    options: [
      { key: 'A', label: '5{{root:2|2}}' },
      { key: 'B', label: '5{{root:2|3}}' },
      { key: 'C', label: '5{{root:2|5}}' },
      { key: 'D', label: '10{{root:2|2}}' },
      { key: 'E', label: '15' },
    ],
    correctAnswer: 'C',
    explanation: {
      correctAnswerLabel: 'C. 5√5',
      coreConcept: 'Luas jajar genjang (alas × tinggi) dan teorema Pythagoras pada segitiga siku-siku.',
      stimulusKeyInfo: 'Luas ABCD = 150 satuan luas, B(2, 0), E(12, 0), C(17, 0), dan DE ⊥ BC.',
      formalSteps: [
        'Hitung panjang alas BC = absis C − absis B = 17 − 2 = 15 satuan.',
        'Cari tinggi DE menggunakan rumus luas: Luas = BC × DE ⇒ 150 = 15 × DE ⇒ DE = 10 satuan.',
        'Hitung panjang segmen EC = absis C − absis E = 17 − 12 = 5 satuan.',
        'Pada segitiga siku-siku DEC (siku-siku di E): CD² = EC² + DE² = 5² + 10² = 25 + 100 = 125.',
        'Tarik akar kuadrat: CD = √125 = √(25 × 5) = 5√5 satuan.',
      ],
      calculationSummary: 'DE = 150/15 = 10, EC = 5 ⇒ CD = √(5² + 10²) = 5√5',
      whyCorrect: 'Karena 5 : 10 = 1 : 2, sisi miring berbanding √(1² + 2²) = √5, sehingga CD = 5√5.',
      distractorTraps: [
        'Opsi A (5√2): mengira tinggi sama dengan EC sehingga memakai rasio segitiga siku-siku sama kaki.',
        'Opsi D (10√2): keliru menganggap EC = 10.',
      ],
      fastTrickTitle: 'Rasio Segitiga 1 : 2 : √5',
      fastTrickSteps: [
        'DE = 150 ÷ 15 = 10 dan EC = 17 − 12 = 5.',
        'Sederhanakan rasio (5, 10) = 5 × (1, 2).',
        'Sisi miring = 5 × √(1² + 2²) = 5√5!',
      ],
      speechSummary: 'Jawaban benar adalah C, 5 akar 5. Alas B C adalah 17 minus 2 sama dengan 15. Tinggi D E adalah luas 150 dibagi 15 yaitu 10. Jarak E C adalah 5. Dengan Pythagoras, C D adalah akar dari 25 tambah 100 yaitu akar 125, sama dengan 5 akar 5.',
    },
  },

  // ===================== SOAL 11 (GRUP C) =====================
  {
    number: 11,
    kind: 'multiple-choice',
    topic: 'Geometri & Sudut',
    difficultyLabel: 'Sedang',
    irtA: 1.2,
    irtB: 0.5,
    language: 'id',
    prompt: 'Luas daerah segiempat {{var:ABED}} adalah …',
    promptSpeech: 'Luas daerah segiempat A B E D adalah?',
    options: [
      { key: 'A', label: '100' },
      { key: 'B', label: '115' },
      { key: 'C', label: '120' },
      { key: 'D', label: '125' },
      { key: 'E', label: '135' },
    ],
    correctAnswer: 'D',
    explanation: {
      correctAnswerLabel: 'D. 125',
      coreConcept: 'Dekomposisi luas daerah (luas jajar genjang dikurangi segitiga siku-siku) atau rumus luas trapesium siku-siku.',
      stimulusKeyInfo: 'Segiempat ABED terbentuk dari jajar genjang ABCD (luas 150) setelah segitiga siku-siku DEC dipotong.',
      formalSteps: [
        'Hitung luas segitiga siku-siku DEC: alas EC = 17 − 12 = 5 dan tinggi DE = 10.',
        'Luas ΔDEC = ½ × 5 × 10 = 25 satuan luas.',
        'Kurangkan dari luas total jajar genjang: Luas ABED = Luas ABCD − Luas ΔDEC = 150 − 25 = 125.',
        'Verifikasi dengan rumus trapesium: AD = BC = 15, BE = 12 − 2 = 10, t = 10 ⇒ ½ × (15 + 10) × 10 = 125.',
      ],
      calculationSummary: 'Luas ABED = 150 − (½ × 5 × 10) = 150 − 25 = 125',
      whyCorrect: 'Kedua metode (pengurangan segitiga maupun rumus trapesium) tepat menghasilkan 125 satuan luas.',
      distractorTraps: [
        'Opsi A (100): lupa membagi dua saat menghitung luas segitiga (150 − 50 = 100).',
        'Opsi C (120): keliru menggunakan alas segitiga 6.',
      ],
      fastTrickTitle: 'Potong Segitiga Kecilnya!',
      fastTrickSteps: [
        'Luas total = 150.',
        'Segitiga DEC: ½ × 5 × 10 = 25.',
        'Langsung kurangi: 150 − 25 = 125!',
      ],
      speechSummary: 'Jawaban benar adalah D, yaitu 125. Luas segitiga siku-siku D E C adalah setengah kali 5 kali 10 sama dengan 25. Jadi luas A B E D sama dengan 150 dikurang 25, yaitu 125.',
    },
  },

  // ===================== SOAL 12 (GRUP C) =====================
  {
    number: 12,
    kind: 'multiple-choice',
    topic: 'Geometri & Sudut',
    difficultyLabel: 'Sulit',
    irtA: 1.35,
    irtB: 0.7,
    language: 'id',
    prompt: 'Jika ({{var:p}}, {{var:q}}) adalah koordinat titik {{var:A}}, maka nilai {{var:p}} × {{var:q}} adalah …',
    promptSpeech: 'Jika p koma q adalah koordinat titik A, maka nilai p dikali q adalah?',
    options: [
      { key: 'A', label: '30' },
      { key: 'B', label: '20' },
      { key: 'C', label: '0' },
      { key: 'D', label: '−20' },
      { key: 'E', label: '−30' },
    ],
    correctAnswer: 'E',
    explanation: {
      correctAnswerLabel: 'E. −30',
      coreConcept: 'Geometri koordinat dan kesamaan vektor sisi sejajar pada jajar genjang.',
      stimulusKeyInfo: 'B(2, 0), E(12, 0), C(17, 0), dan tinggi DE = 10 sehingga koordinat D adalah (12, 10).',
      formalSteps: [
        'Tentukan koordinat D: karena DE tegak lurus sumbu-x di E(12, 0) dan berada di atas sumbu-x setinggi 10, maka D(12, 10).',
        'Sisi AD sejajar sumbu-x dengan panjang sama seperti BC = 15, mengarah ke kiri dari D.',
        'Hitung absis titik A: p = absis D − 15 = 12 − 15 = −3.',
        'Karena AD mendatar (sejajar BC), ordinat titik A sama dengan ordinat D: q = 10.',
        'Jadi A(−3, 10), sehingga p × q = (−3) × 10 = −30.',
      ],
      calculationSummary: 'D(12, 10) ⇒ A(12 − 15, 10) = (−3, 10) ⇒ p × q = −30',
      whyCorrect: 'Cek vektor: BA = (−3 − 2, 10 − 0) = (−5, 10) sama persis dengan CD = (12 − 17, 10 − 0) = (−5, 10).',
      distractorTraps: [
        'Opsi A (30): keliru menganggap titik A berada di kuadran I (3, 10).',
        'Opsi C (0): mengira titik A tepat berada di sumbu-y.',
      ],
      fastTrickTitle: 'Pergeseran Kembar C → D = B → A',
      fastTrickSteps: [
        'Dari C(17, 0) ke D(12, 10): geser kiri 5, naik 10.',
        'Lakukan hal sama dari B(2, 0): (2 − 5, 0 + 10) = (−3, 10).',
        'Kalikan: (−3) × 10 = −30!',
      ],
      speechSummary: 'Jawaban benar adalah E, minus 30. Pergeseran dari C 17 koma 0 ke D 12 koma 10 adalah ke kiri 5 dan ke atas 10. Terapkan pergeseran sama dari B 2 koma 0 sehingga titik A adalah minus 3 koma 10. Maka p kali q sama dengan minus 3 kali 10, yaitu minus 30.',
    },
  },

  // ===================== SOAL 13 (ISIAN SINGKAT BILANGAN CACAH) =====================
  {
    number: 13,
    kind: 'short-answer',
    topic: 'Pencacahan & Peluang',
    difficultyLabel: 'Sulit',
    irtA: 1.45,
    irtB: 1.1,
    language: 'id',
    prompt:
      'Banyaknya susunan lima angka berbeda dari angka 0, 1, 2, 3, dan 4 (dari kiri ke kanan), yang angka pertamanya **2 atau 3** dan angka terakhirnya **1 atau 3**, adalah … *(tulislah jawaban Anda dengan bilangan cacah)*',
    promptSpeech:
      'Banyaknya susunan lima angka berbeda dari angka 0, 1, 2, 3, dan 4 dari kiri ke kanan, yang angka pertamanya 2 atau 3 dan angka terakhirnya 1 atau 3, adalah berapa? Tulislah jawaban Anda dengan bilangan cacah.',
    inputHint: 'Masukkan bilangan cacah (contoh: 12)',
    correctAnswer: '18',
    explanation: {
      correctAnswerLabel: '18',
      coreConcept: 'Kaidah pencacahan (aturan perkalian) dengan pemisahan kasus akibat irisan angka pada syarat posisi.',
      stimulusKeyInfo: 'Tersedia 5 angka berbeda: {0, 1, 2, 3, 4}. Posisi ke-1 ∈ {2, 3} dan posisi ke-5 ∈ {1, 3}. Perhatikan angka 3 muncul di kedua syarat!',
      formalSteps: [
        'Karena angka 3 bisa menempati posisi pertama sekaligus terlarang berulang di posisi terakhir, pecah menjadi dua kasus saling lepas.',
        'Kasus 1 — Angka pertama adalah 2 (1 pilihan): posisi terakhir boleh 1 atau 3 (2 pilihan). Tersisa 3 angka untuk 3 posisi tengah (3! = 6 cara). Banyak cara = 1 × 6 × 2 = 12.',
        'Kasus 2 — Angka pertama adalah 3 (1 pilihan): karena angka harus berbeda, posisi terakhir hanya boleh 1 (1 pilihan). Tersisa 3 angka untuk 3 posisi tengah (3! = 6 cara). Banyak cara = 1 × 6 × 1 = 6.',
        'Jumlahkan kedua kasus: Total = 12 + 6 = 18 susunan.',
      ],
      calculationSummary: 'Kasus awal 2: 1 × 3! × 2 = 12 | Kasus awal 3: 1 × 3! × 1 = 6 | Total = 18',
      whyCorrect: 'Angka 0 tidak bermasalah karena posisi pertama sudah diisi oleh 2 atau 3. Jadi seluruh 3! = 6 permutasi tengah valid.',
      distractorTraps: [
        'Jawaban salah umum 24: langsung mengalikan 2 × 3! × 2 tanpa membuang kasus terlarang 3 _ _ _ 3.',
        'Jawaban salah umum 12: lupa menghitung salah satu kasus valid.',
      ],
      fastTrickTitle: 'Hitung Semua Pasangan lalu Buang yang Kembar',
      fastTrickSteps: [
        'Hitung pasangan (awal, akhir) tanpa larangan berulang: 2 × 2 = 4 pasangan.',
        'Buang 1 pasangan kembar yaitu (3, 3) → tersisa 3 pasangan valid: (2,1), (2,3), (3,1).',
        'Setiap pasangan menyisakan 3! = 6 susunan tengah → 3 × 6 = 18!',
      ],
      speechSummary: 'Jawaban benar adalah 18. Pasangan angka pertama dan terakhir yang memenuhi syarat tanpa berulang ada tiga, yaitu 2 dan 1, 2 dan 3, serta 3 dan 1. Setiap pasangan menyisakan 3 faktorial sama dengan 6 susunan angka tengah. Jadi total ada 3 kali 6 sama dengan 18 susunan.',
    },
  },

  // ===================== SOAL 14 =====================
  {
    number: 14,
    kind: 'multiple-choice',
    topic: 'Aljabar & Operasi',
    difficultyLabel: 'Sedang',
    irtA: 1.2,
    irtB: 0.4,
    language: 'id',
    prompt: 'Manakah di bawah ini yang memiliki nilai **terbesar**?',
    promptSpeech: 'Manakah di bawah ini yang memiliki nilai terbesar?',
    options: [
      { key: 'A', label: '18% dari 320' },
      { key: 'B', label: '22% dari 280' },
      { key: 'C', label: '24% dari 260' },
      { key: 'D', label: '25% dari 250' },
      { key: 'E', label: '27% dari 230' },
    ],
    correctAnswer: 'D',
    explanation: {
      correctAnswerLabel: 'D. 25% dari 250',
      coreConcept: 'Ketaksamaan AM-GM / sifat nilai maksimum hasil kali dua bilangan dengan jumlah konstan.',
      stimulusKeyInfo: 'Jika angka persen dan puluhan dijumlahkan, setiap opsi memiliki jumlah yang sama persis: a + b = 50!',
      formalSteps: [
        'Sederhanakan bentuk menjadi 0,1 × (a × b): A = 0,1(18×32), B = 0,1(22×28), C = 0,1(24×26), D = 0,1(25×25), E = 0,1(27×23).',
        'Amati bahwa pada semua opsi, a + b = 50.',
        'Tuliskan a = 25 − d dan b = 25 + d, maka a × b = 25² − d² = 625 − d².',
        'Nilai a × b mencapai maksimum ketika d² paling kecil, yaitu d = 0 (a = b = 25).',
        'Nilai pasti: A = 57,6 | B = 61,6 | C = 62,4 | D = 62,5 | E = 62,1.',
      ],
      calculationSummary: 'a + b = 50 ⇒ maks(a·b) di a = b = 25 ⇒ 25% × 250 = 62,5',
      whyCorrect: 'Selisih kedua faktor opsi D adalah 0 (paling rapat), sehingga 625 − 0² = 625 adalah yang terbesar.',
      distractorTraps: [
        'Opsi A: tergoda angka pengali terbesar (320) tanpa sadar persennya paling kecil (18%).',
        'Opsi E: tergoda persen terbesar (27%) padahal pengalinya paling kecil (230).',
      ],
      fastTrickTitle: 'Hukum "Paling Dekat, Paling Gede"',
      fastTrickSteps: [
        'Cek jumlah faktor: 18+32 = 22+28 = 24+26 = 25+25 = 27+23 = 50.',
        'Karena jumlahnya sama, pemenangnya selalu pasangan dengan selisih terkecil: 25 dan 25 (D)!',
      ],
      speechSummary: 'Jawaban benar adalah D, 25 persen dari 250. Jumlah pasangan angka di semua opsi sama-sama 50. Untuk jumlah tetap, hasil kali terbesar selalu terjadi saat kedua angka paling dekat, yaitu 25 dan 25, menghasilkan 62 koma 5.',
    },
  },

  // ===================== SOAL 15 =====================
  {
    number: 15,
    kind: 'multiple-choice',
    topic: 'Teori Bilangan',
    difficultyLabel: 'HOTS',
    irtA: 1.5,
    irtB: 1.2,
    language: 'id',
    prompt: 'Manakah di antara bilangan berikut yang merupakan **bilangan kuadrat sempurna**?',
    promptSpeech: 'Manakah di antara bilangan berikut yang merupakan bilangan kuadrat sempurna?',
    options: [
      { key: 'A', label: '{{pow:6|3}} × {{pow:10|4}} × {{pow:15|5}}' },
      { key: 'B', label: '{{pow:6|4}} × {{pow:10|5}} × {{pow:15|4}}' },
      { key: 'C', label: '{{pow:6|5}} × {{pow:10|7}} × {{pow:15|3}}' },
      { key: 'D', label: '{{pow:6|6}} × {{pow:10|5}} × {{pow:15|5}}' },
      { key: 'E', label: '{{pow:6|7}} × {{pow:10|6}} × {{pow:15|6}}' },
    ],
    correctAnswer: 'C',
    explanation: {
      correctAnswerLabel: 'C. 6⁵ × 10⁷ × 15³',
      coreConcept: 'Faktorisasi prima dan syarat kuadrat sempurna (seluruh eksponen faktor prima harus genap).',
      stimulusKeyInfo: 'Basis 6, 10, dan 15 bukan bilangan prima! Ketiganya saling berbagi faktor prima 2, 3, dan 5.',
      formalSteps: [
        'Urai setiap basis ke faktor prima: 6 = 2 × 3, 10 = 2 × 5, dan 15 = 3 × 5.',
        'Bentuk umum: 6ᵃ · 10ᵇ · 15ᶜ = {{pow:2|a+b}} · {{pow:3|a+c}} · {{pow:5|b+c}}.',
        'Syarat kuadrat sempurna: (a + b), (a + c), dan (b + c) semuanya harus genap.',
        'Hal ini terjadi jika dan hanya jika paritas a, b, dan c SAMA (semuanya genap, atau semuanya ganjil).',
        'Cek opsi C (a=5, b=7, c=3 — ketiganya ganjil!): {{pow:2|5+7}} · {{pow:3|5+3}} · {{pow:5|7+3}} = 2¹² · 3⁸ · 5¹⁰ = (2⁶ · 3⁴ · 5⁵)².',
      ],
      calculationSummary: '6⁵ · 10⁷ · 15³ = 2¹² · 3⁸ · 5¹⁰ = (2⁶ · 3⁴ · 5⁵)²',
      whyCorrect: 'Hanya opsi C yang membuat jumlah pasangan eksponen (5+7=12, 5+3=8, 7+3=10) seluruhnya genap.',
      distractorTraps: [
        'Banyak siswa terkecoh mengira semua pangkat harus genap, padahal pada basis 6, 10, 15, tiga pangkat ganjil pun saling menggenapkan!',
        'Opsi D (6, 5, 5): pangkat 3 = 11 dan pangkat 2 = 11 (ganjil, bukan kuadrat sempurna).',
      ],
      fastTrickTitle: 'Cek Paritas (Ganjil/Genap) 3 Detik!',
      fastTrickSteps: [
        'Syarat untuk 6ᵃ · 10ᵇ · 15ᶜ: ketiga pangkat wajib sama jenis (semua genap ATAU semua ganjil).',
        'A (G,N,G) ✗ · B (N,G,N) ✗ · C (G,G,G) ✓ · D (N,G,G) ✗ · E (G,N,N) ✗.',
        'Langsung pilih C tanpa hitung pangkat!',
      ],
      speechSummary: 'Jawaban benar adalah C, 6 pangkat 5 kali 10 pangkat 7 kali 15 pangkat 3. Karena 6 adalah 2 kali 3, 10 adalah 2 kali 5, dan 15 adalah 3 kali 5, hasil faktorisasi prima memiliki pangkat 2 sebanyak 12, pangkat 3 sebanyak 8, dan pangkat 5 sebanyak 10. Semuanya genap, jadi merupakan kuadrat sempurna.',
    },
  },

  // ===================== SOAL 16 (PILIHAN GANDA KOMPLEKS 1-4) =====================
  {
    number: 16,
    kind: 'complex-statements',
    topic: 'Fungsi & Kurva',
    difficultyLabel: 'Sedang',
    irtA: 1.3,
    irtB: 0.6,
    language: 'id',
    prompt:
      'Suatu garis pada bidang-{{var:xy}} melalui titik (4, −3) dan mempunyai gradien −{{frac:2|5}}. Manakah titik di bawah ini yang **tidak dilalui** garis tersebut?',
    promptSpeech:
      'Suatu garis pada bidang x y melalui titik 4 koma minus 3 dan mempunyai gradien minus 2 per 5. Manakah titik di bawah ini yang tidak dilalui garis tersebut?',
    statements: ['(1) (−6, 1)', '(2) (−11, 2)', '(3) (9, −5)', '(4) (−1, −2)'],
    options: [
      { key: 'A', label: '(1), (2), dan (3)' },
      { key: 'B', label: '(1) dan (3)' },
      { key: 'C', label: '(2) dan (4)' },
      { key: 'D', label: '(4) saja' },
      { key: 'E', label: '(1), (2), (3), dan (4)' },
    ],
    correctAnswer: 'C',
    explanation: {
      correctAnswerLabel: 'C. (2) dan (4)',
      coreConcept: 'Persamaan garis lurus bentuk titik-gradien serta uji keanggotaan titik pada garis.',
      stimulusKeyInfo: 'Titik acuan (4, −3), gradien m = −2/5. Perhatikan kata kunci "TIDAK dilalui"!',
      formalSteps: [
        'Bentuk persamaan garis: y − (−3) = −(2/5)(x − 4) ⇒ 5(y + 3) = −2(x − 4).',
        'Rapikan menjadi bentuk umum: 2x + 5y = −7.',
        'Uji (1) (−6, 1): 2(−6) + 5(1) = −12 + 5 = −7 (DILALUI).',
        'Uji (2) (−11, 2): 2(−11) + 5(2) = −22 + 10 = −12 ≠ −7 (TIDAK dilalui).',
        'Uji (3) (9, −5): 2(9) + 5(−5) = 18 − 25 = −7 (DILALUI).',
        'Uji (4) (−1, −2): 2(−1) + 5(−2) = −2 − 10 = −12 ≠ −7 (TIDAK dilalui).',
      ],
      calculationSummary: 'Persamaan: 2x + 5y = −7 | Gagal: (2) dan (4)',
      whyCorrect: 'Titik (2) dan (4) sama-sama menghasilkan 2x + 5y = −12, bukan −7.',
      distractorTraps: [
        'Opsi B ((1) dan (3)): jebakan fatal bagi siswa yang lupa kata "tidak", sehingga malah memilih titik yang dilalui.',
      ],
      fastTrickTitle: 'Bentuk 2x + 5y = −7 dalam Sekejap',
      fastTrickSteps: [
        'Gradien −2/5 selalu langsung jadi 2x + 5y = C.',
        'Masukkan (4, −3) → C = 8 − 15 = −7.',
        'Uji cepat semua titik ke 2x + 5y: hanya (2) dan (4) yang tidak sama dengan −7!',
      ],
      speechSummary: 'Jawaban benar adalah C, pernyataan 2 dan 4. Persamaan garisnya adalah 2x tambah 5y sama dengan minus 7. Titik 1 dan 3 memenuhi persamaan tersebut, sedangkan titik 2 dan 4 menghasilkan minus 12 sehingga tidak dilalui garis.',
    },
  },

  // ===================== SOAL 17 (TABEL OPERASI + P & Q, 4 OPSI) =====================
  {
    number: 17,
    kind: 'comparison-pq',
    topic: 'Operasi Khusus',
    difficultyLabel: 'Sulit',
    irtA: 1.4,
    irtB: 1.0,
    language: 'id',
    prompt:
      'Berdasarkan informasi pada tabel operasi ⋆ dan definisi ⋄ di atas, manakah hubungan antara kuantitas {{var:P}} dan {{var:Q}} berikut yang benar?',
    promptSpeech:
      'Berdasarkan informasi pada tabel operasi bintang dan definisi wajik di atas, manakah hubungan antara kuantitas P dan Q berikut yang benar? Kuantitas P adalah 7 wajik 4 atau 9 bintang 2. Kuantitas Q adalah 6.',
    pqTable: {
      pExpr: '7 ⋄ 4  atau  9 ⋆ 2',
      qExpr: '6',
    },
    options: [
      { key: 'A', label: '{{var:P}} > {{var:Q}}' },
      { key: 'B', label: '{{var:P}} < {{var:Q}}' },
      { key: 'C', label: '{{var:P}} = {{var:Q}}' },
      {
        key: 'D',
        label: 'Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas',
      },
    ],
    correctAnswer: 'A',
    explanation: {
      correctAnswerLabel: 'A. P > Q',
      coreConcept: 'Pembacaan tabel operasi biner non-komutatif (baris = elemen pertama, kolom = elemen kedua) dan evaluasi komposisi operasi.',
      stimulusKeyInfo: 'a ⋄ b = (a ⋆ b) − b. Hati-hati: urutan baris dan kolom sangat menentukan hasil!',
      formalSteps: [
        'Hitung kemungkinan pertama P = 7 ⋄ 4 = (7 ⋆ 4) − 4.',
        'Pada tabel, cari baris 7 dan kolom 4 ⇒ 7 ⋆ 4 = 13.',
        'Maka 7 ⋄ 4 = 13 − 4 = 9.',
        'Hitung kemungkinan kedua P = 9 ⋆ 2: cari baris 9 dan kolom 2 ⇒ 9 ⋆ 2 = 7.',
        'Jadi nilai P yang mungkin adalah 9 atau 7.',
        'Bandingkan kedua nilai dengan Q = 6: karena 9 > 6 dan 7 > 6, hubungan P > Q selalu benar!',
      ],
      calculationSummary: '7 ⋄ 4 = 13 − 4 = 9 (> 6) | 9 ⋆ 2 = 7 (> 6) ⇒ P > Q pasti benar',
      whyCorrect: 'Meskipun P memiliki dua nilai berbeda (9 atau 7), keduanya sama-sama lebih besar dari Q = 6, sehingga hubungan P > Q dapat diputuskan secara pasti.',
      distractorTraps: [
        'Opsi D (tidak cukup): jebakan bagi yang mengira adanya kata "atau" otomatis berarti D, atau terbalik membaca 2 ⋆ 9 = 6 dan mengira P bisa sama dengan Q!',
        'Opsi D juga menjebak jika salah rumus mengurangi dengan a (13 − 7 = 6) alih-alih b (4).',
      ],
      fastTrickTitle: 'Cek Kedua Kemungkinan Sebelum Tergoda Opsi D',
      fastTrickSteps: [
        'Baris 7 kolom 4 = 13, kurangi kanan (4) → 9 (> 6).',
        'Baris 9 kolom 2 = 7 (> 6).',
        'Dua-duanya mengalahkan 6 → pasti P > Q (A)!',
      ],
      speechSummary: 'Jawaban benar adalah A, P lebih besar dari Q. Nilai 7 wajik 4 adalah 13 dikurang 4 sama dengan 9. Nilai 9 bintang 2 adalah baris 9 kolom 2 yaitu 7. Baik 9 maupun 7 keduanya lebih besar dari Q yang bernilai 6.',
    },
  },

  // ===================== SOAL 18 (FUNGSI INVERS + P & Q, 4 OPSI) =====================
  {
    number: 18,
    kind: 'comparison-pq',
    topic: 'Fungsi & Kurva',
    difficultyLabel: 'Sulit',
    irtA: 1.35,
    irtB: 0.9,
    language: 'id',
    prompt:
      'Fungsi {{var:h}} didefinisikan sebagai {{var:h}}({{var:x}}) = {{frac:3{{var:x}} − 1|{{var:x}} + 2}} untuk {{var:x}} ≠ −2. Berdasarkan informasi yang diberikan, manakah hubungan antara kuantitas {{var:P}} dan {{var:Q}} berikut yang benar?',
    promptSpeech:
      'Fungsi h didefinisikan sebagai h x sama dengan pecahan (3x dikurang 1) per (x ditambah 2) untuk x tidak sama dengan minus 2. Bandingkan kuantitas P yaitu h invers a untuk a sama dengan 1 atau a sama dengan 2, dengan kuantitas Q yaitu 4.',
    pqTable: {
      pExpr: '{{inv:h}}(a) untuk a = 1 atau a = 2',
      qExpr: '4',
    },
    options: [
      { key: 'A', label: '{{var:P}} > {{var:Q}}' },
      { key: 'B', label: '{{var:P}} < {{var:Q}}' },
      { key: 'C', label: '{{var:P}} = {{var:Q}}' },
      {
        key: 'D',
        label: 'Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas',
      },
    ],
    correctAnswer: 'D',
    explanation: {
      correctAnswerLabel: 'D. Informasi tidak cukup',
      coreConcept: 'Fungsi invers pecahan linear dan perbandingan dua kuantitas.',
      stimulusKeyInfo: 'P = h⁻¹(a) untuk a = 1 atau a = 2, sedangkan Q = 4.',
      formalSteps: [
        'Tentukan rumus invers dari h(x) = (3x − 1)/(x + 2):',
        'y(x + 2) = 3x − 1 ⇒ xy + 2y = 3x − 1 ⇒ x(y − 3) = −2y − 1 ⇒ h⁻¹(a) = (2a + 1)/(3 − a).',
        'Hitung untuk a = 1: h⁻¹(1) = (2(1) + 1)/(3 − 1) = 3/2 = 1,5. Bandingkan dengan Q = 4 ⇒ P < Q.',
        'Hitung untuk a = 2: h⁻¹(2) = (2(2) + 1)/(3 − 2) = 5/1 = 5. Bandingkan dengan Q = 4 ⇒ P > Q.',
        'Karena satu nilai memberi P < Q dan nilai lainnya memberi P > Q, hubungan tidak tunggal.',
      ],
      calculationSummary: 'a = 1 ⇒ P = 1,5 (< 4) | a = 2 ⇒ P = 5 (> 4) ⇒ Tidak cukup',
      whyCorrect: 'Tidak ada satu pun dari tiga relasi (P > Q, P < Q, atau P = Q) yang berlaku untuk kedua nilai a.',
      distractorTraps: [
        'Opsi B atau A: muncul jika hanya menghitung salah satu nilai a (misalnya hanya a = 1 atau hanya a = 2).',
      ],
      fastTrickTitle: 'Langsung Selesaikan h(x) = a Tanpa Cari Rumus Invers!',
      fastTrickSteps: [
        'h⁻¹(1) artinya (3x−1)/(x+2) = 1 ⇒ 3x − 1 = x + 2 ⇒ 2x = 3 ⇒ x = 1,5 (< 4).',
        'h⁻¹(2) artinya (3x−1)/(x+2) = 2 ⇒ 3x − 1 = 2x + 4 ⇒ x = 5 (> 4).',
        'Satu di bawah 4, satu di atas 4 → langsung pilih D!',
      ],
      speechSummary: 'Jawaban benar adalah D, informasi tidak cukup. Saat a sama dengan 1, didapat nilai h invers adalah 1 koma 5 yang kurang dari 4. Saat a sama dengan 2, didapat nilai h invers adalah 5 yang lebih dari 4. Karena hasilnya berlawanan, hubungan P dan Q tidak dapat diputuskan.',
    },
  },

  // ===================== SOAL 19 (KECUKUPAN DATA) =====================
  {
    number: 19,
    kind: 'data-sufficiency',
    topic: 'Kecukupan Data',
    difficultyLabel: 'Sulit',
    irtA: 1.45,
    irtB: 1.1,
    language: 'id',
    prompt:
      'Diketahui persamaan garis lurus ℓ yaitu {{var:y}} = {{var:mx}} + {{var:c}} dengan {{var:c}} > 0. Apakah garis ℓ **melalui kuadran III**?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.',
    promptSpeech:
      'Diketahui persamaan garis lurus l yaitu y sama dengan m x ditambah c dengan c lebih dari 0. Apakah garis l melalui kuadran tiga? Putuskan apakah pernyataan 1 dan 2 cukup.',
    statements: [
      '(1) Garis ℓ memotong sumbu-x positif.',
      '(2) Garis ℓ tegak lurus terhadap garis 2x − 3y = 6.',
    ],
    options: [
      { key: 'A', label: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.' },
      { key: 'B', label: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.' },
      { key: 'C', label: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup.' },
      { key: 'D', label: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.' },
      { key: 'E', label: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.' },
    ],
    correctAnswer: 'D',
    explanation: {
      correctAnswerLabel: 'D. (1) SAJA cukup dan (2) SAJA cukup',
      coreConcept: 'Kecukupan data pada geometri garis lurus: hubungan titik potong sumbu-y, gradien, dan lintasan kuadran.',
      stimulusKeyInfo: 'Karena c > 0, garis pasti melewati sumbu-y positif di (0, c). Garis melewati kuadran III (x < 0, y < 0) HANYA JIKA gradien m > 0.',
      formalSteps: [
        'Sederhanakan pertanyaan utama: untuk x < 0, y = mx + c bisa negatif hanya bila m > 0. Bila m ≤ 0, y selalu positif di kiri sumbu-y (tidak lewat kuadran III).',
        'Evaluasi Pernyataan (1): garis melalui (0, c) dengan c > 0 dan (x₀, 0) dengan x₀ > 0. Maka gradien m = (0 − c)/(x₀ − 0) = −c/x₀ < 0. Jadi jawaban pasti: TIDAK melalui kuadran III. Pernyataan (1) CUKUP.',
        'Evaluasi Pernyataan (2): garis 2x − 3y = 6 ⇔ y = (2/3)x − 2 memiliki gradien m₂ = 2/3. Karena tegak lurus, m = −1/m₂ = −3/2 < 0. Jadi jawaban pasti: TIDAK melalui kuadran III. Pernyataan (2) CUKUP.',
        'Kesimpulan: masing-masing pernyataan secara terpisah sudah cukup.',
      ],
      calculationSummary: '(1) ⇒ m < 0 (TIDAK, cukup) | (2) ⇒ m = −3/2 < 0 (TIDAK, cukup)',
      whyCorrect: 'Ingat prinsip kecukupan data: jawaban pasti "TIDAK" juga berarti pernyataan tersebut CUKUP menjawab pertanyaan!',
      distractorTraps: [
        'Opsi E: jebakan terbesar karena siswa mengira jawaban "tidak melewati kuadran III" berarti data tidak cukup.',
        'Opsi A: lupa menghitung gradien garis tegak lurus pada pernyataan (2).',
      ],
      fastTrickTitle: 'Sketsa Garis Turun di Kepala!',
      fastTrickSteps: [
        'Titik awal di atas sumbu-x (c > 0).',
        '(1) Turun menuju sumbu-x positif → pasti ke kanan-bawah (II → I → IV, lewat tanpa sentuh III). Cukup!',
        '(2) Gradien tegak lurus bernilai negatif → pasti turun ke kanan-bawah (tidak sentuh III). Cukup! Pilih D.',
      ],
      speechSummary: 'Jawaban benar adalah D, pernyataan 1 saja cukup dan pernyataan 2 saja cukup. Dari kedua pernyataan secara terpisah kita tahu gradien garis bernilai negatif. Karena titik potong sumbu y positif dan garis miring turun, garis pasti tidak melalui kuadran tiga.',
    },
  },

  // ===================== SOAL 20 (KECUKUPAN DATA) =====================
  {
    number: 20,
    kind: 'data-sufficiency',
    topic: 'Kecukupan Data',
    difficultyLabel: 'HOTS',
    irtA: 1.55,
    irtB: 1.3,
    language: 'id',
    prompt:
      'Berapakah nilai dari 4{{pow:a|2}} − 9{{pow:b|2}}?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.',
    promptSpeech:
      'Berapakah nilai dari 4 a kuadrat dikurang 9 b kuadrat? Putuskan apakah pernyataan 1 dan 2 berikut cukup untuk menjawab pertanyaan tersebut.',
    statements: ['(1) 2a − 3b = 4a', '(2) 2a + 3b = 0'],
    options: [
      { key: 'A', label: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.' },
      { key: 'B', label: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.' },
      { key: 'C', label: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU saja tidak cukup.' },
      { key: 'D', label: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.' },
      { key: 'E', label: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.' },
    ],
    correctAnswer: 'D',
    explanation: {
      correctAnswerLabel: 'D. (1) SAJA cukup dan (2) SAJA cukup',
      coreConcept: 'Faktorisasi selisih dua kuadrat: A² − B² = (A + B)(A − B) dan sifat perkalian dengan nol.',
      stimulusKeyInfo: 'Bentuk 4a² − 9b² dapat difaktorkan menjadi (2a + 3b)(2a − 3b).',
      formalSteps: [
        'Faktorkan bentuk yang ditanyakan: 4a² − 9b² = (2a + 3b)(2a − 3b).',
        'Cek Pernyataan (1): 2a − 3b = 4a. Pindahkan 2a ke kanan: −3b = 2a ⇒ 2a + 3b = 0.',
        'Substitusi ke faktorisasi: (2a + 3b)(2a − 3b) = 0 × (4a) = 0. Nilainya tunggal dan pasti! Maka (1) CUKUP.',
        'Cek Pernyataan (2): 2a + 3b = 0.',
        'Substitusi ke faktorisasi: (2a + 3b)(2a − 3b) = 0 × (2a − 3b) = 0. Nilainya juga tunggal dan pasti! Maka (2) CUKUP.',
      ],
      calculationSummary: '4a² − 9b² = (2a + 3b)(2a − 3b) | (1) ⇒ 2a + 3b = 0 ⇒ 0 | (2) ⇒ 0',
      whyCorrect: 'Berapa pun nilai a dan b secara individual, selama 2a + 3b = 0 hasil perkalian dengan faktor apa pun tetap 0!',
      distractorTraps: [
        'Opsi E: jebakan paling legendaris! Siswa mengira "2 variabel hanya 1 persamaan pasti tidak cukup", padahal yang ditanyakan adalah nilai ekspresi 4a² − 9b², bukan nilai a dan b terpisah.',
        'Opsi C: mengira butuh kedua pernyataan untuk mencari nilai a dan b.',
      ],
      fastTrickTitle: 'Cek Faktor Nol Sebelum Hitung Variabel!',
      fastTrickSteps: [
        'Ingat: untuk mencari hasil perkalian (X)(Y), cukup tahu salah satu bernilai 0.',
        'Dari (1): 2a − 3b = 4a langsung jadi 2a + 3b = 0 → hasil pasti 0. Cukup!',
        'Dari (2): 2a + 3b = 0 → hasil pasti 0. Cukup! Langsung pilih D!',
      ],
      speechSummary: 'Jawaban benar adalah D, pernyataan 1 saja cukup dan pernyataan 2 saja cukup. Faktorkan 4a kuadrat minus 9b kuadrat menjadi 2a tambah 3b dikali 2a minus 3b. Baik dari pernyataan 1 maupun pernyataan 2, didapat 2a tambah 3b sama dengan 0. Nol dikali berapa pun hasilnya pasti 0.',
    },
  },
];

/**
 * Exact slide grouping structure faithfully matching the PDF:
 * - Standalone questions stay standalone.
 * - Shared stimuli (Q4–5, Q7–9, Q10–12) stay grouped together on one slide.
 * Total: 15 slides covering exactly 20 questions.
 */
export const QUESTION_GROUPS: QuestionGroup[] = [
  {
    id: 'group-1',
    label: 'Soal 1',
    questionNumbers: [1],
    stimulus: { type: 'none' },
  },
  {
    id: 'group-2',
    label: 'Soal 2',
    questionNumbers: [2],
    stimulus: { type: 'none' },
  },
  {
    id: 'group-3',
    label: 'Soal 3',
    questionNumbers: [3],
    stimulus: { type: 'none' },
  },
  {
    id: 'group-4-5',
    label: 'Soal 4–5',
    questionNumbers: [4, 5],
    stimulus: {
      type: 'matrices',
      title: 'Stimulus Bersama (Untuk Soal 4 dan 5)',
      text: 'Diberikan dua buah matriks berordo 2 × 2 sebagai berikut:',
      speechText:
        'Stimulus bersama untuk soal 4 dan 5. Diberikan matriks A dengan baris pertama 2 dan 3, baris kedua 1 dan 4. Dan matriks B dengan baris pertama x dan 2, baris kedua 3 dan y.',
      matrices: [
        {
          name: 'A',
          rows: [
            [2, 3],
            [1, 4],
          ],
        },
        {
          name: 'B',
          rows: [
            ['x', 2],
            [3, 'y'],
          ],
        },
      ],
    },
  },
  {
    id: 'group-6',
    label: 'Soal 6',
    questionNumbers: [6],
    stimulus: {
      type: 'parallelogram-angle',
      title: 'Ilustrasi Geometri Jajar Genjang PQRS',
      text: 'Perhatikan jajar genjang PQRS di bawah ini dengan titik T terletak pada sisi QP.',
      speechText:
        'Perhatikan gambar jajar genjang P Q R S. Sisi Q P di atas sejajar dengan sisi R S di bawah. Titik T terletak pada sisi Q P dan dihubungkan ke sudut S. Besar sudut P S T adalah 28 derajat dan sudut tumpul Q T S adalah 146 derajat.',
    },
  },
  {
    id: 'group-7-9',
    label: 'Soal 7–9',
    questionNumbers: [7, 8, 9],
    stimulus: {
      type: 'parabola-shift',
      title: 'Stimulus Bersama (Untuk Soal 7, 8, dan 9)',
      text: 'Diketahui kurva {{var:y}} = {{var:f}}({{var:x}}) diperoleh dengan menggeser kurva {{var:g}}({{var:x}}) = 16 − ({{var:x}} − 1){{pow:|2}} sejauh **3 satuan ke kiri** dan **5 satuan ke bawah**.',
      speechText:
        'Stimulus bersama untuk soal 7, 8, dan 9. Diketahui kurva y sama dengan f x diperoleh dengan menggeser kurva g x sama dengan 16 dikurang kuadrat dari (x minus 1) sejauh 3 satuan ke kiri dan 5 satuan ke bawah.',
    },
  },
  {
    id: 'group-10-12',
    label: 'Soal 10–12',
    questionNumbers: [10, 11, 12],
    stimulus: {
      type: 'parallelogram-coord',
      title: 'Stimulus Bersama (Untuk Soal 10, 11, dan 12)',
      text: 'Jajar genjang {{var:ABCD}} memiliki luas **150 satuan luas**. Titik {{var:E}} terletak pada sisi {{var:BC}} sehingga garis {{var:DE}} tegak lurus terhadap {{var:BC}} ({{var:DE}} ⊥ {{var:BC}}).',
      speechText:
        'Stimulus bersama untuk soal 10, 11, dan 12. Jajar genjang A B C D memiliki luas 150 satuan luas. Titik E terletak pada sisi B C sehingga garis D E tegak lurus terhadap B C. Koordinat pada sumbu x adalah B di 2 koma 0, E di 12 koma 0, dan C di 17 koma 0.',
    },
  },
  {
    id: 'group-13',
    label: 'Soal 13',
    questionNumbers: [13],
    stimulus: { type: 'none' },
  },
  {
    id: 'group-14',
    label: 'Soal 14',
    questionNumbers: [14],
    stimulus: { type: 'none' },
  },
  {
    id: 'group-15',
    label: 'Soal 15',
    questionNumbers: [15],
    stimulus: { type: 'none' },
  },
  {
    id: 'group-16',
    label: 'Soal 16',
    questionNumbers: [16],
    stimulus: { type: 'none' },
  },
  {
    id: 'group-17',
    label: 'Soal 17',
    questionNumbers: [17],
    stimulus: {
      type: 'binary-op-table',
      title: 'Tabel Operasi ⋆ dan Definisi ⋄',
      text: 'Tabel berikut menyajikan operasi **⋆** pada himpunan {2, 4, 6, 7, 9} (baris = elemen pertama, kolom = elemen kedua). Operasi **⋄** didefinisikan sebagai **{{var:a}} ⋄ {{var:b}} = ({{var:a}} ⋆ {{var:b}}) − {{var:b}}** untuk semua {{var:a}}, {{var:b}} ∈ {2, 4, 6, 7, 9}.',
      speechText:
        'Tabel berikut menyajikan operasi bintang pada himpunan 2, 4, 6, 7, 9 dengan baris sebagai elemen pertama dan kolom sebagai elemen kedua. Operasi wajik didefinisikan sebagai a wajik b sama dengan (a bintang b) dikurang b.',
      binaryOpTable: {
        symbol: '⋆',
        headers: [2, 4, 6, 7, 9],
        cells: [
          [4, 7, 2, 9, 6],
          [6, 9, 7, 4, 2],
          [9, 2, 11, 6, 7],
          [4, 13, 9, 12, 6],
          [7, 6, 14, 11, 15],
        ],
      },
      note: 'Cara baca: untuk mencari a ⋆ b, ambil angka pada baris a dan kolom b.',
    },
  },
  {
    id: 'group-18',
    label: 'Soal 18',
    questionNumbers: [18],
    stimulus: { type: 'none' },
  },
  {
    id: 'group-19',
    label: 'Soal 19',
    questionNumbers: [19],
    stimulus: { type: 'none' },
  },
  {
    id: 'group-20',
    label: 'Soal 20',
    questionNumbers: [20],
    stimulus: { type: 'none' },
  },
];

export const QUESTIONS_BY_NUMBER: Record<number, QuestionItem> = QUESTIONS.reduce(
  (acc, q) => {
    acc[q.number] = q;
    return acc;
  },
  {} as Record<number, QuestionItem>
);
