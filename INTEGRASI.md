# Panduan Integrasi Backend — SD Muhammadiyah Nurul Ilmi Karangdowo

Seluruh pengambilan data, penyimpanan data, login, dan CRUD panel admin dipusatkan di folder `src/services/`.

## 1. Konfigurasi URL API

Atur variabel lingkungan pada file `.env` (salin dari `.env.example`):

```env
VITE_API_URL=/wp-json/sdmni/v1
```

- Jika `VITE_API_URL` **kosong**: frontend berjalan dalam **mode simulasi**, membaca & menulis data ke `localStorage` melalui `src/services/storageClient.js` (dengan data awal dari `src/data/`). Perubahan di panel admin langsung tampil pada halaman publik.
- Jika `VITE_API_URL` **diisi**: fungsi di `src/services/` beralih memanggil `apiRequest()` ke endpoint REST backend.

Dalam mode backend, autentikasi memakai cookie WordPress dan header `X-WP-Nonce`. Cookie dikirim otomatis oleh browser; nonce hanya disimpan sementara di memori frontend dan tidak disimpan di `localStorage`. Tombol login demo hanya tampil saat `VITE_API_URL` kosong.

---

## 2. Login, Sesi, dan Hak Akses (RBAC)

### Endpoint Autentikasi (`src/services/authService.js`)

| Fungsi | Metode & Endpoint | Keterangan |
| --- | --- | --- |
| `loginWithCredentials({ email, password })` | `POST /auth/login` | Login WordPress; mengembalikan sesi pengguna & nonce REST |
| *(pemulihan sesi)* | `GET /auth/session` | Memulihkan sesi cookie dan nonce setelah halaman dimuat ulang |
| `loginDemoByRole(role)` | *(simulasi saja)* | Hapus saat produksi |
| `logoutSession()` | `POST /auth/logout` | Mengakhiri sesi cookie WordPress |
| `getUsers()` | `GET /pengguna` | Khusus `super_admin` |
| `createUser(payload)` | `POST /pengguna` | Khusus `super_admin` |
| `updateUser(id, payload)` | `PUT /pengguna/:id` | Khusus `super_admin` |
| `deleteUser(id)` | `DELETE /pengguna/:id` | Khusus `super_admin` |

**Respons sukses `POST /auth/login` dan `GET /auth/session`:**
```json
{
  "id": "12",
  "nama": "Nama Pengelola",
  "email": "admin@sdmuhnuril.sch.id",
  "role": "super_admin",
  "roleLabel": "Super Admin",
  "nonce": "nonce-wp-rest"
}
```

Nonce dikirim pada request berikutnya melalui header `X-WP-Nonce`; tidak ada bearer token atau token autentikasi di `localStorage`. Endpoint `GET /auth/session` hanya membaca cookie login yang valid dan mengembalikan sesi/noncenya.

### Matriks Hak Akses per Role (`src/utils/permissions.js`)

| Menu / Rute | `super_admin` | `admin_konten` | `panitia_ppdb` |
| --- | :---: | :---: | :---: |
| Dashboard (`/admin`) | Ya | Ya | Ya |
| Profil Sekolah (`/admin/profil`) | Ya | Ya | — |
| Berita (`/admin/berita`) | Ya | Ya | — |
| Guru & Staf (`/admin/guru-staf`) | Ya | Ya | — |
| Fasilitas (`/admin/fasilitas`) | Ya | Ya | — |
| Program (`/admin/program`) | Ya | Ya | — |
| Ekstrakurikuler (`/admin/ekstrakurikuler`) | Ya | Ya | — |
| Prestasi (`/admin/prestasi`) | Ya | Ya | — |
| Galeri (`/admin/galeri`) | Ya | Ya | — |
| Unduhan (`/admin/unduhan`) | Ya | Ya | — |
| Pesan Masuk (`/admin/pesan`) | Ya | Ya | — |
| Info PPDB (`/admin/ppdb`) | Ya | — | Ya |
| Data Pendaftar (`/admin/pendaftar`) | Ya | — | Ya |
| Pengguna (`/admin/pengguna`) | Ya | — | — |
| Pengaturan Situs (`/admin/pengaturan`) | Ya | — | — |

Menu di luar hak akses disembunyikan di sidebar, dan akses URL langsung diblokir oleh `RequirePermission` (`src/components/ProtectedRoute.jsx`).

