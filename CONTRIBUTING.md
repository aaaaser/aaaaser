# Panduan Kontribusi dan Standar Pesan Commit

Dokumen ini menjadi acuan standar penulisan pesan *commit* dan pengelolaan perubahan pada repository **aaaaser/aaaaser** agar riwayat pengembangan tetap rapi, mudah dibaca, dan konsisten dalam Bahasa Indonesia.

---

## 1. Format Standar Commit

Gunakan format berikut untuk setiap pesan *commit*:

```text
<kategori>: <deskripsi singkat huruf kecil bahasa indonesia>
```

### Aturan Penulisan
- Gunakan huruf kecil seluruhnya pada `<kategori>` dan awal `<deskripsi>`.
- Gunakan kalimat aktif yang singkat, jelas, dan langsung menjelaskan perubahan.
- Jangan akhiri judul *commit* dengan tanda titik (`.`).
- Pisahkan perubahan besar ke dalam beberapa *commit* logis sesuai fungsinya.

---

## 2. Daftar Kategori Resmi

| Kategori | Kegunaan | Contoh Pesan Commit |
| :--- | :--- | :--- |
| `fitur` | Penambahan fitur atau fungsionalitas baru | `fitur: tambahkan halaman manajemen artikel blog` |
| `perbaikan` | Perbaikan *bug*, *error*, atau perilaku yang tidak sesuai | `perbaikan: atasi error rendering gambar eksternal pada proyek` |
| `desain` | Perubahan tampilan UI, tata letak, warna, atau tipografi | `desain: perbaiki tampilan kartu proyek pada mode gelap` |
| `refaktor` | Perbaikan struktur kode tanpa mengubah perilaku utama | `refaktor: sederhanakan komponen form editor profil` |
| `dokumentasi` | Pembaruan `README.md`, panduan, atau komentar dokumentasi | `dokumentasi: perbarui profil dan struktur readme` |
| `hapus` | Penghapusan file, komponen, atau kode yang tidak terpakai | `hapus: bersihkan berkas contoh yang tidak digunakan` |
| `konfigurasi` | Perubahan konfigurasi build, environment, `.gitignore`, atau dependensi | `konfigurasi: rapikan aturan gitignore dan contoh variabel env` |
| `kinerja` | Peningkatan performa, efisiensi query, atau optimasi aset | `kinerja: optimalkan pemuatan gambar thumbnail artikel` |
| `keamanan` | Peningkatan keamanan, sanitasi input, atau pengelolaan autentikasi | `keamanan: tambahkan sanitasi html pada konten blog` |

---

## 3. Praktik Git yang Wajib Dipatuhi

- **Tidak membuat *commit* palsu atau kosong** (*empty commit*).
- **Tidak memanipulasi tanggal atau identitas *author*** pada riwayat *commit*.
- **Tidak melakukan *force push*** ke *branch* utama (`main`).
- **Tidak menyimpan file sensitif** seperti `.env`, `.env.local`, *token*, atau kredensial database ke dalam repository.
- Selalu jalankan pemeriksaan *build* dan *lint* (`npm run lint && npm run build`) sebelum mendorong perubahan kode aplikasi.
