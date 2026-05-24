# 📓 My Note

**My Note** adalah aplikasi web pencatat (*note-taking*) modern dan elegan yang dirancang khusus untuk memberikan pengalaman menulis terbaik. Mengusung gaya visual **Premium Glassmorphism** (ala macOS) dan mode gelap (*Dark Mode*), aplikasi ini dibuat untuk membantu Anda berfokus pada ide-ide brilian Anda.

![Dashboard Preview](./public/images/dashboard.png)

## ✨ Fitur Utama

- **Modern Markdown Editor**: Terintegrasi penuh dengan editor teks kaya berbasis Markdown. Menulis kode, daftar, dan pemformatan teks tidak pernah semudah ini.
- **Glassmorphism UI**: Antarmuka memukau dengan efek tembus pandang (*frosted glass*), pendaran neon yang halus, dan animasi interaktif pada setiap tombol dan kartu catatan.
- **Sistem Multi-Halaman (Routing)**:
  - **Beranda (Dashboard)**: Tampilan *grid* yang sangat lega untuk melihat dan menavigasi semua catatan Anda.
  - **Layar Editor (Mode Fokus)**: Ruang menulis *full-screen* tanpa distraksi dari *sidebar* atau elemen lain.
- **Pencarian & Filter Cerdas**: Temukan catatan seketika dengan mencari teks di judul, isi, maupun *tag* (label). Urutkan catatan Anda berdasarkan abjad atau tanggal.
- **Label (Tags) & Sematan (Pin)**: Organisasikan catatan Anda menggunakan sistem *Tag* dan sematkan (Pin) catatan terpenting agar selalu berada di posisi teratas.
- **Statistik Teks Real-Time**: Lacak kemajuan tulisan Anda dengan penghitung kata (Word Count), jumlah karakter, dan perkiraan waktu baca.
- **Penyimpanan Lokal yang Aman**: Catatan Anda tersimpan sepenuhnya secara lokal (*Offline/Local Storage*). Tidak ada data yang dikirim ke server luar, menjaga privasi 100%. Dilengkapi tombol "Simpan" manual untuk ketenangan pikiran.
- **Ekspor & Impor Markdown**: Unduh catatan Anda dalam bentuk file `.md` (*Export*), atau unggah file `.md` dari perangkat Anda (*Import*) dengan satu klik.

---

![Editor Preview](./public/images/editor.png)

## 🛠️ Teknologi yang Digunakan

Aplikasi ini dibangun dari awal menggunakan *stack* teknologi web modern yang berfokus pada performa:

- **[React 18](https://reactjs.org/)** - Library UI yang kuat.
- **[Vite](https://vitejs.dev/)** - *Build tool* dan *dev server* yang luar biasa cepat.
- **[React Router DOM](https://reactrouter.com/)** - Manajemen navigasi (Routing) antar halaman.
- **[UIW React MD Editor](https://uiwjs.github.io/react-md-editor/)** - Komponen Markdown Editor canggih dengan dukungan *live preview*.
- **[Vanilla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)** - *Styling* khusus dan eksklusif tanpa kerangka kerja luar, menjamin fleksibilitas efek *Glassmorphism*.
- **[Lucide React](https://lucide.dev/)** - Paket ikon cantik dan konsisten.
- **[Date-fns](https://date-fns.org/)** - Format tanggal yang ringan dan mutakhir.

## 🚀 Cara Menjalankan Secara Lokal

Ikuti langkah-langkah di bawah ini untuk mencoba **My Note** di komputer Anda:

### 1. Klon Repositori (Jika belum ada)
```bash
git clone https://github.com/username-anda/mynote.git
cd mynote
```

### 2. Instal Dependensi
Aplikasi ini membutuhkan **Node.js** terinstal di perangkat Anda.
```bash
npm install
```

### 3. Jalankan Server Pengembangan (Dev Server)
```bash
npm run dev
```

### 4. Buka di Browser
Akses aplikasi melalui peramban (browser) di *port* lokal Anda (biasanya di `http://localhost:5173` atau `http://localhost:5174`).

---

## 🎨 Menyesuaikan Tema

Karena aplikasi ini sepenuhnya menggunakan Vanilla CSS dan *CSS Variables* yang tertata di `src/index.css`, Anda dapat dengan mudah mengubah warna atau intensitas *glass effect*-nya. 

Buka file `src/index.css` dan ubah nilai pada bagian `:root`:
```css
:root {
  --bg-gradient: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
  --accent-glow: #6366f1; /* Coba ubah ke warna favorit Anda! */
  /* ... */
}
```

---

Dibuat dengan ❤️ untuk kenyamanan menulis. Selamat berkarya dengan **My Note**!