### Akun Demo Bawaan
- Hanya untuk mode simulasi frontend; plugin tidak membuat atau menyertakan akun demo.
- `superadmin@sdmuhnuril.demo` (`super_admin`)
- `konten@sdmuhnuril.demo` (`admin_konten`)
- `ppdb@sdmuhnuril.demo` (`panitia_ppdb`)

---

## 3. Penyimpanan Sementara (`localStorage`)

Seluruh kunci didefinisikan di `src/services/storageClient.js`:

| Key `localStorage` | Service | Endpoint API |
| --- | --- | --- |
| `sdmni_school_profile_v1` | `schoolService.js` | `GET /sekolah/profil`, `PUT /sekolah/profil` |
| `sdmni_teachers_v1` | `schoolService.js` | `GET/POST /guru-staf`, `PUT/DELETE /guru-staf/:id` |
| `sdmni_facilities_v1` | `schoolService.js` | `GET/POST /fasilitas`, `PUT/DELETE /fasilitas/:id` |
| `sdmni_programs_v1` | `academicService.js` | `GET/POST /program`, `PUT/DELETE /program/:id` |
| `sdmni_extracurriculars_v1` | `academicService.js` | `GET/POST /ekstrakurikuler`, `PUT/DELETE /ekstrakurikuler/:id` |
| `sdmni_achievements_v1` | `academicService.js` | `GET/POST /prestasi`, `PUT/DELETE /prestasi/:id` |
| `sdmni_news_v1` | `contentService.js` | `GET/POST /berita`, `GET /berita/:slug`, `PUT/DELETE /berita/:id` |
| `sdmni_gallery_v1` | `contentService.js` | `GET/POST /galeri`, `PUT/DELETE /galeri/:id` |
| `sdmni_downloads_v1` | `contentService.js` | `GET/POST /unduhan`, `PUT/DELETE /unduhan/:id` |
| `sdmni_ppdb_info_v1` | `ppdbService.js` | `GET /ppdb/info`, `PUT /ppdb/info` |
| `sdmni_ppdb_registrations_v1` | `ppdbService.js` | `GET/POST /ppdb/pendaftaran`, `PUT/DELETE /ppdb/pendaftaran/:id` |
| `sdmni_contact_messages_v1` | `contactService.js` | `GET/POST /kontak/pesan`, `PATCH/DELETE /kontak/pesan/:id` |
| `sdmni_users_v1` | `authService.js` | `GET/POST /pengguna`, `PUT/DELETE /pengguna/:id` |
| `sdmni_auth_session_v1` | `authService.js` | Simulasi lokal saja; sesi backend berada di cookie WordPress |

Setiap penyimpanan di `writeStorage()` memicu event `sdmni:data-updated` sehingga komponen global (Header logo, Footer, tombol WhatsApp melayang) langsung sinkron tanpa perlu refresh.

---

## 4. Upload Foto & Logo

Saat mode simulasi, komponen `src/components/admin/ImageInput.jsx` mengonversi gambar lokal ke **Data URL** (diresize ke WebP untuk menghemat kuota `localStorage`) atau menerima URL gambar eksternal (`https://...`).

Saat backend aktif, `ImageInput` mengirim file langsung ke `POST /upload` menggunakan `multipart/form-data` dengan field `file`. Format JPG/PNG/WebP dibatasi maksimal 2 MB. Plugin menyimpan file di Media Library dan frontend menyimpan URL permanennya ke field `logo`, `foto`, atau `gambar`.

---

## 5. Bentuk Data JSON Utama

### `GET / PUT /sekolah/profil`
```json
{
  "nama": "SD Muhammadiyah Nurul Ilmi",
  "namaSingkat": "SD Muh Nurul Ilmi",
  "kecamatan": "Karangdowo, Klaten",
  "logo": "https://.../logo.png atau null",
  "taglineHero": "Tumbuh Islami, Raih Prestasi",
  "deskripsiHero": "Sekolah dasar Islami di Karangdowo, Klaten, tempat anak belajar, berkarya, dan berakhlak baik.",
  "npsn": "69859370",
  "status": "Swasta",
  "akreditasi": "B",
  "tahunBerdiri": 2014,
  "alamat": "Kali Tengan 001/001, Karangdowo, Karangdowo, Klaten",
  "email": "sdmuhammadiyahnuril@gmail.com",
  "whatsapp": "6281234567890",
  "telepon": "",
  "jamOperasional": "",
  "koordinatPeta": "",
  "urlPetaEmbed": "https://www.google.com/maps/embed?...",
  "sosialMedia": {
    "instagram": "sdmuhnuril",
    "tiktok": "sdmuhnuril",
    "youtube": "sdmuhnuril",
    "facebook": "Muh Nurul Ilmi"
  },
  "profil": {
    "sambutanKepalaSekolah": {
      "nama": "",
      "jabatan": "Kepala Sekolah",
      "foto": null,
      "pesan": ""
    },
    "sejarah": "",
    "visi": "",
    "misi": [],
    "tujuan": [],
    "nilaiSekolah": [
      { "judul": "Islami", "keterangan": "" }
    ]
  }
}
```

