/* =========================================================
   CBT Mandiri – Computer Based Test (SMAN 3 Kota Blitar)
   app.js · Lengkap, Tanpa Build Step, Siap GitHub Pages
   ========================================================= */
(() => {
  'use strict';

  const DATA_DIR = 'data/';
  const LS_KEYS = {
    settings: 'cbtm.settings.v1',
    customExams: 'cbtm.customExams.v1',
    activeSession: 'cbtm.activeSession.v1',
    banks: 'cbtm.banks.v1',
    history: 'cbtm.history.v1'
  };

  const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', "Jum'at", 'Sabtu'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const SESI_1 = { jam: 1, timeRange: '07.00–09.00', session: 1, duration: 120, durationOptions: [120] };
  const SESI_2 = { jam: 2, timeRange: '10.00–11.00', session: 2, duration: 90, durationOptions: [90, 60] };

  const RAW_SCHEDULE = [
    ['bahasa-indonesia', 'Bahasa Indonesia', '2026-11-30', SESI_1],
    ['pkn', 'PKn', '2026-11-30', SESI_2],
    ['matematika', 'Matematika', '2026-12-01', SESI_1],
    ['pjok', 'PJOK', '2026-12-01', SESI_2],
    ['biologi', 'Biologi', '2026-12-02', SESI_1],
    ['pendidikan-agama', 'Pendidikan Agama', '2026-12-02', SESI_2],
    ['fisika', 'Fisika', '2026-12-03', SESI_1],
    ['seni-budaya', 'Seni Budaya', '2026-12-03', SESI_2],
    ['kimia', 'Kimia', '2026-12-04', SESI_1],
    ['sejarah', 'Sejarah', '2026-12-04', SESI_2],
    ['matematika-lanjut', 'Matematika Lanjut', '2026-12-07', SESI_1],
    ['bahasa-jawa', 'Bahasa Jawa', '2026-12-07', SESI_2],
    ['bahasa-inggris', 'Bahasa Inggris', '2026-12-08', SESI_1],
    ['informatika', 'Informatika', '2026-12-09', SESI_1]
  ];

  const SCHEDULE = RAW_SCHEDULE.map(([id, subject, date, s], idx) => ({
    id, subject, date, ...s, order: idx + 1, builtin: true, examTitle: 'Simulasi ASAS Ganjil 2026/2027'
  }));

  const TYPES = {
    single_choice: { label: 'Pilihan Ganda', short: 'PG', hint: 'Pilih satu jawaban yang paling tepat:' },
    multiple_choice: { label: 'PG Kompleks', short: 'PG Kompleks', hint: 'Pilih lebih dari satu jawaban yang tepat:' },
    true_false: { label: 'Benar–Salah', short: 'Benar/Salah', hint: 'Tentukan apakah pernyataan berikut Benar atau Salah:' },
    short_answer: { label: 'Isian Singkat', short: 'Isian Singkat', hint: 'Ketik jawaban singkat Anda pada kolom di bawah:' }
  };

  const DEFAULT_SETTINGS = {
    theme: 'light',
    studentName: 'Wafi',
    studentClass: 'XI-2',
    studentNumber: '',
    shuffleQuestions: true,
    shuffleOptions: true,
    weightMode: 'json',
    customWeights: {
      single_choice: 1,
      multiple_choice: 2,
      true_false: 1,
      short_answer: 2
    },
    mcPartialCredit: false
  };

  const FALLBACK_SAMPLE_BANK = {"meta": {"id": "bahasa-indonesia", "subject": "Bahasa Indonesia", "examTitle": "Simulasi ASAS Ganjil 2026/2027", "grade": "XI-2", "defaultSession": 1, "defaultDurationMinutes": 120}, "questions": [{"id": "bind-01", "type": "single_choice", "materi": "Teks Argumentasi", "indikator": "Mengidentifikasi kalimat fakta sebagai penguat argumen dalam paragraf", "stimulus": "(1) Diversifikasi pangan lokal menjadi langkah strategis untuk mengurangi ketergantungan Indonesia terhadap impor gandum. (2) Berdasarkan data Badan Pusat Statistik (BPS), volume impor gandum Indonesia mencapai lebih dari 10 juta ton per tahun. (3) Masyarakat seharusnya mulai membiasakan mengonsumsi sorgum, singkong, dan sagu sebagai sumber karbohidrat utama. (4) Ketahanan pangan keluarga akan jauh lebih kokoh apabila bahan pangan mudah ditanam di pekarangan sendiri. (5) Pemerintah daerah pun perlu lebih gencar mengampanyekan gerakan pangan beragam.", "image": null, "question": "Kalimat yang berisi fakta untuk mendukung argumen penulis pada paragraf tersebut ditunjukkan oleh nomor ....", "options": [{"id": "a", "text": "(1)"}, {"id": "b", "text": "(2)"}, {"id": "c", "text": "(3)"}, {"id": "d", "text": "(4)"}, {"id": "e", "text": "(5)"}], "answer": "b", "weight": 1, "explanation": "Kalimat (2) memuat data kuantitatif yang dapat diverifikasi kebenarannya dari sumber resmi BPS (volume impor gandum lebih dari 10 juta ton per tahun). Sementara kalimat (1), (3), (4), dan (5) merupakan opini atau saran penulis."}, {"id": "bind-02", "type": "single_choice", "materi": "Teks Argumentasi", "indikator": "Menentukan pola pengembangan paragraf argumentasi (sebab-akibat / deduktif)", "stimulus": "Curah hujan ekstrem yang mengguyur wilayah hulu sungai selama tiga hari berturut-turut menyebabkan debit air meningkat drastis. Kondisi tersebut diperparah oleh berkurangnya daerah resapan air akibat alih fungsi lahan menjadi permukiman padat. Akibatnya, tanggul sungai tidak mampu menampung volume air sehingga banjir merendam ratusan rumah warga di wilayah hilir.", "image": null, "question": "Pola pengembangan penalaran yang digunakan dalam kutipan teks argumentasi tersebut adalah ....", "options": [{"id": "a", "text": "Generalisasi"}, {"id": "b", "text": "Analogi"}, {"id": "c", "text": "Sebab-akibat (kausalitas)"}, {"id": "d", "text": "Akibat-sebab"}, {"id": "e", "text": "Definisi luas"}], "answer": "c", "weight": 1, "explanation": "Paragraf diawali dengan pemaparan faktor penyebab (curah hujan ekstrem dan berkurangnya daerah resapan air), lalu ditutup dengan pernyataan akibat yang ditandai konjungsi 'Akibatnya' (banjir merendam ratusan rumah)."}, {"id": "bind-03", "type": "multiple_choice", "materi": "Teks Berita", "indikator": "Menentukan kaidah kebahasaan yang dominan dalam teks berita", "stimulus": "Kepala Dinas Lingkungan Hidup menyampaikan bahwa program bank sampah sekolah di Kota Blitar berhasil mengurangi timbulan sampah plastik sebesar 28 persen selama semester ini. Kegiatan tersebut melibatkan puluhan kader lingkungan siswa sejak awal tahun ajaran.", "image": null, "question": "Pilihlah dua kaidah kebahasaan teks berita yang tampak pada kutipan tersebut!", "options": [{"id": "a", "text": "Penggunaan verba pewarta (seperti 'menyampaikan')"}, {"id": "b", "text": "Penggunaan kalimat tidak langsung untuk melaporkan pernyataan narasumber"}, {"id": "c", "text": "Penggunaan kalimat imperatif (perintah) kepada pembaca"}, {"id": "d", "text": "Penggunaan majas personifikasi secara dominan"}], "answer": ["a", "b"], "weight": 2, "explanation": "Kutipan berita menggunakan verba pewarta 'menyampaikan' yang diikuti konjungsi 'bahwa' sebagai bentuk kalimat tidak langsung dari pernyataan Kepala Dinas Lingkungan Hidup."}, {"id": "bind-04", "type": "single_choice", "materi": "Teks Berita", "indikator": "Menganalisis struktur piramida terbalik pada bagian teras berita (lead)", "stimulus": "BLITAR — Sebanyak 120 pelajar tingkat SMA mengikuti pelatihan jurnalistik dan literasi digital yang diselenggarakan di Aula Dinas Pendidikan Kota Blitar, Sabtu (14/11/2026), guna meningkatkan kemampuan verifikasi informasi di media sosial.", "image": null, "question": "Unsur adiksimba (5W+1H) yang TIDAK terdapat dalam teras berita tersebut adalah ....", "options": [{"id": "a", "text": "Apa (peristiwa yang terjadi)"}, {"id": "b", "text": "Siapa (peserta kegiatan)"}, {"id": "c", "text": "Di mana dan kapan peristiwa berlangsung"}, {"id": "d", "text": "Mengapa kegiatan diselenggarakan"}, {"id": "e", "text": "Bagaimana teknis pelaksanaan lomba di akhir acara"}], "answer": "e", "weight": 1, "explanation": "Teras berita sudah memuat Siapa (120 pelajar SMA), Apa (pelatihan jurnalistik dan literasi digital), Di mana (Aula Dinas Pendidikan Kota Blitar), Kapan (Sabtu, 14/11/2026), dan Mengapa (guna meningkatkan kemampuan verifikasi informasi). Unsur Bagaimana teknis pelaksanaan tidak ada."}, {"id": "bind-05", "type": "true_false", "materi": "Teks Persuasi", "indikator": "Mengevaluasi fungsi bagian rangkaian argumen dalam teks persuasi", "stimulus": null, "image": null, "question": "Dalam struktur teks persuasi, bagian 'rangkaian argumen' berfungsi menyajikan sejumlah pendapat dan fakta pendukung sebelum penulis menyampaikan ajakan utama kepada pembaca.", "answer": true, "weight": 1, "explanation": "Pernyataan tersebut BENAR. Struktur teks persuasi terdiri atas pengenalan isu, rangkaian argumen (berisi pendapat dan fakta penguat), pernyataan ajakan, serta penegasan kembali."}, {"id": "bind-06", "type": "true_false", "materi": "Kaidah Kebahasaan", "indikator": "Membedakan penggunaan konjungsi kausalitas dan konjungsi temporal", "stimulus": "Kalimat: 'Setelah seluruh peserta memasuki ruang ujian, pengawas membacakan tata tertib pelaksanaan asesmen.'", "image": null, "question": "Kata 'Setelah' pada kalimat tersebut termasuk konjungsi kausalitas karena menjelaskan alasan pengawas membacakan tata tertib.", "answer": false, "weight": 1, "explanation": "Pernyataan tersebut SALAH. Kata 'Setelah' merupakan konjungsi temporal (penanda urutan waktu), bukan konjungsi kausalitas (sebab-akibat seperti 'karena', 'sebab', atau 'oleh karena itu')."}, {"id": "bind-07", "type": "single_choice", "materi": "Cerita Pendek (Cerpen)", "indikator": "Menentukan nilai moral/sosial yang terkandung dalam kutipan cerpen", "stimulus": "Meski hasil panen cabai tahun ini merosot akibat serangan hama, Pak Harjo tetap menyisihkan dua keranjang terbaiknya untuk dibagikan kepada tetangga sekitar yang sedang kesulitan. 'Rezeki tidak pernah berkurang hanya karena dibagi, Nak,' ujarnya pelan sambil tersenyum kepada Raka.", "image": null, "question": "Nilai kehidupan yang paling menonjol dalam kutipan cerpen tersebut adalah ....", "options": [{"id": "a", "text": "Nilai budaya tentang tata cara panen tradisional"}, {"id": "b", "text": "Nilai sosial berupa kepedulian dan semangat berbagi dalam keterbatasan"}, {"id": "c", "text": "Nilai estetika dalam menggambarkan suasana pedesaan"}, {"id": "d", "text": "Nilai politik dalam pengelolaan distribusi hasil pertanian"}, {"id": "e", "text": "Nilai historis perjuangan petani lokal"}], "answer": "b", "weight": 1, "explanation": "Sikap Pak Harjo yang tetap berbagi hasil panen kepada tetangga yang membutuhkan meskipun dirinya sendiri mengalami penurunan panen mencerminkan nilai sosial dan kepedulian antarsesama."}, {"id": "bind-08", "type": "multiple_choice", "materi": "Cerita Pendek (Cerpen)", "indikator": "Mengidentifikasi teknik penggambaran watak tokoh secara tidak langsung (dramatik)", "stimulus": "Begitu bel istirahat berbunyi, Dania langsung merapikan buku-buku di meja guru yang berantakan tanpa diminta siapa pun. Ia juga memungut bungkus plastik di dekat pintu kelas lalu membuangnya ke tempat sampah terpilah.", "image": null, "question": "Pilihlah dua pernyataan yang tepat mengenai analisis unsur intrinsik kutipan cerpen tersebut!", "options": [{"id": "a", "text": "Watak tokoh Dania digambarkan secara dramatik melalui tindakan/perilakunya"}, {"id": "b", "text": "Tokoh Dania memiliki karakter peduli kebersihan dan berinisiatif tinggi"}, {"id": "c", "text": "Sudut pandang yang digunakan adalah orang pertama pelaku utama"}, {"id": "d", "text": "Watak tokoh dijelaskan secara analitik langsung oleh pengarang"}], "answer": ["a", "b"], "weight": 2, "explanation": "Pengarang menampilkan perilaku nyata tokoh Dania (merapikan buku dan membuang sampah) tanpa menyebut langsung 'Dania anak yang rajin', sehingga tekniknya adalah dramatik dan menunjukkan karakter peduli serta berinisiatif."}, {"id": "bind-09", "type": "short_answer", "materi": "Teks Persuasi", "indikator": "Menyebutkan bagian struktur penutup dalam teks persuasi", "stimulus": null, "image": null, "question": "Bagian akhir struktur teks persuasi yang berisi pengulangan ajakan atau rangkuman untuk meyakinkan kembali pembaca disebut ....", "acceptedAnswers": ["penegasan kembali", "penegasan ulang"], "weight": 2, "explanation": "Struktur keempat (penutup) pada teks persuasi adalah 'penegasan kembali' (sering juga disebut penegasan ulang) yang berfungsi menguatkan ajakan yang telah disampaikan sebelumnya."}, {"id": "bind-10", "type": "short_answer", "materi": "Kaidah Kebahasaan", "indikator": "Mengidentifikasi jenis kata kerja yang menyatakan proses berpikir atau merasakan", "stimulus": "Contoh kata kerja: memikirkan, menyimpulkan, meyakini, dan merasakan.", "image": null, "question": "Jenis verba yang menggambarkan persepsi, proses berpikir, atau perasaan tokoh dalam teks argumentasi maupun cerpen disebut verba ....", "acceptedAnswers": ["mental", "verba mental"], "weight": 2, "explanation": "Verba mental (kata kerja tingkah laku batin) adalah kata kerja yang mengekspresikan respons, pikiran, atau perasaan seseorang terhadap suatu tindakan atau peristiwa."}]};

  /* -------------------- STATE -------------------- */
  const state = {
    settings: { ...DEFAULT_SETTINGS },
    banks: {},       // { [id]: bankObj }
    bankSources: {}, // { [id]: 'local' | 'remote' | 'fallback' }
    customExams: [],
    history: [],
    activeSession: null,
    timerId: null,
    filter: 'all',
    search: '',
    reviewFilter: 'all',
    historySubjectFilter: 'all',
    charts: []
  };

  /* -------------------- HELPERS -------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatIndoDate(isoDate) {
    if (!isoDate) return 'Jadwal Mandiri';
    const d = new Date(isoDate + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return isoDate;
    return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }

  function formatDurationSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return [h, m, r].map(v => String(v).padStart(2, '0')).join(':');
  }

  function formatHumanDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    if (m === 0) return `${s} detik`;
    return `${m} menit ${s} detik`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function slugify(str) {
    return String(str || 'ujian')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'ujian-' + Date.now();
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function destroyCharts() {
    state.charts.forEach(c => { try { c.destroy(); } catch (_) {} });
    state.charts = [];
  }

  function toast(msg, type = 'info') {
    const root = $('#toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(() => { el.remove(); }, 3400);
  }

  function openModal(html) {
    const root = $('#modal-root');
    root.innerHTML = `<div class="modal-backdrop" data-action="close-modal-bg"><div class="modal-box" role="dialog" aria-modal="true">${html}</div></div>`;
    refreshIcons();
  }

  function closeModal() {
    const root = $('#modal-root');
    if (root) root.innerHTML = '';
  }

  /* -------------------- STORAGE -------------------- */
  function readLS(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeLS(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      toast('Penyimpanan lokal penuh!', 'error');
    }
  }

  function saveSettings() {
    writeLS(LS_KEYS.settings, state.settings);
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.settings.theme === 'dark' ? 'dark' : 'light');
    const btn = $('#theme-btn');
    if (btn) {
      btn.innerHTML = state.settings.theme === 'dark'
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';
      refreshIcons();
    }
  }

  /* -------------------- BANK VALIDATION & LOADING -------------------- */
  function validateAndNormalizeBank(raw, fallbackId = null) {
    if (!raw || typeof raw !== 'object') throw new Error('Format JSON harus berupa objek.');
    if (!Array.isArray(raw.questions) || raw.questions.length === 0) {
      throw new Error('Properti "questions" wajib berupa array dan minimal berisi 1 soal.');
    }

    const meta = raw.meta && typeof raw.meta === 'object' ? raw.meta : {};
    const id = slugify(meta.id || fallbackId || meta.subject || 'bank-' + Date.now());
    const subject = String(meta.subject || id).trim();

    const questions = raw.questions.map((q, idx) => {
      const num = idx + 1;
      if (!q || typeof q !== 'object') throw new Error(`Soal ke-${num} tidak valid.`);
      const type = q.type;
      if (!TYPES[type]) throw new Error(`Tipe soal "${type}" pada soal ke-${num} tidak dikenali.`);
      if (!q.question || !String(q.question).trim()) throw new Error(`Teks pertanyaan soal ke-${num} kosong.`);

      const normalized = {
        id: String(q.id || `q${num}`),
        type,
        materi: String(q.materi || 'Materi Umum').trim(),
        indikator: String(q.indikator || 'Indikator Umum').trim(),
        stimulus: q.stimulus ? String(q.stimulus) : null,
        image: q.image ? String(q.image) : null,
        question: String(q.question).trim(),
        weight: Number(q.weight) > 0 ? Number(q.weight) : 1,
        explanation: String(q.explanation || 'Tidak ada pembahasan tambahan.').trim()
      };

      if (type === 'single_choice' || type === 'multiple_choice') {
        if (!Array.isArray(q.options) || q.options.length < 2) {
          throw new Error(`Soal ke-${num} wajib memiliki minimal 2 pilihan jawaban.`);
        }
        normalized.options = q.options.map((opt, oi) => ({
          id: String(opt.id || LETTERS[oi].toLowerCase()),
          text: String(opt.text ?? opt)
        }));
        if (type === 'single_choice') {
          normalized.answer = String(q.answer);
        } else {
          if (!Array.isArray(q.answer) || q.answer.length === 0) {
            throw new Error(`Kunci jawaban PG Kompleks soal ke-${num} harus berupa array.`);
          }
          normalized.answer = q.answer.map(String);
        }
      } else if (type === 'true_false') {
        if (typeof q.answer !== 'boolean') {
          throw new Error(`Kunci jawaban Benar/Salah soal ke-${num} harus boolean (true/false).`);
        }
        normalized.answer = q.answer;
      } else if (type === 'short_answer') {
        const acc = Array.isArray(q.acceptedAnswers)
          ? q.acceptedAnswers
          : (q.answer !== undefined ? [q.answer] : []);
        if (acc.length === 0) throw new Error(`Soal isian singkat ke-${num} wajib memiliki "acceptedAnswers".`);
        normalized.acceptedAnswers = acc.map(v => String(v).trim()).filter(Boolean);
      }

      return normalized;
    });

    return {
      meta: {
        id,
        subject,
        examTitle: String(meta.examTitle || 'Simulasi ASAS Ganjil 2026/2027'),
        grade: String(meta.grade || 'XI-2'),
        defaultSession: Number(meta.defaultSession) || 1,
        defaultDurationMinutes: Number(meta.defaultDurationMinutes) || 120
      },
      questions
    };
  }

  function getAllExams() {
    const map = new Map();
    SCHEDULE.forEach(item => map.set(item.id, { ...item }));
    state.customExams.forEach(item => {
      if (!map.has(item.id)) {
        map.set(item.id, { ...item, builtin: false });
      }
    });
    // Any locally imported bank that isn't in schedule/custom yet
    Object.values(state.banks).forEach(bank => {
      const id = bank.meta.id;
      if (!map.has(id)) {
        map.set(id, {
          id,
          subject: bank.meta.subject,
          date: '',
          jam: bank.meta.defaultSession || 1,
          timeRange: 'Mandiri',
          session: bank.meta.defaultSession || 1,
          duration: bank.meta.defaultDurationMinutes || 120,
          durationOptions: [120, 90, 60],
          builtin: false,
          examTitle: bank.meta.examTitle
        });
      }
    });
    return Array.from(map.values());
  }

  async function loadInitialBanks() {
    // 1. Load locally saved banks first
    const localBanks = readLS(LS_KEYS.banks, {});
    Object.entries(localBanks).forEach(([id, bank]) => {
      try {
        const valid = validateAndNormalizeBank(bank, id);
        state.banks[valid.meta.id] = valid;
        state.bankSources[valid.meta.id] = 'local';
      } catch (_) {}
    });

    // 2. Try fetching JSON files from data/ for schedule items not yet overridden locally
    const allIds = getAllExams().map(e => e.id);
    await Promise.all(allIds.map(async (id) => {
      if (state.banks[id]) return;
      try {
        const res = await fetch(`${DATA_DIR}${id}.json`, { cache: 'no-store' });
        if (!res.ok) return;
        const json = await res.json();
        const valid = validateAndNormalizeBank(json, id);
        state.banks[id] = valid;
        state.bankSources[id] = 'remote';
      } catch (_) {
        // Fallback for Bahasa Indonesia if opened via file:// or missing fetch
        if (id === 'bahasa-indonesia' && !state.banks[id]) {
          state.banks[id] = validateAndNormalizeBank(FALLBACK_SAMPLE_BANK, id);
          state.bankSources[id] = 'fallback';
        }
      }
    }));
  }

  /* -------------------- SCORING & ANALYTICS -------------------- */
  function getQuestionWeight(q) {
    if (state.settings.weightMode === 'custom') {
      return Number(state.settings.customWeights[q.type]) || 1;
    }
    return Number(q.weight) || 1;
  }

  function gradeQuestion(q, userAns) {
    const maxWeight = getQuestionWeight(q);
    const isEmpty = userAns === undefined || userAns === null ||
      (Array.isArray(userAns) && userAns.length === 0) ||
      (typeof userAns === 'string' && userAns.trim() === '');

    if (isEmpty) {
      return { status: 'blank', earned: 0, max: maxWeight };
    }

    if (q.type === 'single_choice') {
      const ok = String(userAns) === String(q.answer);
      return { status: ok ? 'correct' : 'wrong', earned: ok ? maxWeight : 0, max: maxWeight };
    }

    if (q.type === 'true_false') {
      const ok = Boolean(userAns) === Boolean(q.answer);
      return { status: ok ? 'correct' : 'wrong', earned: ok ? maxWeight : 0, max: maxWeight };
    }

    if (q.type === 'short_answer') {
      const normUser = String(userAns).trim().toLowerCase().replace(/\s+/g, ' ');
      const ok = q.acceptedAnswers.some(a => a.trim().toLowerCase().replace(/\s+/g, ' ') === normUser);
      return { status: ok ? 'correct' : 'wrong', earned: ok ? maxWeight : 0, max: maxWeight };
    }

    if (q.type === 'multiple_choice') {
      const chosen = Array.from(new Set(userAns.map(String))).sort();
      const target = Array.from(new Set(q.answer.map(String))).sort();
      const exact = chosen.length === target.length && chosen.every((v, i) => v === target[i]);
      if (exact) return { status: 'correct', earned: maxWeight, max: maxWeight };

      if (state.settings.mcPartialCredit) {
        const rightPicked = chosen.filter(c => target.includes(c)).length;
        const wrongPicked = chosen.filter(c => !target.includes(c)).length;
        const ratio = Math.max(0, (rightPicked - wrongPicked) / target.length);
        if (ratio > 0) {
          return { status: 'partial', earned: Number((maxWeight * ratio).toFixed(2)), max: maxWeight };
        }
      }
      return { status: 'wrong', earned: 0, max: maxWeight };
    }

    return { status: 'wrong', earned: 0, max: maxWeight };
  }

  function evaluateAttempt(session) {
    const bank = state.banks[session.examId];
    const items = session.questionOrder.map((qId, index) => {
      const q = bank.questions.find(item => item.id === qId);
      const userAns = session.answers[qId];
      const res = gradeQuestion(q, userAns);
      return {
        num: index + 1,
        question: q,
        optionOrder: session.optionOrders[qId] || null,
        userAnswer: userAns,
        flagged: Boolean(session.flagged[qId]),
        ...res
      };
    });

    let totalEarned = 0;
    let totalMax = 0;
    let correctCount = 0;
    let partialCount = 0;
    let wrongCount = 0;
    let blankCount = 0;

    const byType = {};
    const byMateri = {};
    const byIndikator = {};

    items.forEach(it => {
      totalEarned += it.earned;
      totalMax += it.max;
      if (it.status === 'correct') correctCount++;
      else if (it.status === 'partial') partialCount++;
      else if (it.status === 'wrong') wrongCount++;
      else blankCount++;

      // By Type
      const t = it.question.type;
      if (!byType[t]) byType[t] = { type: t, label: TYPES[t].label, total: 0, correct: 0, earned: 0, max: 0 };
      byType[t].total++;
      if (it.status === 'correct') byType[t].correct++;
      byType[t].earned += it.earned;
      byType[t].max += it.max;

      // By Materi
      const m = it.question.materi;
      if (!byMateri[m]) byMateri[m] = { materi: m, total: 0, correct: 0, earned: 0, max: 0, weakNums: [] };
      byMateri[m].total++;
      if (it.status === 'correct') byMateri[m].correct++;
      else byMateri[m].weakNums.push(it.num);
      byMateri[m].earned += it.earned;
      byMateri[m].max += it.max;

      // By Indikator
      const indKey = `${m}|||${it.question.indikator}`;
      if (!byIndikator[indKey]) {
        byIndikator[indKey] = {
          materi: m,
          indikator: it.question.indikator,
          total: 0,
          correct: 0,
          earned: 0,
          max: 0,
          weakNums: []
        };
      }
      byIndikator[indKey].total++;
      if (it.status === 'correct') byIndikator[indKey].correct++;
      else byIndikator[indKey].weakNums.push(it.num);
      byIndikator[indKey].earned += it.earned;
      byIndikator[indKey].max += it.max;
    });

    const score = totalMax > 0 ? Number(((totalEarned / totalMax) * 100).toFixed(1)) : 0;
    const accuracy = items.length > 0 ? Number(((correctCount / items.length) * 100).toFixed(1)) : 0;
    const timeSpentSec = Math.max(1, session.totalDurationSec - session.remainingSec);

    return {
      attemptId: 'att-' + Date.now(),
      finishedAt: new Date().toISOString(),
      examId: session.examId,
      subject: session.subject,
      examTitle: session.examTitle,
      studentName: session.studentName,
      studentClass: session.studentClass,
      studentNumber: session.studentNumber,
      sessionNumber: session.sessionNumber,
      durationMinutes: Math.round(session.totalDurationSec / 60),
      timeSpentSec,
      score,
      accuracy,
      totalQuestions: items.length,
      correctCount,
      partialCount,
      wrongCount,
      blankCount,
      byType: Object.values(byType),
      byMateri: Object.values(byMateri).map(x => ({
        ...x,
        pct: x.max > 0 ? Math.round((x.earned / x.max) * 100) : 0
      })),
      byIndikator: Object.values(byIndikator).map(x => ({
        ...x,
        pct: x.max > 0 ? Math.round((x.earned / x.max) * 100) : 0
      })),
      items
    };
  }

  /* -------------------- EXAM SESSION ENGINE -------------------- */
  function startExamSession(examId, config) {
    const bank = state.banks[examId];
    if (!bank) {
      toast('Bank soal untuk mata pelajaran ini belum tersedia.', 'error');
      return;
    }

    const qIds = bank.questions.map(q => q.id);
    const questionOrder = config.shuffleQuestions ? shuffleArray(qIds) : qIds;
    const optionOrders = {};

    bank.questions.forEach(q => {
      if (q.type === 'single_choice' || q.type === 'multiple_choice') {
        const optIds = q.options.map(o => o.id);
        optionOrders[q.id] = config.shuffleOptions ? shuffleArray(optIds) : optIds;
      }
    });

    const totalDurationSec = Number(config.durationMinutes) * 60;
    state.activeSession = {
      examId,
      subject: bank.meta.subject,
      examTitle: bank.meta.examTitle,
      studentName: config.studentName,
      studentClass: config.studentClass,
      studentNumber: config.studentNumber,
      sessionNumber: Number(config.sessionNumber),
      totalDurationSec,
      remainingSec: totalDurationSec,
      startedAt: new Date().toISOString(),
      currentIndex: 0,
      questionOrder,
      optionOrders,
      answers: {},
      flagged: {},
      warned15: false,
      warned5: false
    };

    saveActiveSession();
    location.hash = '#/exam';
  }

  function saveActiveSession() {
    if (state.activeSession) {
      writeLS(LS_KEYS.activeSession, state.activeSession);
    } else {
      localStorage.removeItem(LS_KEYS.activeSession);
    }
    updateResumeBanner();
  }

  function startTimer() {
    stopTimer();
    state.timerId = setInterval(() => {
      if (!state.activeSession || location.hash !== '#/exam') {
        stopTimer();
        return;
      }
      state.activeSession.remainingSec -= 1;
      const rem = state.activeSession.remainingSec;

      const timerEl = $('#exam-timer-val');
      const boxEl = $('#exam-timer-box');
      if (timerEl) timerEl.textContent = formatDurationSec(rem);
      if (boxEl) {
        boxEl.classList.toggle('warn-15', rem <= 900 && rem > 300);
        boxEl.classList.toggle('warn-5', rem <= 300);
      }

      if (rem === 900 && !state.activeSession.warned15) {
        state.activeSession.warned15 = true;
        toast('Peringatan: Sisa waktu ujian tinggal 15 menit!', 'error');
      }
      if (rem === 300 && !state.activeSession.warned5) {
        state.activeSession.warned5 = true;
        toast('Peringatan Kritis: Sisa waktu tinggal 5 menit!', 'error');
      }

      if (rem % 5 === 0) saveActiveSession();

      if (rem <= 0) {
        stopTimer();
        toast('Waktu habis! Jawaban Anda dikumpulkan otomatis.', 'error');
        submitActiveExam();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function submitActiveExam() {
    if (!state.activeSession) return;
    stopTimer();
    const attempt = evaluateAttempt(state.activeSession);
    state.history.unshift(attempt);
    writeLS(LS_KEYS.history, state.history);
    state.activeSession = null;
    saveActiveSession();
    closeModal();
    state.reviewFilter = 'all';
    location.hash = `#/result/${attempt.attemptId}`;
  }

  function updateResumeBanner() {
    const banner = $('#resume-banner');
    if (!banner) return;
    if (state.activeSession && location.hash !== '#/exam') {
      const s = state.activeSession;
      banner.hidden = false;
      banner.innerHTML = `
        <div class="resume-banner-inner">
          <div>
            <strong>Sesi Ujian Tertunda:</strong> ${esc(s.subject)} (Sesi ${s.sessionNumber}) · Sisa waktu <strong>${formatDurationSec(s.remainingSec)}</strong>
          </div>
          <div style="display:flex;gap:8px;">
            <a href="#/exam" class="btn btn-primary btn-sm">Lanjutkan Ujian</a>
            <button class="btn btn-outline btn-sm" data-action="discard-session">Batalkan Sesi</button>
          </div>
        </div>
      `;
    } else {
      banner.hidden = true;
      banner.innerHTML = '';
    }
  }

  /* -------------------- ROUTER & VIEWS -------------------- */
  function setActiveNav(routeKey) {
    $$('.main-nav a').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === routeKey);
    });
    const nav = $('#main-nav');
    if (nav) nav.classList.remove('open');
  }

  function render() {
    destroyCharts();
    const hash = location.hash || '#/';
    const isExam = hash === '#/exam';
    document.body.classList.toggle('exam-mode', isExam);
    if (!isExam) stopTimer();
    updateResumeBanner();

    const view = $('#view');
    if (hash === '#/' || hash === '') {
      setActiveNav('dashboard');
      view.innerHTML = renderDashboard();
    } else if (hash.startsWith('#/prepare/')) {
      setActiveNav('dashboard');
      const id = decodeURIComponent(hash.slice('#/prepare/'.length));
      view.innerHTML = renderPrepare(id);
    } else if (hash === '#/exam') {
      if (!state.activeSession) {
        location.hash = '#/';
        return;
      }
      view.innerHTML = renderExam();
      startTimer();
    } else if (hash.startsWith('#/result/')) {
      setActiveNav('history');
      const attId = decodeURIComponent(hash.slice('#/result/'.length));
      view.innerHTML = renderResult(attId);
      initResultCharts(attId);
    } else if (hash === '#/bank') {
      setActiveNav('bank');
      view.innerHTML = renderBankManager();
    } else if (hash === '#/history') {
      setActiveNav('history');
      view.innerHTML = renderHistory();
      initHistoryChart();
    } else if (hash === '#/settings') {
      setActiveNav('settings');
      view.innerHTML = renderSettings();
    } else {
      location.hash = '#/';
      return;
    }

    refreshIcons();
  }

  /* ---- VIEW 1: DASHBOARD ---- */
  function renderDashboard() {
    const exams = getAllExams();
    const readyCount = exams.filter(e => Boolean(state.banks[e.id])).length;
    const finishedCount = state.history.length;
    const avgScore = finishedCount > 0
      ? (state.history.reduce((s, h) => s + h.score, 0) / finishedCount).toFixed(1)
      : '—';

    const filtered = exams.filter(e => {
      const hasBank = Boolean(state.banks[e.id]);
      const done = state.history.some(h => h.examId === e.id);
      if (state.filter === 'sesi1' && e.session !== 1) return false;
      if (state.filter === 'sesi2' && e.session !== 2) return false;
      if (state.filter === 'ready' && !hasBank) return false;
      if (state.filter === 'done' && !done) return false;
      if (state.search && !e.subject.toLowerCase().includes(state.search.toLowerCase())) return false;
      return true;
    });

    const cardsHtml = filtered.map(e => {
      const bank = state.banks[e.id];
      const hasBank = Boolean(bank);
      const lastAttempt = state.history.find(h => h.examId === e.id);
      const isOngoing = state.activeSession && state.activeSession.examId === e.id;

      let statusBadge = `<span class="badge badge-muted">Bank Soal Belum Tersedia</span>`;
      if (isOngoing) statusBadge = `<span class="badge badge-warning">Sedang Berlangsung</span>`;
      else if (lastAttempt) statusBadge = `<span class="badge badge-success">Nilai Terakhir: ${lastAttempt.score}</span>`;
      else if (hasBank) statusBadge = `<span class="badge badge-primary">Siap Dikerjakan</span>`;

      const qCountText = hasBank ? `${bank.questions.length} Soal` : '0 Soal';

      return `
        <article class="exam-card ${e.session === 2 ? 'session-2' : ''} ${!hasBank ? 'no-bank' : ''}">
          <div class="exam-card-top">
            <div>
              <h3 class="exam-subject">${esc(e.subject)}</h3>
              <div class="exam-date"><i data-lucide="calendar"></i> ${esc(formatIndoDate(e.date))}</div>
            </div>
            ${statusBadge}
          </div>
          <div class="exam-meta-list">
            <span><i data-lucide="layers"></i> Sesi ${e.session}</span>
            <span><i data-lucide="clock"></i> ${e.duration} menit (${esc(e.timeRange)})</span>
            <span><i data-lucide="file-question"></i> ${qCountText}</span>
          </div>
          <div class="exam-card-actions">
            ${isOngoing
              ? `<a href="#/exam" class="btn btn-warning btn-sm"><i data-lucide="play"></i> Lanjutkan Sesi</a>`
              : hasBank
                ? `<a href="#/prepare/${encodeURIComponent(e.id)}" class="btn btn-primary btn-sm"><i data-lucide="play-circle"></i> Mulai Simulasi</a>`
                : `<button class="btn btn-outline btn-sm" data-action="quick-import" data-id="${esc(e.id)}"><i data-lucide="upload"></i> Impor JSON</button>`
            }
            ${lastAttempt
              ? `<a href="#/result/${encodeURIComponent(lastAttempt.attemptId)}" class="btn btn-outline btn-sm"><i data-lucide="bar-chart-2"></i> Hasil</a>`
              : ''
            }
          </div>
        </article>
      `;
    }).join('');

    return `
      <div class="card" style="margin-bottom:20px;background:linear-gradient(135deg,var(--primary),var(--primary-dark));color:#fff;border:none;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.82rem;opacity:0.9;font-weight:600;">SMAN 3 KOTA BLITAR · KELAS ${esc(state.settings.studentClass)}</div>
            <h1 style="margin:4px 0 6px;font-size:1.5rem;">Selamat Belajar, ${esc(state.settings.studentName || 'Peserta')}!</h1>
            <p style="margin:0;opacity:0.92;font-size:0.92rem;">Simulasi ASAS Ganjil Tahun Pelajaran 2026/2027 · Pilih mata pelajaran di bawah untuk memulai ujian.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="#/bank" class="btn" style="background:#fff;color:var(--primary);"><i data-lucide="folder-plus"></i> Kelola Bank Soal</a>
            <button class="btn" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35);" data-action="new-custom-exam"><i data-lucide="plus"></i> Tambah Ujian</button>
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon"><i data-lucide="book-open"></i></div>
          <div><div class="stat-val">${exams.length}</div><div class="stat-lbl">Total Mata Pelajaran</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon"><i data-lucide="check-square"></i></div>
          <div><div class="stat-val">${readyCount}</div><div class="stat-lbl">Bank Soal Siap</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon"><i data-lucide="award"></i></div>
          <div><div class="stat-val">${finishedCount}</div><div class="stat-lbl">Simulasi Selesai</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon"><i data-lucide="trending-up"></i></div>
          <div><div class="stat-val">${avgScore}</div><div class="stat-lbl">Rata-rata Nilai</div></div>
        </div>
      </div>

      <div class="toolbar">
        <div class="filter-pills">
          <button class="pill ${state.filter === 'all' ? 'active' : ''}" data-action="set-filter" data-val="all">Semua (${exams.length})</button>
          <button class="pill ${state.filter === 'sesi1' ? 'active' : ''}" data-action="set-filter" data-val="sesi1">Sesi 1 (120m)</button>
          <button class="pill ${state.filter === 'sesi2' ? 'active' : ''}" data-action="set-filter" data-val="sesi2">Sesi 2 (90m/60m)</button>
          <button class="pill ${state.filter === 'ready' ? 'active' : ''}" data-action="set-filter" data-val="ready">Siap Dikerjakan</button>
          <button class="pill ${state.filter === 'done' ? 'active' : ''}" data-action="set-filter" data-val="done">Sudah Dikerjakan</button>
        </div>
        <input type="search" class="search-input" placeholder="Cari mata pelajaran…" value="${esc(state.search)}" data-action="search-exam">
      </div>

      ${filtered.length > 0
        ? `<div class="exam-grid">${cardsHtml}</div>`
        : `<div class="card" style="text-align:center;padding:40px;color:var(--text-muted);">Tidak ada mata pelajaran yang sesuai filter pencarian.</div>`
      }
    `;
  }

  /* ---- VIEW 2: PREPARE / IDENTITAS PESERTA ---- */
  function renderPrepare(examId) {
    const exam = getAllExams().find(e => e.id === examId);
    const bank = state.banks[examId];
    if (!exam || !bank) {
      return `<div class="card"><p>Bank soal tidak ditemukan.</p><a href="#/" class="btn btn-primary">Kembali ke Dasbor</a></div>`;
    }

    const typeCounts = {};
    bank.questions.forEach(q => { typeCounts[q.type] = (typeCounts[q.type] || 0) + 1; });
    const breakdown = Object.entries(typeCounts)
      .map(([t, c]) => `${TYPES[t].label}: ${c}`)
      .join(' · ');

    const defaultDur = exam.session === 2 ? 90 : 120;

    return `
      <div style="max-width:740px;margin:0 auto;">
        <a href="#/" class="btn btn-outline btn-sm" style="margin-bottom:14px;"><i data-lucide="arrow-left"></i> Kembali ke Dasbor</a>
        <div class="card">
          <div class="card-header">
            <div>
              <span class="badge badge-primary">${esc(bank.meta.examTitle)}</span>
              <h1 style="margin:6px 0 2px;font-size:1.35rem;">${esc(bank.meta.subject)}</h1>
              <div style="font-size:0.85rem;color:var(--text-muted);">${esc(formatIndoDate(exam.date))} · ${bank.questions.length} Soal (${esc(breakdown)})</div>
            </div>
          </div>

          <form id="prepare-form" data-exam-id="${esc(examId)}">
            <div class="form-grid">
              <div class="form-group">
                <label for="inp-name">Nama Lengkap Peserta *</label>
                <input id="inp-name" name="studentName" class="form-control" required value="${esc(state.settings.studentName)}">
              </div>
              <div class="form-group">
                <label for="inp-class">Kelas *</label>
                <input id="inp-class" name="studentClass" class="form-control" required value="${esc(state.settings.studentClass)}">
              </div>
              <div class="form-group">
                <label for="inp-num">Nomor Peserta (Opsional)</label>
                <input id="inp-num" name="studentNumber" class="form-control" placeholder="Contoh: 11-02-034" value="${esc(state.settings.studentNumber)}">
              </div>
              <div class="form-group">
                <label for="inp-session">Sesi &amp; Durasi Ujian *</label>
                <select id="inp-session" name="sessionPreset" class="form-control">
                  <option value="1|120" ${defaultDur === 120 ? 'selected' : ''}>Sesi 1 — 120 Menit (Standar Jam ke-1)</option>
                  <option value="2|90" ${defaultDur === 90 ? 'selected' : ''}>Sesi 2 — 90 Menit (Spesifikasi CBT)</option>
                  <option value="2|60">Sesi 2 — 60 Menit (Jadwal Sekolah 10.00–11.00)</option>
                  <option value="1|45">Latihan Singkat — 45 Menit</option>
                  <option value="1|30">Kuis Cepat — 30 Menit</option>
                </select>
              </div>
              <div class="form-group full" style="background:var(--surface-alt);padding:12px;border-radius:8px;border:1px solid var(--border);gap:10px;">
                <label class="check-row">
                  <input type="checkbox" name="shuffleQuestions" ${state.settings.shuffleQuestions ? 'checked' : ''}>
                  <span>Acak urutan soal selama sesi ujian</span>
                </label>
                <label class="check-row">
                  <input type="checkbox" name="shuffleOptions" ${state.settings.shuffleOptions ? 'checked' : ''}>
                  <span>Acak urutan pilihan jawaban (PG &amp; PG Kompleks)</span>
                </label>
              </div>
            </div>

            <div style="margin-top:16px;padding:12px 14px;border-radius:8px;background:var(--primary-light);font-size:0.86rem;">
              <strong>Tata Tertib Simulasi:</strong> Selama ujian berlangsung, kunci jawaban, pembahasan, dan skor sementara disembunyikan. Jawaban tersimpan otomatis setiap perubahan dan ujian akan dikumpulkan otomatis saat waktu habis.
            </div>

            <div style="margin-top:18px;display:flex;justify-content:flex-end;gap:10px;">
              <a href="#/" class="btn btn-outline">Batal</a>
              <button type="submit" class="btn btn-primary"><i data-lucide="play"></i> Mulai Ujian Sekarang</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  /* ---- VIEW 3: ACTIVE EXAM ---- */
  function renderExam() {
    const s = state.activeSession;
    const bank = state.banks[s.examId];
    if (!bank) {
      state.activeSession = null;
      saveActiveSession();
      location.hash = '#/';
      return '';
    }

    const total = s.questionOrder.length;
    const idx = Math.min(Math.max(0, s.currentIndex), total - 1);
    s.currentIndex = idx;
    const qId = s.questionOrder[idx];
    const q = bank.questions.find(item => item.id === qId);
    const ans = s.answers[qId];
    const isFlagged = Boolean(s.flagged[qId]);

    let answerAreaHtml = '';
    if (q.type === 'single_choice') {
      const order = s.optionOrders[qId] || q.options.map(o => o.id);
      answerAreaHtml = `<div class="options-list">` + order.map((optId, i) => {
        const opt = q.options.find(o => o.id === optId);
        const selected = ans === optId;
        return `
          <div class="option-item ${selected ? 'selected' : ''}" data-action="pick-single" data-qid="${esc(qId)}" data-opt="${esc(optId)}" role="radio" aria-checked="${selected}" tabindex="0">
            <span class="option-key">${LETTERS[i]}</span>
            <div class="option-text">${esc(opt.text)}</div>
          </div>
        `;
      }).join('') + `</div>`;
    } else if (q.type === 'multiple_choice') {
      const order = s.optionOrders[qId] || q.options.map(o => o.id);
      const picked = Array.isArray(ans) ? ans : [];
      answerAreaHtml = `<div class="options-list">` + order.map((optId, i) => {
        const opt = q.options.find(o => o.id === optId);
        const selected = picked.includes(optId);
        return `
          <div class="option-item ${selected ? 'selected' : ''}" data-action="toggle-multi" data-qid="${esc(qId)}" data-opt="${esc(optId)}" role="checkbox" aria-checked="${selected}" tabindex="0">
            <span class="option-key">${selected ? '✓' : LETTERS[i]}</span>
            <div class="option-text">${esc(opt.text)}</div>
          </div>
        `;
      }).join('') + `</div>`;
    } else if (q.type === 'true_false') {
      answerAreaHtml = `
        <div class="tf-grid">
          <button type="button" class="tf-btn ${ans === true ? 'selected' : ''}" data-action="pick-tf" data-qid="${esc(qId)}" data-val="true">
            <i data-lucide="check-circle-2"></i> BENAR
          </button>
          <button type="button" class="tf-btn ${ans === false ? 'selected' : ''}" data-action="pick-tf" data-qid="${esc(qId)}" data-val="false">
            <i data-lucide="x-circle"></i> SALAH
          </button>
        </div>
      `;
    } else if (q.type === 'short_answer') {
      answerAreaHtml = `
        <input type="text" class="form-control" style="font-size:1.05rem;padding:13px 15px;"
          placeholder="Ketik jawaban singkat Anda di sini…"
          value="${esc(ans || '')}"
          data-action="input-short" data-qid="${esc(qId)}">
      `;
    }

    const navButtons = s.questionOrder.map((id, i) => {
      const a = s.answers[id];
      const hasAns = a !== undefined && a !== null && !(Array.isArray(a) && a.length === 0) && String(a).trim() !== '';
      const flg = Boolean(s.flagged[id]);
      const cls = ['nav-num'];
      if (hasAns) cls.push('answered');
      if (flg) cls.push('flagged');
      if (i === idx) cls.push('current');
      return `<button type="button" class="${cls.join(' ')}" data-action="jump-q" data-idx="${i}">${i + 1}</button>`;
    }).join('');

    return `
      <div class="exam-topbar" style="margin:-24px -20px 20px;">
        <div class="exam-topbar-inner">
          <div>
            <div class="exam-meta-title">${esc(s.subject)} · Sesi ${s.sessionNumber}</div>
            <div class="exam-meta-sub">${esc(s.studentName)} (${esc(s.studentClass)})${s.studentNumber ? ' · No. ' + esc(s.studentNumber) : ''}</div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <div id="exam-timer-box" class="timer-box ${s.remainingSec <= 300 ? 'warn-5' : (s.remainingSec <= 900 ? 'warn-15' : '')}">
              <i data-lucide="timer"></i>
              <span id="exam-timer-val">${formatDurationSec(s.remainingSec)}</span>
            </div>
            <button type="button" class="btn btn-warning btn-sm" data-action="confirm-submit"><i data-lucide="send"></i> Selesai Ujian</button>
          </div>
        </div>
      </div>

      <div class="exam-layout">
        <section class="question-card" aria-label="Area Soal">
          <div class="q-header">
            <span class="q-number">Soal Nomor ${idx + 1} dari ${total}</span>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="badge badge-primary">${TYPES[q.type].label}</span>
              <button type="button" class="btn btn-sm ${isFlagged ? 'btn-warning' : 'btn-outline'}" data-action="toggle-flag" data-qid="${esc(qId)}">
                <i data-lucide="flag"></i> ${isFlagged ? 'Ditandai' : 'Tandai Soal'}
              </button>
            </div>
          </div>

          ${q.stimulus ? `<div class="q-stimulus">${esc(q.stimulus)}</div>` : ''}
          ${q.image ? `<img src="${esc(q.image)}" alt="Ilustrasi soal" class="q-image">` : ''}

          <div class="q-text">${esc(q.question)}</div>
          <div class="q-instruction">${TYPES[q.type].hint}</div>

          ${answerAreaHtml}

          <div class="q-nav-footer">
            <button type="button" class="btn btn-outline" data-action="prev-q" ${idx === 0 ? 'disabled' : ''}>
              <i data-lucide="chevron-left"></i> Sebelumnya
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-action="clear-answer" data-qid="${esc(qId)}">
              <i data-lucide="eraser"></i> Hapus Jawaban
            </button>
            ${idx < total - 1
              ? `<button type="button" class="btn btn-primary" data-action="next-q">Selanjutnya <i data-lucide="chevron-right"></i></button>`
              : `<button type="button" class="btn btn-success" data-action="confirm-submit"><i data-lucide="check-circle"></i> Kumpulkan Ujian</button>`
            }
          </div>
        </section>

        <aside class="nav-panel" id="quiz-nav-panel" aria-label="Navigasi Nomor Soal">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:0.95rem;">Navigasi Soal</strong>
            <button type="button" class="icon-btn nav-toggle" data-action="toggle-quiz-drawer" aria-label="Tutup panel"><i data-lucide="x"></i></button>
          </div>
          <div class="nav-grid">${navButtons}</div>
          <div class="legend-list">
            <span class="legend-item"><span class="legend-dot" style="background:var(--primary);"></span> Dijawab</span>
            <span class="legend-item"><span class="legend-dot" style="background:var(--surface);"></span> Kosong</span>
            <span class="legend-item"><span class="legend-dot" style="background:var(--warning-bg);border-color:#f59e0b;"></span> Ditandai</span>
          </div>
          <button type="button" class="btn btn-primary btn-block" style="margin-top:14px;" data-action="confirm-submit">
            Selesaikan &amp; Kumpulkan
          </button>
        </aside>
      </div>

      <button type="button" class="btn btn-primary mobile-nav-fab" data-action="toggle-quiz-drawer">
        <i data-lucide="grid"></i> Nomor Soal (${idx + 1}/${total})
      </button>
    `;
  }

  /* ---- VIEW 4: RESULT & ANALYTICS ---- */
  function renderResult(attemptId) {
    const att = state.history.find(h => h.attemptId === attemptId);
    if (!att) {
      return `<div class="card"><p>Data hasil ujian tidak ditemukan.</p><a href="#/history" class="btn btn-primary">Lihat Riwayat</a></div>`;
    }

    const passed = att.score >= 75;
    const weakMateri = att.byMateri.filter(m => m.pct < 75);

    const typeRows = att.byType.map(t => {
      const pct = t.max > 0 ? Math.round((t.earned / t.max) * 100) : 0;
      return `<tr>
        <td><strong>${esc(t.label)}</strong></td>
        <td>${t.correct} / ${t.total}</td>
        <td>${t.earned} / ${t.max}</td>
        <td><span class="badge ${pct >= 75 ? 'badge-success' : 'badge-warning'}">${pct}%</span></td>
      </tr>`;
    }).join('');

    const indikatorRows = att.byIndikator.map(ind => {
      let badge = `<span class="badge badge-success">Dikuasai (${ind.pct}%)</span>`;
      if (ind.pct < 60) badge = `<span class="badge badge-danger">Perlu Dipelajari (${ind.pct}%)</span>`;
      else if (ind.pct < 80) badge = `<span class="badge badge-warning">Cukup (${ind.pct}%)</span>`;

      return `<tr>
        <td><strong>${esc(ind.materi)}</strong></td>
        <td>${esc(ind.indikator)}</td>
        <td>${ind.correct}/${ind.total}</td>
        <td>${badge}</td>
        <td>${ind.weakNums.length ? 'No. ' + ind.weakNums.join(', ') : '—'}</td>
      </tr>`;
    }).join('');

    const filteredItems = att.items.filter(it => {
      if (state.reviewFilter === 'wrong') return it.status === 'wrong' || it.status === 'partial';
      if (state.reviewFilter === 'correct') return it.status === 'correct';
      if (state.reviewFilter === 'blank') return it.status === 'blank';
      if (state.reviewFilter === 'flagged') return it.flagged;
      return true;
    });

    const reviewHtml = filteredItems.map(it => {
      const q = it.question;
      let userDisplay = '<em style="color:var(--text-muted);">Tidak dijawab</em>';
      let keyDisplay = '';

      if (q.type === 'single_choice') {
        const uOpt = q.options.find(o => o.id === it.userAnswer);
        const kOpt = q.options.find(o => o.id === q.answer);
        if (uOpt) userDisplay = esc(uOpt.text);
        keyDisplay = kOpt ? esc(kOpt.text) : esc(q.answer);
      } else if (q.type === 'multiple_choice') {
        if (Array.isArray(it.userAnswer) && it.userAnswer.length) {
          userDisplay = it.userAnswer.map(id => {
            const o = q.options.find(x => x.id === id);
            return o ? esc(o.text) : esc(id);
          }).join('; ');
        }
        keyDisplay = q.answer.map(id => {
          const o = q.options.find(x => x.id === id);
          return o ? esc(o.text) : esc(id);
        }).join('; ');
      } else if (q.type === 'true_false') {
        if (typeof it.userAnswer === 'boolean') userDisplay = it.userAnswer ? 'Benar' : 'Salah';
        keyDisplay = q.answer ? 'Benar' : 'Salah';
      } else if (q.type === 'short_answer') {
        if (it.userAnswer) userDisplay = esc(it.userAnswer);
        keyDisplay = esc(q.acceptedAnswers.join(' / '));
      }

      const statusMap = {
        correct: ['badge-success', 'Benar'],
        partial: ['badge-warning', 'Sebagian Benar'],
        wrong: ['badge-danger', 'Salah'],
        blank: ['badge-muted', 'Kosong']
      };
      const [bCls, bTxt] = statusMap[it.status];

      return `
        <div class="review-item status-${it.status}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <div>
              <strong>Soal #${it.num}</strong> · <span class="badge badge-primary">${TYPES[q.type].label}</span>
              <span class="badge badge-muted">${esc(q.materi)}</span>
              ${it.flagged ? '<span class="badge badge-warning">Ditandai</span>' : ''}
            </div>
            <span class="badge ${bCls}">${bTxt} (${it.earned}/${it.max} poin)</span>
          </div>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">Indikator: ${esc(q.indikator)}</div>
          ${q.stimulus ? `<div class="q-stimulus" style="font-size:0.88rem;padding:10px 12px;">${esc(q.stimulus)}</div>` : ''}
          <div style="font-weight:600;margin-bottom:10px;">${esc(q.question)}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:0.88rem;">
            <div style="padding:8px 10px;border-radius:6px;background:var(--surface-alt);border:1px solid var(--border);">
              <div style="font-size:0.75rem;color:var(--text-muted);font-weight:700;">JAWABAN ANDA</div>
              <div>${userDisplay}</div>
            </div>
            <div style="padding:8px 10px;border-radius:6px;background:var(--success-bg);border:1px solid #86efac;">
              <div style="font-size:0.75rem;color:var(--success);font-weight:700;">KUNCI JAWABAN</div>
              <div><strong>${keyDisplay}</strong></div>
            </div>
          </div>
          <div class="explanation-box">
            <strong>Pembahasan:</strong> ${esc(q.explanation)}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <span class="badge ${passed ? 'badge-success' : 'badge-warning'}">${passed ? 'TUNTAS (≥ 75)' : 'PERLU PENINGKATAN (< 75)'}</span>
            <h1 style="margin:6px 0 2px;font-size:1.4rem;">Hasil Simulasi: ${esc(att.subject)}</h1>
            <div style="font-size:0.86rem;color:var(--text-muted);">
              Peserta: <strong>${esc(att.studentName)}</strong> (${esc(att.studentClass)}) · Sesi ${att.sessionNumber} · Waktu Pengerjaan: <strong>${formatHumanDuration(att.timeSpentSec)}</strong>
            </div>
          </div>
          <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" data-action="print-result"><i data-lucide="printer"></i> Ekspor PDF / Cetak</button>
            <a href="#/prepare/${encodeURIComponent(att.examId)}" class="btn btn-primary btn-sm"><i data-lucide="rotate-ccw"></i> Ulangi Simulasi</a>
          </div>
        </div>

        <div class="stats-grid" style="margin-bottom:0;">
          <div class="stat-card">
            <div class="stat-icon"><i data-lucide="award"></i></div>
            <div><div class="stat-val" style="color:var(--primary);">${att.score}</div><div class="stat-lbl">Nilai Akhir (Skala 100)</div></div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="background:var(--success-bg);color:var(--success);"><i data-lucide="check-circle-2"></i></div>
            <div><div class="stat-val">${att.correctCount} / ${att.totalQuestions}</div><div class="stat-lbl">Benar (${att.accuracy}%)</div></div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="background:var(--danger-bg);color:var(--danger);"><i data-lucide="x-circle"></i></div>
            <div><div class="stat-val">${att.wrongCount}</div><div class="stat-lbl">Jawaban Salah</div></div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="background:var(--warning-bg);color:var(--warning);"><i data-lucide="minus-circle"></i></div>
            <div><div class="stat-val">${att.blankCount}</div><div class="stat-lbl">Tidak Dijawab</div></div>
          </div>
        </div>
      </div>

      <div class="charts-grid">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:10px;">Komposisi Jawaban</h2>
          <div class="chart-wrap"><canvas id="chart-composition"></canvas></div>
        </div>
        <div class="card">
          <h2 class="card-title" style="margin-bottom:10px;">Penguasaan per Materi (%)</h2>
          <div class="chart-wrap"><canvas id="chart-materi"></canvas></div>
        </div>
      </div>

      ${weakMateri.length > 0 ? `
        <div class="card" style="margin-bottom:18px;border-left:4px solid #d97706;background:var(--warning-bg);">
          <h2 class="card-title" style="color:var(--warning);margin-bottom:8px;">Rekomendasi Materi untuk Dipelajari Kembali</h2>
          <ul style="margin:0;padding-left:20px;">
            ${weakMateri.map(m => `<li><strong>${esc(m.materi)}</strong> (Penguasaan ${m.pct}%) — Tinjau kembali soal nomor ${m.weakNums.join(', ')}.</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <div class="card" style="margin-bottom:18px;">
        <h2 class="card-title" style="margin-bottom:12px;">Rincian Performa Berdasarkan Jenis Soal</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Jenis Soal</th><th>Jumlah Benar</th><th>Skor Poin</th><th>Ketepatan</th></tr></thead>
            <tbody>${typeRows}</tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <h2 class="card-title" style="margin-bottom:12px;">Analisis Materi &amp; Indikator Kisi-Kisi</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Materi</th><th>Indikator Kisi-Kisi</th><th>Benar</th><th>Status Penguasaan</th><th>Perlu Tinjau</th></tr></thead>
            <tbody>${indikatorRows}</tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Pembahasan Lengkap Setiap Soal</h2>
          <div class="filter-pills no-print">
            <button class="pill ${state.reviewFilter === 'all' ? 'active' : ''}" data-action="set-rev-filter" data-val="all">Semua (${att.totalQuestions})</button>
            <button class="pill ${state.reviewFilter === 'wrong' ? 'active' : ''}" data-action="set-rev-filter" data-val="wrong">Salah (${att.wrongCount + att.partialCount})</button>
            <button class="pill ${state.reviewFilter === 'correct' ? 'active' : ''}" data-action="set-rev-filter" data-val="correct">Benar (${att.correctCount})</button>
            <button class="pill ${state.reviewFilter === 'blank' ? 'active' : ''}" data-action="set-rev-filter" data-val="blank">Kosong (${att.blankCount})</button>
            <button class="pill ${state.reviewFilter === 'flagged' ? 'active' : ''}" data-action="set-rev-filter" data-val="flagged">Ditandai</button>
          </div>
        </div>
        ${reviewHtml || '<p style="color:var(--text-muted);">Tidak ada soal pada kategori filter ini.</p>'}
      </div>
    `;
  }

  function initResultCharts(attemptId) {
    const att = state.history.find(h => h.attemptId === attemptId);
    if (!att || !window.Chart) return;

    const c1 = $('#chart-composition');
    if (c1) {
      state.charts.push(new Chart(c1, {
        type: 'doughnut',
        data: {
          labels: ['Benar', 'Salah', 'Kosong'],
          datasets: [{
            data: [att.correctCount, att.wrongCount + att.partialCount, att.blankCount],
            backgroundColor: ['#15803d', '#dc2626', '#94a3b8']
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      }));
    }

    const c2 = $('#chart-materi');
    if (c2) {
      state.charts.push(new Chart(c2, {
        type: 'bar',
        data: {
          labels: att.byMateri.map(m => m.materi),
          datasets: [{
            label: 'Penguasaan (%)',
            data: att.byMateri.map(m => m.pct),
            backgroundColor: att.byMateri.map(m => m.pct >= 75 ? '#0f6cbf' : '#d97706'),
            borderRadius: 6
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          scales: { x: { min: 0, max: 100 } },
          plugins: { legend: { display: false } }
        }
      }));
    }
  }

  /* ---- VIEW 5: BANK SOAL JSON MANAGER ---- */
  function renderBankManager() {
    const exams = getAllExams();
    const rows = exams.map(e => {
      const bank = state.banks[e.id];
      const src = state.bankSources[e.id];
      let status = `<span class="badge badge-muted">Belum Ada File</span>`;
      if (src === 'local') status = `<span class="badge badge-success">Tersimpan Lokal (${bank.questions.length} soal)</span>`;
      else if (src === 'remote') status = `<span class="badge badge-primary">Dari GitHub data/${esc(e.id)}.json (${bank.questions.length} soal)</span>`;
      else if (src === 'fallback') status = `<span class="badge badge-warning">Sampel Bawaan (${bank.questions.length} soal)</span>`;

      return `
        <tr>
          <td><strong>${esc(e.subject)}</strong><br><small style="color:var(--text-muted);">data/${esc(e.id)}.json</small></td>
          <td>${status}</td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" data-action="quick-import" data-id="${esc(e.id)}"><i data-lucide="upload"></i> Impor File</button>
              ${bank ? `<button class="btn btn-outline btn-sm" data-action="export-bank" data-id="${esc(e.id)}"><i data-lucide="download"></i> Unduh JSON</button>` : ''}
              ${src === 'local' ? `<button class="btn btn-danger btn-sm" data-action="delete-local-bank" data-id="${esc(e.id)}"><i data-lucide="trash-2"></i></button>` : ''}
            </div>
          </td>
        </tr>
      `;
    }).join('');

    return `
      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <div>
            <h1 class="card-title" style="font-size:1.3rem;">Manajemen Bank Soal (JSON)</h1>
            <p style="margin:4px 0 0;font-size:0.88rem;color:var(--text-muted);">Unggah file JSON hasil konversi soal atau tempel kode JSON langsung untuk digunakan secara offline maupun online.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" data-action="show-template"><i data-lucide="code"></i> Template JSON</button>
            <button class="btn btn-primary btn-sm" data-action="open-paste-modal"><i data-lucide="clipboard-paste"></i> Tempel Teks JSON</button>
          </div>
        </div>

        <div class="dropzone" id="json-dropzone" data-action="trigger-global-upload">
          <i data-lucide="file-json" style="width:36px;height:36px;color:var(--primary);margin-bottom:8px;"></i>
          <div style="font-weight:700;">Klik untuk memilih file .json atau seret file ke area ini</div>
          <div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">Mendukung pengenalan otomatis mata pelajaran berdasarkan properti <code>meta.id</code> atau nama file.</div>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title" style="margin-bottom:12px;">Daftar Bank Soal per Mata Pelajaran</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Mata Pelajaran &amp; Path File</th><th>Status Sumber Soal</th><th>Aksi</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ---- VIEW 6: HISTORY & PROGRESS ---- */
  function renderHistory() {
    const subjects = Array.from(new Set(state.history.map(h => h.subject)));
    const filtered = state.history.filter(h =>
      state.historySubjectFilter === 'all' || h.subject === state.historySubjectFilter
    );

    const rows = filtered.map(h => {
      const dt = new Date(h.finishedAt);
      const dateStr = `${dt.getDate()} ${MONTHS[dt.getMonth()]} ${dt.getFullYear()} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
      return `
        <tr>
          <td>${dateStr}</td>
          <td><strong>${esc(h.subject)}</strong><br><small style="color:var(--text-muted);">Sesi ${h.sessionNumber}</small></td>
          <td>${h.correctCount}/${h.totalQuestions} (${h.accuracy}%)</td>
          <td>${formatHumanDuration(h.timeSpentSec)}</td>
          <td><span class="badge ${h.score >= 75 ? 'badge-success' : 'badge-warning'}" style="font-size:0.85rem;">${h.score}</span></td>
          <td>
            <div style="display:flex;gap:6px;">
              <a href="#/result/${encodeURIComponent(h.attemptId)}" class="btn btn-primary btn-sm">Detail</a>
              <button class="btn btn-outline btn-sm" data-action="delete-history" data-id="${esc(h.attemptId)}"><i data-lucide="trash-2"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    return `
      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <h1 class="card-title" style="font-size:1.3rem;">Grafik Perkembangan Nilai</h1>
          <select class="form-control" style="max-width:240px;" data-action="filter-history-subj">
            <option value="all" ${state.historySubjectFilter === 'all' ? 'selected' : ''}>Semua Mata Pelajaran</option>
            ${subjects.map(s => `<option value="${esc(s)}" ${state.historySubjectFilter === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
          </select>
        </div>
        <div class="chart-wrap"><canvas id="chart-history"></canvas></div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Riwayat Simulasi Ujian (${filtered.length})</h2>
          ${state.history.length > 0 ? `<button class="btn btn-danger btn-sm" data-action="clear-all-history"><i data-lucide="trash"></i> Hapus Semua Riwayat</button>` : ''}
        </div>
        ${filtered.length > 0
          ? `<div class="table-wrap"><table><thead><tr><th>Waktu Selesai</th><th>Mata Pelajaran</th><th>Benar</th><th>Durasi</th><th>Nilai</th><th>Aksi</th></tr></thead><tbody>${rows}</tbody></table></div>`
          : `<p style="color:var(--text-muted);text-align:center;padding:24px;">Belum ada riwayat simulasi ujian yang tersimpan.</p>`
        }
      </div>
    `;
  }

  function initHistoryChart() {
    const canvas = $('#chart-history');
    if (!canvas || !window.Chart) return;
    const filtered = state.history
      .filter(h => state.historySubjectFilter === 'all' || h.subject === state.historySubjectFilter)
      .slice()
      .reverse();

    if (filtered.length === 0) return;
    state.charts.push(new Chart(canvas, {
      type: 'line',
      data: {
        labels: filtered.map((h, i) => `#${i + 1} ${h.subject}`),
        datasets: [{
          label: 'Nilai Akhir',
          data: filtered.map(h => h.score),
          borderColor: '#0f6cbf',
          backgroundColor: 'rgba(15, 108, 191, 0.14)',
          fill: true,
          tension: 0.25,
          pointRadius: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { min: 0, max: 100 } }
      }
    }));
  }

  /* ---- VIEW 7: SETTINGS & WEIGHTS ---- */
  function renderSettings() {
    const s = state.settings;
    return `
      <div style="max-width:740px;margin:0 auto;">
        <div class="card">
          <h1 class="card-title" style="font-size:1.3rem;margin-bottom:16px;">Pengaturan Peserta &amp; Bobot Penilaian</h1>
          <form id="settings-form">
            <div class="form-grid">
              <div class="form-group">
                <label>Nama Default Peserta</label>
                <input name="studentName" class="form-control" value="${esc(s.studentName)}">
              </div>
              <div class="form-group">
                <label>Kelas Default</label>
                <input name="studentClass" class="form-control" value="${esc(s.studentClass)}">
              </div>
              <div class="form-group">
                <label>Nomor Peserta Default</label>
                <input name="studentNumber" class="form-control" value="${esc(s.studentNumber)}">
              </div>
              <div class="form-group">
                <label>Mode Pembobotan Nilai</label>
                <select name="weightMode" class="form-control">
                  <option value="json" ${s.weightMode === 'json' ? 'selected' : ''}>Gunakan Bobot dari File JSON (Default)</option>
                  <option value="custom" ${s.weightMode === 'custom' ? 'selected' : ''}>Gunakan Bobot Kustom per Jenis Soal</option>
                </select>
              </div>
              <div class="form-group">
                <label>Bobot Pilihan Ganda (Kustom)</label>
                <input type="number" step="0.5" min="0.5" name="w_single" class="form-control" value="${s.customWeights.single_choice}">
              </div>
              <div class="form-group">
                <label>Bobot PG Kompleks (Kustom)</label>
                <input type="number" step="0.5" min="0.5" name="w_multi" class="form-control" value="${s.customWeights.multiple_choice}">
              </div>
              <div class="form-group">
                <label>Bobot Benar–Salah (Kustom)</label>
                <input type="number" step="0.5" min="0.5" name="w_tf" class="form-control" value="${s.customWeights.true_false}">
              </div>
              <div class="form-group">
                <label>Bobot Isian Singkat (Kustom)</label>
                <input type="number" step="0.5" min="0.5" name="w_short" class="form-control" value="${s.customWeights.short_answer}">
              </div>
              <div class="form-group full">
                <label class="check-row">
                  <input type="checkbox" name="mcPartialCredit" ${s.mcPartialCredit ? 'checked' : ''}>
                  <span>Aktifkan skor parsial proporsional untuk PG Kompleks (jika tidak dicentang, wajib benar semua untuk mendapat poin)</span>
                </label>
              </div>
            </div>
            <div style="margin-top:18px;display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-primary"><i data-lucide="save"></i> Simpan Pengaturan</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  /* -------------------- EVENT HANDLING -------------------- */
  let pendingImportTargetId = null;

  function handleJsonImportText(text, forcedId = null) {
    try {
      const parsed = JSON.parse(text);
      const bank = validateAndNormalizeBank(parsed, forcedId);
      const id = forcedId || bank.meta.id;
      bank.meta.id = id;
      const sched = SCHEDULE.find(s => s.id === id);
      if (sched && (!parsed.meta || !parsed.meta.subject)) {
        bank.meta.subject = sched.subject;
      }

      state.banks[id] = bank;
      state.bankSources[id] = 'local';

      const saved = readLS(LS_KEYS.banks, {});
      saved[id] = bank;
      writeLS(LS_KEYS.banks, saved);

      toast(`Berhasil mengimpor ${bank.questions.length} soal untuk ${bank.meta.subject}!`, 'success');
      closeModal();
      render();
    } catch (err) {
      toast('Gagal impor JSON: ' + err.message, 'error');
    }
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (action === 'nav-toggle') {
      const nav = $('#main-nav');
      const open = nav.classList.toggle('open');
      el.setAttribute('aria-expanded', String(open));
    } else if (action === 'theme-toggle') {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      saveSettings();
    } else if (action === 'set-filter') {
      state.filter = el.dataset.val;
      render();
    } else if (action === 'set-rev-filter') {
      state.reviewFilter = el.dataset.val;
      render();
    } else if (action === 'close-modal-bg') {
      if (e.target === el) closeModal();
    } else if (action === 'close-modal') {
      closeModal();
    } else if (action === 'discard-session') {
      state.activeSession = null;
      saveActiveSession();
      toast('Sesi ujian dibatalkan.');
      render();
    } else if (action === 'pick-single') {
      const { qid, opt } = el.dataset;
      state.activeSession.answers[qid] = opt;
      saveActiveSession();
      render();
    } else if (action === 'toggle-multi') {
      const { qid, opt } = el.dataset;
      const cur = Array.isArray(state.activeSession.answers[qid]) ? state.activeSession.answers[qid].slice() : [];
      const pos = cur.indexOf(opt);
      if (pos >= 0) cur.splice(pos, 1);
      else cur.push(opt);
      state.activeSession.answers[qid] = cur;
      saveActiveSession();
      render();
    } else if (action === 'pick-tf') {
      const { qid, val } = el.dataset;
      state.activeSession.answers[qid] = val === 'true';
      saveActiveSession();
      render();
    } else if (action === 'clear-answer') {
      delete state.activeSession.answers[el.dataset.qid];
      saveActiveSession();
      render();
    } else if (action === 'toggle-flag') {
      const { qid } = el.dataset;
      state.activeSession.flagged[qid] = !state.activeSession.flagged[qid];
      saveActiveSession();
      render();
    } else if (action === 'prev-q') {
      state.activeSession.currentIndex = Math.max(0, state.activeSession.currentIndex - 1);
      saveActiveSession();
      render();
    } else if (action === 'next-q') {
      state.activeSession.currentIndex = Math.min(state.activeSession.questionOrder.length - 1, state.activeSession.currentIndex + 1);
      saveActiveSession();
      render();
    } else if (action === 'jump-q') {
      state.activeSession.currentIndex = Number(el.dataset.idx);
      saveActiveSession();
      render();
    } else if (action === 'toggle-quiz-drawer') {
      const panel = $('#quiz-nav-panel');
      if (panel) panel.classList.toggle('open');
    } else if (action === 'confirm-submit') {
      const s = state.activeSession;
      const total = s.questionOrder.length;
      const answered = s.questionOrder.filter(id => {
        const a = s.answers[id];
        return a !== undefined && a !== null && !(Array.isArray(a) && a.length === 0) && String(a).trim() !== '';
      }).length;
      const flagged = Object.values(s.flagged).filter(Boolean).length;
      const blank = total - answered;

      openModal(`
        <h2 style="margin-top:0;">Konfirmasi Pengumpulan Ujian</h2>
        <p>Apakah Anda yakin ingin mengakhiri simulasi <strong>${esc(s.subject)}</strong>?</p>
        <div style="background:var(--surface-alt);padding:12px;border-radius:8px;border:1px solid var(--border);font-size:0.9rem;">
          <div>• Total Soal: <strong>${total}</strong></div>
          <div>• Sudah Dijawab: <strong style="color:var(--success);">${answered}</strong></div>
          <div>• Belum Dijawab: <strong style="color:${blank > 0 ? 'var(--danger)' : 'inherit'};">${blank}</strong></div>
          <div>• Ditandai Ragu-ragu: <strong style="color:var(--warning);">${flagged}</strong></div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" data-action="close-modal">Kembali ke Ujian</button>
          <button type="button" class="btn btn-primary" data-action="do-submit">Ya, Kumpulkan Sekarang</button>
        </div>
      `);
    } else if (action === 'do-submit') {
      submitActiveExam();
    } else if (action === 'print-result') {
      window.print();
    } else if (action === 'quick-import' || action === 'trigger-global-upload') {
      pendingImportTargetId = el.dataset.id || null;
      const inp = $('#file-input');
      inp.value = '';
      inp.click();
    } else if (action === 'open-paste-modal') {
      openModal(`
        <h2 style="margin-top:0;">Tempel Kode Bank Soal JSON</h2>
        <div class="form-group">
          <label>Pilih Target Mata Pelajaran (Opsional, otomatis dari meta.id jika kosong)</label>
          <select id="paste-target-id" class="form-control">
            <option value="">-- Otomatis dari meta.id JSON --</option>
            ${getAllExams().map(x => `<option value="${esc(x.id)}">${esc(x.subject)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="margin-top:10px;">
          <label>Kode JSON</label>
          <textarea id="paste-json-area" rows="10" class="form-control" style="font-family:monospace;font-size:0.84rem;" placeholder='{"meta":{"id":"matematika","subject":"Matematika"},"questions":[...]}'></textarea>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" data-action="close-modal">Batal</button>
          <button type="button" class="btn btn-primary" data-action="submit-paste-json">Simpan Bank Soal</button>
        </div>
      `);
    } else if (action === 'submit-paste-json') {
      const targetId = $('#paste-target-id').value || null;
      const raw = $('#paste-json-area').value;
      handleJsonImportText(raw, targetId);
    } else if (action === 'show-template') {
      const sample = JSON.stringify(FALLBACK_SAMPLE_BANK, null, 2);
      openModal(`
        <h2 style="margin-top:0;">Template Standar Bank Soal JSON</h2>
        <p style="font-size:0.85rem;color:var(--text-muted);">Gunakan struktur ini saat meminta AI mengonversi soal menjadi file <code>.json</code>:</p>
        <textarea id="tpl-area" rows="12" class="form-control" readonly style="font-family:monospace;font-size:0.8rem;">${esc(sample)}</textarea>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" data-action="close-modal">Tutup</button>
          <button type="button" class="btn btn-primary" data-action="copy-template"><i data-lucide="copy"></i> Salin Template</button>
        </div>
      `);
    } else if (action === 'copy-template') {
      navigator.clipboard.writeText($('#tpl-area').value).then(() => toast('Template JSON berhasil disalin!', 'success'));
    } else if (action === 'export-bank') {
      const bank = state.banks[el.dataset.id];
      if (!bank) return;
      const blob = new Blob([JSON.stringify(bank, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${bank.meta.id}.json`;
      a.click();
    } else if (action === 'delete-local-bank') {
      const id = el.dataset.id;
      const saved = readLS(LS_KEYS.banks, {});
      delete saved[id];
      writeLS(LS_KEYS.banks, saved);
      delete state.banks[id];
      delete state.bankSources[id];
      toast('Bank soal lokal dihapus.');
      loadInitialBanks().then(render);
    } else if (action === 'new-custom-exam') {
      openModal(`
        <h2 style="margin-top:0;">Tambah Ujian / Mata Pelajaran Custom</h2>
        <form id="custom-exam-form">
          <div class="form-group">
            <label>Nama Mata Pelajaran / Ujian *</label>
            <input name="subject" class="form-control" required placeholder="Contoh: Ulangan Harian Kimia Bab 2">
          </div>
          <div class="form-grid" style="margin-top:10px;">
            <div class="form-group">
              <label>Sesi</label>
              <select name="session" class="form-control">
                <option value="1">Sesi 1 (120 Menit)</option>
                <option value="2">Sesi 2 (90 Menit)</option>
              </select>
            </div>
            <div class="form-group">
              <label>Durasi (Menit)</label>
              <input type="number" name="duration" class="form-control" value="90" min="5" max="240">
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" data-action="close-modal">Batal</button>
            <button type="submit" class="btn btn-primary">Tambah ke Dasbor</button>
          </div>
        </form>
      `);
    } else if (action === 'delete-history') {
      state.history = state.history.filter(h => h.attemptId !== el.dataset.id);
      writeLS(LS_KEYS.history, state.history);
      toast('Riwayat ujian dihapus.');
      render();
    } else if (action === 'clear-all-history') {
      state.history = [];
      writeLS(LS_KEYS.history, []);
      toast('Seluruh riwayat ujian telah dibersihkan.');
      render();
    }
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.action === 'search-exam') {
      state.search = el.value;
      render();
    } else if (el.dataset.action === 'input-short') {
      state.activeSession.answers[el.dataset.qid] = el.value;
      saveActiveSession();
    }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.id === 'file-input' && el.files && el.files[0]) {
      const file = el.files[0];
      const guessedId = pendingImportTargetId || slugify(file.name.replace(/\.json$/i, ''));
      const reader = new FileReader();
      reader.onload = () => handleJsonImportText(String(reader.result), pendingImportTargetId || guessedId);
      reader.readAsText(file);
    } else if (el.dataset.action === 'filter-history-subj') {
      state.historySubjectFilter = el.value;
      render();
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (form.id === 'prepare-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const [sesNum, durMin] = String(fd.get('sessionPreset')).split('|');
      state.settings.studentName = String(fd.get('studentName')).trim();
      state.settings.studentClass = String(fd.get('studentClass')).trim();
      state.settings.studentNumber = String(fd.get('studentNumber')).trim();
      state.settings.shuffleQuestions = fd.get('shuffleQuestions') === 'on';
      state.settings.shuffleOptions = fd.get('shuffleOptions') === 'on';
      saveSettings();

      startExamSession(form.dataset.examId, {
        studentName: state.settings.studentName,
        studentClass: state.settings.studentClass,
        studentNumber: state.settings.studentNumber,
        sessionNumber: Number(sesNum),
        durationMinutes: Number(durMin),
        shuffleQuestions: state.settings.shuffleQuestions,
        shuffleOptions: state.settings.shuffleOptions
      });
    } else if (form.id === 'settings-form') {
      e.preventDefault();
      const fd = new FormData(form);
      state.settings.studentName = String(fd.get('studentName')).trim() || 'Peserta';
      state.settings.studentClass = String(fd.get('studentClass')).trim() || 'XI-2';
      state.settings.studentNumber = String(fd.get('studentNumber')).trim();
      state.settings.weightMode = String(fd.get('weightMode'));
      state.settings.customWeights = {
        single_choice: Number(fd.get('w_single')) || 1,
        multiple_choice: Number(fd.get('w_multi')) || 2,
        true_false: Number(fd.get('w_tf')) || 1,
        short_answer: Number(fd.get('w_short')) || 2
      };
      state.settings.mcPartialCredit = fd.get('mcPartialCredit') === 'on';
      saveSettings();
      toast('Pengaturan berhasil disimpan!', 'success');
    } else if (form.id === 'custom-exam-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const subject = String(fd.get('subject')).trim();
      const id = slugify(subject);
      const session = Number(fd.get('session')) || 1;
      const duration = Number(fd.get('duration')) || 90;
      state.customExams.push({
        id,
        subject,
        date: '',
        jam: session,
        timeRange: `${duration} menit`,
        session,
        duration,
        durationOptions: [duration],
        examTitle: 'Simulasi Mandiri'
      });
      writeLS(LS_KEYS.customExams, state.customExams);
      closeModal();
      toast(`Ujian "${subject}" ditambahkan ke dasbor.`, 'success');
      render();
    }
  });

  // Drag & drop support on Bank Soal page
  document.addEventListener('dragover', (e) => {
    const dz = e.target.closest('#json-dropzone');
    if (dz) { e.preventDefault(); dz.classList.add('dragover'); }
  });
  document.addEventListener('dragleave', (e) => {
    const dz = e.target.closest('#json-dropzone');
    if (dz) dz.classList.remove('dragover');
  });
  document.addEventListener('drop', (e) => {
    const dz = e.target.closest('#json-dropzone');
    if (dz) {
      e.preventDefault();
      dz.classList.remove('dragover');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) {
        const guessedId = slugify(file.name.replace(/\.json$/i, ''));
        const reader = new FileReader();
        reader.onload = () => handleJsonImportText(String(reader.result), guessedId);
        reader.readAsText(file);
      }
    }
  });

  window.addEventListener('hashchange', render);

  /* -------------------- BOOTSTRAP -------------------- */
  async function init() {
    state.settings = { ...DEFAULT_SETTINGS, ...readLS(LS_KEYS.settings, {}) };
    state.customExams = readLS(LS_KEYS.customExams, []);
    state.history = readLS(LS_KEYS.history, []);
    state.activeSession = readLS(LS_KEYS.activeSession, null);

    applyTheme();
    await loadInitialBanks();
    render();
  }

  init();
})();
