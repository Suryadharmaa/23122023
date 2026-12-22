# Cerita di aplikasi “?”

Versi lokal ini memakai arsip 085a3f7. Jalankan `pnpm install --frozen-lockfile` lalu `pnpm dev` dan buka alamat Vite dengan akhiran `/23122023/`. Pilih “Lewati” jika ingin langsung masuk desktop, lalu buka “?” di Dock.

## Mengganti isi hadiah

Edit `lib/anniversary-story.ts`. Semua pengunjung akan melihat konten ini setelah situs diperbarui. Foto dari aplikasi Photos yang diimpor di browser tidak otomatis masuk ke cerita.

- `opening` memuat kalimat pembuka. Bagian `emphasis` tampil miring.
- `photos` sementara memakai sepuluh foto bawaan. Untuk membuat pilihan khusus, simpan foto di `public/anniversary/photos/` dan ikuti contoh dalam file. Isi `alt` dengan deskripsi singkat dan `caption` dengan kenangan yang ingin ditampilkan.
- `moments` memuat tanggal berformat YYYY-MM-DD, judul dan deskripsi opsional. Dua tanggal bawaan tetap dipakai.
- `letter` memuat draf sementara. Ganti `prelude` (kalimat sebelum surat), `title`, `paragraphs` (satu string per paragraf), `signature`, dan `postscript`. P.S. memakai foto terakhir yang tampil di galeri. Jika foto tidak tersedia, pesannya tetap tampil.
- Musik memakai `public/music/perfect.mp3`. Fade-in berlangsung 3,5 detik hingga mencapai volume desktop. Jika browser menolak pemutaran otomatis, tekan tombol musik.

## Pemeriksaan sebelum dibagikan

Jalankan `pnpm build` dan `pnpm start`. Coba dari perangkat penerima, periksa urutan foto dan tanggal, baca surat sampai akhir, lalu tutup cerita untuk memastikan lagu berhenti. Aset di folder public ikut terkirim ke pengunjung situs.

## Koleksi dan kode surat

Buka ikon album di menu bar untuk melihat progres dan petunjuk. Empat benda ditempatkan secara acak di empat aplikasi berbeda dari Finder, Photos, Music, Spotify, Games, Pet dan System Settings. Benda dapat diambil tanpa login, impor file, pembelian, atau menyelesaikan game.

Di bab terakhir aplikasi “?”, pilih “Cari di desktop”. Klik benda berkilau sampai keempatnya ditemukan. Pilih “Ke surat” lalu masukkan kode sesuai urutan album. Spasi boleh diabaikan. Setelah kunci terbuka, klik segel amplop.

| Urutan | Benda | Potongan |
| --- | --- | --- |
| 1 | Bulan | 02 |
| 2 | Bunga | 28 |
| 3 | Kerang | 05 |
| 4 | Semanggi | 07 |

Urutan dan angka diatur dalam `components/Collection.tsx`. Lokasi, progres, dan status surat disimpan di localStorage dengan nama `anniversary-collection-v1`. Progres terpisah dari cadangan Finder dan hanya berlaku di browser serta alamat situs yang sama. Jika penyimpanan ditolak, progres koleksi hanya tersedia selama halaman terbuka.

Untuk uji ulang dari awal, gunakan profil browser lain atau sesi privat baru. Penempatan acak dapat berbeda di perangkat penerima. Kunci surat merupakan bagian dari permainan. Isi situs statis dan kodenya tetap dapat dibaca dari berkas yang diterima pengunjung.

Wallpaper Lagoon digunakan untuk profil baru. Pilihan wallpaper yang sudah disimpan tetap dipakai. Untuk berganti, buka System Settings → Wallpaper → Lagoon.