### `GET / PUT /ppdb/info`
```json
{
  "tahunAjaran": "2027/2028",
  "statusPendaftaran": "Dibuka",
  "kuota": "30 Siswa",
  "biayaPendaftaran": "",
  "jadwalPenting": [
    { "tahap": "Pendaftaran Gelombang 1", "tanggal": "1 Jan - 31 Mar 2027" }
  ],
  "persyaratan": ["Fotokopi Akta Kelahiran", "Fotokopi KK"],
  "alurPendaftaran": [
    { "langkah": 1, "judul": "Isi Formulir", "deskripsi": "Lengkapi data online" }
  ],
  "kontakPanitia": {
    "nama": "",
    "whatsapp": "",
    "email": "sdmuhammadiyahnuril@gmail.com"
  }
}
```

### Field Tambahan di Data Publik
Jika suatu field bernilai `""`, `null`, atau `[]`, halaman publik **tidak** menampilkan `[BELUM DIISI]`, melainkan menyembunyikan bagian opsional tersebut atau menampilkan `"Segera hadir"`.

---

## 6. Field Formulir Publik

### A. Formulir PPDB / SPMB (`POST /ppdb/pendaftaran`)

| Field (`name`) | Tipe | Wajib | Validasi Browser |
| --- | --- | --- | --- |
| `namaCalonSiswa` | `string` | Ya | Min. 3 karakter |
| `jenisKelamin` | `string` | Ya | `"Laki-laki"` / `"Perempuan"` |
| `tempatLahir` | `string` | Ya | Tidak kosong |
| `tanggalLahir` | `string` | Ya | `YYYY-MM-DD` |
| `asalTkRa` | `string` | Tidak | Teks bebas |
| `namaOrangTua` | `string` | Ya | Tidak kosong |
| `nomorTelepon` | `string` | Ya | 9–15 digit angka |
| `email` | `string` | Tidak | Format email valid jika diisi |
| `alamat` | `string` | Ya | Min. 10 karakter |
| `catatan` | `string` | Tidak | Teks bebas |
| `setujuDataBenar` | `boolean` | Ya | Harus `true` |

Saat backend menyimpan data, tambahkan: `id`, `kodePendaftaran`, `status` (`"Baru"` | `"Diverifikasi"` | `"Diterima"` | `"Ditolak"`), dan `tanggalDaftar`.

Respons publik hanya memuat `sukses`, `kodePendaftaran`, dan `pesan`; data pribadi anak tidak dikirim kembali oleh endpoint publik. Data pendaftar hanya dapat dibaca atau dikelola oleh role yang berwenang.

### B. Formulir Kontak (`POST /kontak/pesan`)

| Field (`name`) | Tipe | Wajib | Validasi Browser |
| --- | --- | --- | --- |
| `nama` | `string` | Ya | Min. 2 karakter |
| `email` | `string` | Ya | Format email valid |
| `nomorTelepon` | `string` | Tidak | 9–15 digit angka jika diisi |
| `subjek` | `string` | Ya | Tidak kosong |
| `pesan` | `string` | Ya | Min. 10 karakter |

Saat backend menyimpan data, tambahkan: `id`, `dibaca` (`boolean`), dan `tanggalKirim`.

---

## 7. Autentikasi REST WordPress

Frontend memakai cookie login WordPress dan mengirim `X-WP-Nonce` pada request yang terautentikasi. Nonce berada di memori saja. Sesudah halaman dimuat ulang, `GET /auth/session` memvalidasi cookie pengelola dan memberikan nonce baru; endpoint ini hanya membaca sesi dan tidak menerima perubahan data. Tidak ada header `Authorization` atau token autentikasi di `localStorage`.
