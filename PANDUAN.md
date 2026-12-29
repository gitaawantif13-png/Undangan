# Panduan undangan Gita & Yanuar

## 1. Google Sheets (RSVP)
1. Buat spreadsheet baru, buka **Ekstensi > Apps Script**, tempel isi `Code.gs`, simpan.
2. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**.
3. Izinkan akses akun Google Anda, lalu salin URL yang berakhiran `/exec`.
4. Di `index.html`, isi `api:"URL_TADI"`.

Struktur tab `RSVP` (dibuat otomatis): Waktu | Nama | Kehadiran | Jumlah | Ucapan.
Ekspor: File > Download > .xlsx atau .csv. Menghapus baris akan menghapus ucapan dari situs.

## 2. GitHub Pages
1. Buat repositori publik, misalnya `undangan`.
2. Unggah `index.html`, semua foto, `prewedding.mp4`, dan `musik.mp3` langsung di halaman utama repositori (tanpa folder).
3. **Settings > Pages > Deploy from a branch > main / (root)**.
4. Alamat situs: `https://USERNAME.github.io/undangan/`

## 3. Foto, video, musik (satu tempat dengan `index.html`, nama harus persis)
| File | Isi | Saran ukuran |
|---|---|---|
| `prewedding.mp4` | video pre-wedding tanpa suara | di bawah 4 MB |
| `wanita.jpg`, `pria.jpg` | foto mempelai | lebar 900 px, di bawah 200 KB |
| `musik.mp3` | musik latar | di bawah 3 MB |

| `galeri1.jpg` sampai `galeri4.jpg` | foto galeri | lebar 900 px |

Foto pria (`pria.jpg`) yang belum ada otomatis disembunyikan.

## 4. Link per tamu
Di `Daftar_Tamu_Undangan.xlsx`, isi sel **B2** dengan `https://USERNAME.github.io/undangan/?to=`.
Kolom link dan pesan WhatsApp terisi sendiri. Ganti nomor contoh dengan nomor asli.

## 5. Mengubah data
Edit blok `const C` di `index.html`. Nama di sampul, judul, dan penutup ditulis langsung di HTML: cari "Gita".
Perubahan `Code.gs` butuh **Deploy > Manage deployments > Edit > New version**.

## Checklist uji setelah online
- [ ] Buka link dengan `?to=Nama%20Tamu`, nama tampil di sampul
- [ ] Kirim RSVP, baris baru muncul di Sheets dan ucapan tampil di situs
- [ ] Tombol Calendar menampilkan 07 Mei 2029 pukul 09.00 WIB
- [ ] Pin Google Maps sudah tepat
- [ ] Tombol salin rekening dan alamat berfungsi
- [ ] Tampilan dicek di iPhone dan Android
