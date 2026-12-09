# My Note

Aplikasi pencatat berbasis web untuk menulis, mengatur, dan menyimpan catatan Markdown secara lokal di browser.

## Fitur Utama

- **Mode Terang & Gelap**: Tampilan bergaya *Ink & Paper* yang mendukung mode terang maupun mode gelap, lengkap dengan tombol ganti tema di beranda dan editor.
- **Editor Markdown**: Menulis dengan dukungan pemformatan Markdown dan *live preview* di layar desktop, serta mode *edit* otomatis di layar kecil agar tetap nyaman dibaca.
- **Sematkan Catatan (Pin)**: Tandai catatan penting agar selalu tampil di bagian **Disematkan** pada halaman utama.
- **Tag & Filter Cepat**: Tambahkan tag pada setiap catatan dan saring daftar catatan berdasarkan tag langsung dari beranda.
- **Pencarian & Pengurutan**: Cari catatan berdasarkan judul, isi, atau tag, lalu urutkan berdasarkan pembaruan terbaru, tanggal dibuat, atau abjad (A-Z).
- **Impor & Ekspor `.md`**: Buka file `.md` dari perangkat Anda ke dalam aplikasi, atau unduh catatan menjadi file `.md`.
- **Statistik Tulisan**: Menampilkan jumlah kata, jumlah karakter, perkiraan waktu baca, dan waktu pembaruan terakhir di bagian bawah editor.
- **Penyimpanan Lokal**: Seluruh catatan dan preferensi tema disimpan di `localStorage` browser Anda tanpa mengirim data ke server luar.

## Teknologi

- **React 19** & **Vite 8**
- **React Router DOM 7** untuk navigasi antara beranda dan editor
- **UIW React MD Editor** untuk editor dan pratinjau Markdown
- **Lucide React** untuk ikon antarmuka
- **Date-fns** untuk format tanggal

## Cara Menjalankan di Komputer Lokal

Pastikan **Node.js** sudah terinstal di perangkat Anda.

1. **Clone repositori**
   ```bash
   git clone https://github.com/nedainst/mynote.git
   cd mynote
   ```

2. **Instal dependensi**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```

4. **Buka di browser**
   Buka alamat yang muncul di terminal (biasanya `http://localhost:5173/`).

## Perintah Lainnya

- `npm run build`: Membuat hasil *build* produksi ke folder `dist/`.
- `npm run preview`: Menjalankan pratinjau hasil *build* produksi secara lokal.
- `npm run lint`: Memeriksa kualitas kode dengan ESLint.

## Kustomisasi Tema

Variabel warna untuk mode terang dan gelap tersedia di bagian atas file `src/index.css` pada blok `:root, [data-theme="light"]` dan `[data-theme="dark"]`. Anda dapat mengubah warna latar, teks, atau warna aksen (`--accent`) sesuai kebutuhan.
