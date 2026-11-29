/* =========================================================
   CBT Mandiri – Computer Based Test
   app.js · Vanilla JS (ES2020), tanpa build step
   ---------------------------------------------------------
   Modul di dalam file ini:
   1. Konstanta & jadwal default
   2. Utilitas (DOM, format, escape, acak)
   3. Penyimpanan (LocalStorage + IndexedDB dengan fallback)
   4. Validasi & normalisasi bank soal JSON
   5. Penilaian 4 tipe soal & analisis kisi-kisi
   6. UI umum (toast, modal, ikon, grafik)
   7. Router & view: Dasbor, Persiapan, Ujian, Ringkasan,
      Hasil/Review, Bank Soal, Riwayat, Pengaturan
   8. Impor/ekspor JSON, ujian custom, cadangan data
   ========================================================= */
(() => {
  'use strict';

  /* ======================================================
     1. KONSTANTA & JADWAL
     ====================================================== */
  const APP_VERSION = '1.0.0';
  const DATA_DIR = 'data/';
  const LS_KEYS = {
    settings: 'cbtm.settings',
    custom: 'cbtm.customExams',
    session: 'cbtm.activeSession',
    fallback: 'cbtm.fallbackDB'
  };
  const EMBEDDED = (typeof window !== 'undefined' && window.CBT_EMBEDDED_BANKS) || {};

  const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', "Jum'at", 'Sabtu'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

  const SESI_1 = { jam: 1, start: '07:00', end: '09:00', session: 1, duration: 120, durationOptions: [120] };
  const SESI_2 = { jam: 2, start: '10:00', end: '11:00', session: 2, duration: 90, durationOptions: [90, 60] };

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
  const SCHEDULE = RAW_SCHEDULE.map(([id, subject, date, s], i) => ({
    id, subject, date, ...s, order: i + 1, builtin: true, examTitle: 'Simulasi ASAS Ganjil 2026/2027'
  }));

  const TYPES = {
    single_choice: { label: 'Pilihan Ganda', short: 'PG', prompt: 'Pilih satu:' },
    multiple_choice: { label: 'PG Kompleks', short: 'PGK', prompt: 'Pilih satu atau lebih:' },
    true_false: { label: 'Benar/Salah', short: 'B/S', prompt: 'Pilih benar atau salah:' },
    short_answer: { label: 'Isian Singkat', short: 'Isian', prompt: 'Jawaban:' }
  };
  const STATUS_LABEL = { correct: 'Benar', partial: 'Sebagian benar', wrong: 'Salah', blank: 'Tidak dijawab' };
  const STATUS_ICON = { correct: 'check-circle-2', partial: 'circle-dot', wrong: 'x-circle', blank: 'minus-circle' };

  const DEFAULT_SETTINGS = {
    theme: 'system',
