# Deploy & Rencana CMS

## GitHub Pages

Workflow sudah disiapkan di `.github/workflows/deploy.yml` dan berjalan otomatis saat push ke `main`.

Langkah sekali di GitHub:

1. Push repo ke GitHub.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push berikutnya akan build dan deploy otomatis.

`vite.config.ts` memakai `base: './'`, jadi aset tetap benar baik di `https://user.github.io/nama-repo/` maupun di custom domain. Tidak perlu mengubah `base` manual.

Verifikasi lokal sebelum push:

```bash
npm run build
npm run preview
```

## Rencana CMS

Konten sudah dipisah ke `content/games/*.json`, jadi CMS bisa dipasang tanpa menyentuh komponen React.

Alur yang direncanakan:

```
CMS (edit JSON) → commit ke GitHub → GitHub Actions build → Pages
```

Pilihan CMS untuk GitHub Pages (statis, tanpa server):

| Opsi | Kelebihan | Kekurangan |
| --- | --- | --- |
| **Pages CMS** | Tidak perlu OAuth proxy sendiri | Layanan pihak ketiga |
| **Sveltia CMS** | Cepat, config mirip Decap | Butuh OAuth worker (mis. Cloudflare) |
| **Decap CMS** | Paling banyak referensi | Butuh OAuth proxy, lebih lambat |

Langkah saat mulai integrasi:

1. Definisikan koleksi `games` yang menunjuk ke `content/games` dengan field sesuai tipe `Game`.
2. Pasang jalur autentikasi sesuai CMS yang dipilih.

Pages CMS **tidak** butuh `public/admin/index.html` atau `config.yml` — cukup satu `.pages.yml` di root repo, di luar build Vite.

## Pages CMS

Dipilih **Pages CMS** karena login langsung dengan GitHub — tanpa OAuth proxy/worker seperti Decap atau Sveltia.

Status: **aktif dan terverifikasi (2026-12-08)**. Repo ter-connect ke branch `main`; edit uji (`genre` Stardew Valley → `Simulation RPG`) tersimpan sebagai commit `0a53b09` dan langsung live lewat workflow run `48036403408`.

Langkah di dashboard (sudah dilakukan):

1. Buka <https://app.pagescms.org>, login dengan GitHub.
2. **Connect repository** → pilih `mPadri/haskelip-catalog`, branch `main`.
3. Panel **Game** langsung muncul. Tambah/edit game dari situ; setiap save = commit ke repo → GitHub Actions → Pages.
4. Kembali ke menu **Configuration** untuk mengedit `.pages.yml` dengan validasi.

Konsekuensi yang perlu diingat:

- **Commit CMS langsung ke `main` = langsung tayang.** Tidak ada review. Jangan aktifkan branch protection wajib-PR kecuali CMS ikut dipindah ke alur PR, karena proteksi akan memblokir commit CMS.
- Pages CMS menulis JSON dengan formatnya sendiri (array dipecah multi-baris, tanpa newline di akhir file), jadi diff bisa tampak lebih besar dari perubahan sebenarnya.
- Setiap commit CMS membuat `main` maju dari `development`; sinkronkan dengan `git merge origin/main` di branch kerja.

Koleksi `games` di `.pages.yml`:

| Field | Tipe | Catatan |
| --- | --- | --- |
| `title` | string | Nama file diturunkan dari sini (`{primary}.json`) |
| `description` | text | Dipotong 3 baris di kartu |
| `genre` | string | Bebas, dengan catatan genre yang sudah dipakai |
| `platforms` | select (multiple) | `PC`, `Switch`, `PlayStation`, `Xbox`, `Mobile` |
| `releaseYear` | number | 1970–2100 |
| `postedAt` | date | `YYYY-MM-DD`; dasar urutan "game terbaru" di beranda. Kosong = dianggap paling lama |
| `developer` | string | |
| `downloads` | object (list) | Minimal 1; tiap item `label` (teks tombol) + `url` (wajib `http(s)://`) |
| `featured` | boolean | Badge "Unggulan" |
| `longDescription` | text | Fallback ke `description` jika kosong |
| `highlights` | string (list, maks 6) | Bagian "Yang bikin menarik" |
| `channelVideos` | object (list) | `title` + `url` |

**Tidak ada field `slug`.** Slug diturunkan dari nama file oleh loader, dan nama file dibuat dari `title` lewat `filename: '{primary}.json'`. Ini mencegah error slug-mismatch yang dulu bisa terjadi saat file di-rename.

Batasan:

- Genre masih `string`, bukan `select`, supaya genre baru bisa ditambah tanpa mengedit `.pages.yml`. Konsekuensinya salah ketik genre akan membuat filter baru — cek ejaan sebelum simpan.
- Rename entry lewat CMS = mengubah URL game. Link lama jadi mati.
- Tambah opsi platform baru harus lewat **Configuration** di dashboard.

## Batasan yang perlu diingat

- Situs sepenuhnya statis: tidak ada form submission, tidak ada database, tidak ada API.
- Gambar cover belum ada. Jika ditambahkan, simpan di `public/` dan cantumkan `width`/`height` eksplisit agar tidak ada CLS.
