# Changelog

Semua perubahan penting proyek ini dicatat di sini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/) dan proyek mengikuti [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- Section install PWA di homepage dengan tombol Install dan opsi tutup permanen.
- Mode baca (detail surah): menu ayat vertikal berlabel — Salin Ayat, Salin Terjemahan, Simpan Bookmark.
- Chip "Do'a Harian" aktif kembali di homepage.
- CI (GitHub Actions), README baru, lisensi MIT, dan meta Open Graph/Twitter.
- File CHANGELOG ini.

### Changed
- State tema disatukan ke hook `useTheme` (`src/lib/useTheme.js`); tidak ada lagi duplikasi di `App`, `Navigation`, dan `HomeView`.
- Tab List/Baca di detail surah disimpan di `localStorage`, tidak perlu dipilih ulang tiap surah.

### Fixed
- Audit keamanan: bump `vite`, `fast-uri`, `serialize-javascript`, dan override `glob` — dari 9 vulnerabilities menjadi 0 (sisa `deepmerge` belum ada patch upstream).
- `react-hot-toast` diperbarui ke `^2.6.1`.

## [1.8.1]

- Perbaikan audio homepage dan halaman detail surah.

## [1.8.0]

- PWA dengan service worker dan dukungan offline.

## [1.7.3]

- Loading bar dan perbaikan bug tampilan.

## [1.7.0]

- Perapihan struktur folder dan kode.

## [1.6.5]

- Tafsir per ayat.

## [1.6.2]

- Pembaruan fungsi halaman home dan detail surah.

## [1.6.0]

- Perbaikan error dan layout tablet.

## [1.5.9]

- Improve UI dan fix bug di console.

## [1.5.5]

- Perbaikan struktur folder.

## [1.5.2]

- Improve SEO dan UI mobile.

## [1.5.0]

- Migrasi ke Vite dan perbaikan 9 vulnerabilities.

## [1.4.9]

- Halaman 404 dan perbaikan bug.

## [1.4.5]

- Favorit dan penyesuaian kartu surah.

## [1.4.0]

- Fitur baru dan perbaikan scroll.

## [1.3.2]

- Fitur simpan surah/bookmark.

## [1.2.0]

- Desain navbar baru dan kontrol tombol salin.

## [0.1.0]

- Perbaikan error key dan tombol donasi.
