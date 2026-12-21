# Panduan Landing Page Aplikasi Desktop

Halaman untuk download & info aplikasi desktop Rutan Kelas I Cipinang.
Satu folder, tanpa build step, tanpa dependensi.

---

## A. Buka Halaman

**Cara 1 - lewat XAMPP (disarankan, biar bisa diakses dari HP di jaringan sama):**
1. Pastikan Apache jalan di XAMPP
2. Buka di browser:
   ```
   http://localhost/rutan1cipinang/Desktop/landing/
   ```

**Cara 2 - buka file langsung:**
1. Double-click `index.html`
2. Terbuka di browser default

---

## B. Pasang File Installer (WAJIB)

Link download di halaman menunjuk ke folder `downloads/`. Selama filenya
belum ditaruh, klik "Unduh" akan 404.

1. Buat folder `landing/downloads/`
2. Copy 2 file dari `Desktop/dist/`:
   - `Rutan Kelas I Cipinang Setup 1.0.0.exe` (installer)
   - `Rutan Kelas I Cipinang 1.0.0.exe` (portable)
3. Selesai. Link download otomatis jalan.

Alternatif via terminal:

```
cd Desktop
mkdir landing\downloads
copy "dist\Rutan Kelas I Cipinang Setup 1.0.0.exe" landing\downloads\
copy "dist\Rutan Kelas I Cipinang 1.0.0.exe" landing\downloads\
```

---

## C. Upload ke Hosting (Online)

Kalau mau halaman ini bisa diakses publik:

1. Upload isi folder `landing/` (index.html, style.css, folder downloads/)
   ke cpanel, misalnya ke folder `download/` di domain
   `rutan1cipinang.id`
2. Pastikan file .exe ikut ter-upload (±230 MB total)
3. Halaman online di `https://rutan1cipinang.id/download/`

Catatan:
- Tidak perlu upload `check.mjs` (hanya untuk tes lokal)
- Hosting perlu mengizinkan file .exe untuk didownload. Kalau diblokir,
  ubah dulu jadi .zip atau tanya support hosting.

---

## D. Update Konten

| Mau ubah | Edit di |
|---|---|
| Teks, judul, langkah, syarat | `index.html` |
| Warna, jarak, ukuran, layout | `style.css` |
| Versi / nama file installer | `index.html` (cari `downloads/`) + nama file di `downloads/` |

Warna utama disimpan sebagai variabel di baris atas `style.css`:
`--maroon` (warna instansi), `--paper` (latar), `--gold` (aksen).
Ganti di satu tempat, semua ikut.

---

## E. Tes Sebelum Dipakai

Jalankan cek otomatis (butuh Node.js):

```
cd Desktop\landing
node check.mjs
```

Output `semua cek lolos` berarti: tanpa em dash, semua link valid,
kontras warna WCAG AA, struktur halaman lengkap.

Tes manual:
1. Klik semua link download, pastikan file .exe terunduh
2. Klik link "Cara pakai" & "Syarat PC", pastikan scroll ke bagiannya
3. Perkecil lebar browser sampai ukuran HP, pastikan tidak ada scroll
   horizontal dan semua tombol masih bisa diklik

---

## F. Struktur

```
landing/
  index.html   -> halaman
  style.css    -> gaya
  PANDUAN.md   -> file ini
  check.mjs    -> cek otomatis (opsional)
  downloads/   -> installer & portable .exe (dibuat sendiri, lihat bagian B)
```
