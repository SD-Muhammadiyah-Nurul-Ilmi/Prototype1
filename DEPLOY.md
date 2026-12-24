# Panduan Deploy Website SD Muhammadiyah Nurul Ilmi

Panduan ini mengasumsikan WordPress dipasang di document root domain dan React dilayani pada domain yang sama. Backend menargetkan PHP 8.3 dan WordPress 6.8.

## 1. Backup sebelum deploy

1. Di panel hosting/phpMyAdmin, ekspor seluruh database WordPress ke berkas SQL. Jangan hanya mengekspor tabel plugin.
2. Unduh salinan file website yang akan terdampak, terutama `wp-content/`, `index.php`, `index.html` (jika sudah ada), dan `.htaccess`.
3. Pastikan backup database dan file dapat diakses hanya oleh pengelola berwenang. Data pendaftar PPDB berisi data anak.

Lakukan uji coba terlebih dahulu di staging bila tersedia. Jangan memakai data anak sungguhan untuk pengujian formulir.

## 2. Pasang plugin WordPress

1. Gunakan ZIP [sdmni-api.zip](./wordpress-plugin/sdmni-api.zip) yang disertakan pada repo.
2. Di WordPress Admin, buka **Plugins → Add New Plugin → Upload Plugin**, pilih ZIP, lalu aktifkan plugin.
3. Saat aktivasi plugin membuat tabel berprefix WordPress (`*_sdmni_records`, `*_sdmni_registrations`, `*_sdmni_messages`, `*_sdmni_rate_limits`), role pengelola, capability, dan data awal yang belum ada. Aktivasi tidak membuat akun demo dan tidak menimpa record lama.
4. Dengan akun Administrator WordPress yang sudah ada, buka **Users → Add New** dan buat akun pengelola pertama dengan role `super_admin`. Gunakan kata sandi kuat dan unik. Akun Administrator WordPress bawaan tetap terpisah dari akun pengelola website; API plugin tidak mengizinkannya mengelola pengguna.
5. Setelah akun `super_admin` dapat login, buat akun `admin_konten` dan `panitia_ppdb` melalui panel website sesuai kebutuhan.

Menonaktifkan plugin tidak menghapus tabel atau data. Jangan menghapus tabel plugin secara manual saat menonaktifkan plugin.

## 3. Build frontend untuk backend

`VITE_API_URL` harus memakai path relatif same-origin, bukan alamat API terpisah:

```text
/wp-json/sdmni/v1
```

Dari PowerShell pada root repo, jalankan:

```powershell
npm ci
$env:VITE_API_URL = '/wp-json/sdmni/v1'
npm run build
Remove-Item Env:VITE_API_URL
```

Build siap deploy berada di folder `dist/`; unggah isi folder tersebut, termasuk `index.html` dan `assets/`. File `.env` lokal repo sengaja tetap kosong untuk mempertahankan mode simulasi saat pengembangan lokal. Jangan mengunggah build yang dibuat dengan `VITE_API_URL` kosong ke hosting backend.

## 4. Unggah React dan siapkan `.htaccess`

Unggah isi `dist/` ke document root WordPress melalui SFTP atau File Manager. Jangan menimpa `index.php`, `wp-config.php`, `wp-admin/`, `wp-includes/`, atau `wp-content/`. React menggunakan `index.html`; WordPress tetap menjadi backend untuk `/wp-json/` dan admin untuk `/wp-admin/`.

Jika document root sudah memiliki `.htaccess`, unduh salinannya dahulu. Tambahkan aturan berikut **sebelum** blok `# BEGIN WordPress`; jangan mengganti atau menghapus blok aturan WordPress yang sudah ada:

```apache
<IfModule mod_rewrite.c>
RewriteEngine On

# Root domain menampilkan aplikasi React.
RewriteRule ^$ index.html [L]

# Jalur WordPress harus terus diproses oleh aturan WordPress di bawah ini.
RewriteCond %{REQUEST_URI} !^/(wp-admin|wp-json|wp-content|wp-includes)(/|$) [NC]
RewriteCond %{REQUEST_URI} !^/(wp-login\.php|xmlrpc\.php|wp-cron\.php|wp-comments-post\.php)$ [NC]

# File/folder fisik tetap dilayani apa adanya; rute React lainnya memakai SPA entry point.
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
</IfModule>
```

Aturan ini memetakan rute frontend seperti `/berita/contoh` ke React, sementara rute WordPress tetap melewati rewrite WordPress yang sudah ada. Pastikan Apache mengaktifkan `mod_rewrite` dan mengizinkan `.htaccess` (`AllowOverride`). Pada Nginx, `.htaccess` tidak dibaca; minta administrator hosting menerapkan pengecualian `/wp-admin` dan `/wp-json` serta fallback SPA yang setara. Jika WordPress dipasang di subdirektori, sesuaikan semua path dengan document root sebenarnya.

## 5. Pemeriksaan setelah deploy

Lakukan pemeriksaan ini di staging, memakai akun dan data pengujian:

- Buka halaman utama dan rute React langsung melalui URL, lalu muat ulang halaman.
- Pastikan `/wp-admin/` tetap terbuka dan `GET /wp-json/sdmni/v1/sekolah/profil` serta `GET /wp-json/sdmni/v1/ppdb/info` merespons.
- Login melalui frontend; periksa di tab Network bahwa browser mengirim cookie dan request terautentikasi membawa `X-WP-Nonce`. Muat ulang halaman dan pastikan sesi dipulihkan melalui `GET /auth/session`.
- Pastikan tidak ada token atau nonce di `localStorage`.
- Uji upload JPG/PNG/WebP sampai 2 MB dan pastikan file masuk ke Media Library. Uji SVG, tipe lain, serta file lebih dari 2 MB dan pastikan ditolak.
- Kirim pendaftaran dan pesan kontak uji. Pastikan endpoint publik hanya mengembalikan konfirmasi/kode pendaftaran, sedangkan daftar dan perubahan data hanya dapat diakses role yang sesuai.
- Pastikan `.env` kosong tetap menjalankan mode simulasi lokal dan menampilkan login demo.

Jika REST API mengembalikan 404, periksa permalink WordPress, `.htaccess`, dan apakah hosting menjalankan Apache atau Nginx. Jika request terautentikasi ditolak, pastikan frontend dan WordPress memakai HTTPS serta domain yang sama agar cookie dapat dikirim.

## 6. Backup berkala dan pemulihan

- Buat backup lengkap database dan file website sebelum setiap pembaruan plugin/build, lalu uji pemulihan backup di staging secara berkala.
- Simpan sekurangnya satu salinan backup di lokasi terpisah dan batasi aksesnya. Ekspor database dapat berisi data anak, data kontak, serta akun pengguna.
- Sertakan `wp-content/uploads/` karena gambar plugin berada di Media Library. Sertakan file plugin dan konfigurasi hosting yang diperlukan, tetapi lindungi `wp-config.php` dan jangan menyebarkan kredensialnya.
- Untuk pemulihan, kembalikan database dan file dari titik backup yang sama agar record dan lampiran tetap cocok. Mengaktifkan ulang plugin tidak menghapus data yang telah tersimpan.
