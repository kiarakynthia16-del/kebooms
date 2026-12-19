# Jelajah Bumi

Game belajar Kebumian berbahasa Indonesia. Pemain menjelajahi peta level, membaca kartu materi, memainkan simulasi, lalu mengerjakan kuis dan misi boss.

## Cara menjalankan

Unduh seluruh folder, lalu buka `index.html` di browser. Tidak perlu instalasi. Progres tersimpan di browser masing-masing.

## Isi folder

| File | Isi |
|---|---|
| `index.html` | Kerangka halaman dan urutan pemuatan skrip |
| `css/style.css` | Tampilan |
| `js/data.js` | Daftar level, kamus istilah, lencana umum |
| `js/materi/level-XX.js` | Cerita, kartu, kuis, dan boss tiap level |
| `js/simulasi/` | Simulasi tiap level; `alat.js` harus dimuat lebih dulu |
| `js/app.js` | Penyimpanan, XP, mesin soal, dan halaman |

## Menambah level

1. Salin salah satu file di `js/materi/`, lalu ganti kodenya, misalnya `CHAPTER.G5`. Kode level ada di `js/data.js`.
2. Tambahkan istilah baru di `ISTILAH` (`js/data.js`) dan simulasi baru di `js/simulasi/`.
3. Daftarkan file barunya di `index.html`, sebelum `js/app.js`.
