# CBT Mandiri – SMAN 3 Kota Blitar

Aplikasi simulasi Computer Based Test (CBT) pribadi bergaya Moodle LMS untuk persiapan ASAS Ganjil 2026/2027 Kelas XI-2 SMAN 3 Kota Blitar.

## Struktur Folder
- `index.html` — Halaman utama aplikasi
- `css/style.css` — Styling responsif bergaya Moodle & mode cetak PDF
- `js/app.js` — Seluruh logika ujian, timer, autosave, analisis kisi-kisi, dan grafik
- `data/bahasa-indonesia.json` — Bank soal Bahasa Indonesia (10 soal sampel lengkap)

## Cara Menambahkan Bank Soal Mapel Lain
1. Simpan file JSON ke dalam folder `data/` sesuai nama slug mata pelajaran (contoh: `data/matematika.json`, `data/kimia.json`, `data/fisika.json`), **atau**
2. Buka menu **Bank Soal** langsung di aplikasi untuk mengimpor file `.json` atau menempel kode JSON.
