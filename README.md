# Al Qur'an Digital

Baca Al Qur'an 30 juz langsung di browser tanpa install aplikasi. Lengkap dengan terjemahan Bahasa Indonesia, tafsir per ayat, murottal, dan bisa dibaca offline.

[![CI](https://github.com/fajriyan/al-quran/actions/workflows/ci.yml/badge.svg)](https://github.com/fajriyan/al-quran/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

**Demo langsung:** https://al-quran.pages.dev/

## Fitur

- 114 surah lengkap dengan teks Arab, transliterasi Latin, dan terjemahan Bahasa Indonesia
- Tafsir per ayat dan murottal per surah
- Pencarian surah dengan shortcut `Ctrl/⌘ + K`
- Bookmark "Lanjutkan Baca" dan catatan absensi harian
- Mode gelap, pengaturan ukuran huruf, serta bagikan kartu ayat sebagai gambar
- PWA: pasang di home screen dan unduh seluruh surah untuk dibaca offline
- Zikir Al Matsurat, kuis, kumpulan doa harian, dan kumpulan ayat bergambar
- Jadwal sholat per kota dan hitung mundur Ramadhan

## Tech Stack

React 19 · Vite 7 · React Router 8 · Tailwind CSS 4 · vite-plugin-pwa · React Hot Toast · Fuse.js · html2canvas

Sumber data: [equran.id](https://equran.id/) (surah, tafsir, doa) dan [aladhan.com](https://aladhan.com/) (jadwal sholat).

## Menjalankan proyek

Butuh Node.js **>= 22.22.0**.

```bash
git clone https://github.com/fajriyan/al-quran.git
cd al-quran
npm install
npm run dev
```

### Script

| Perintah       | Fungsi                            |
| -------------- | --------------------------------- |
| `npm run dev`  | Jalankan dev server               |
| `npm run build`| Build produksi ke folder `build/` |
| `npm run serve`| Preview hasil build               |

## Struktur

```text
src/
  components/   Navigation, Footer, Adzan, Attendance, InstallPWA
  data/         metadata surah, matsurat, kuis, ayat
  hooks/        fetch + cache localStorage (useSurah, useAyat, useDoa, ...)
  lib/          API client, context, helper link
  page/         homepage, detailSurah, matsurat, quiz, screensaver, ...
```

## Screenshots

| Homepage | Detail Surah | Tentang |
| --- | --- | --- |
| ![Homepage](https://github.com/fajriyan/al-quran/assets/56616688/39d527fe-9285-48fe-b6c3-78e774bb8d39) | ![Detail Surah](https://github.com/fajriyan/al-quran/assets/56616688/a9d41050-80e0-4a40-b75a-58faa35aa2e2) | ![Tentang](https://github.com/fajriyan/al-quran/assets/56616688/671aae3c-9e8e-4d36-ae2c-81ab589a5803) |

## Changelog

Riwayat perubahan per versi ada di [CHANGELOG.md](CHANGELOG.md), sedangkan halaman commit langsung tersedia di `/changelog`.

## Kontribusi

Laporan bug dan usulan fitur lewat [GitHub Issues](https://github.com/fajriyan/al-quran/issues/new). Pull request dipersilakan.

## Dukungan

Jika proyek ini membantu, kamu bisa mendukung lewat [buymeacoffee](https://www.buymeacoffee.com/fajriyan) atau [saweria](https://saweria.co/fajriyan).

## Lisensi

[MIT](LICENSE) © 2026 fajriyan.
