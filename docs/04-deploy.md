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

1. Tambah `public/admin/index.html` dan `public/admin/config.yml`.
2. Definisikan koleksi `games` yang menunjuk ke `content/games` dengan field sesuai tipe `Game`.
3. Pasang jalur autentikasi sesuai CMS yang dipilih.

## Batasan yang perlu diingat

- Situs sepenuhnya statis: tidak ada form submission, tidak ada database, tidak ada API.
- Gambar cover belum ada. Jika ditambahkan, simpan di `public/` dan cantumkan `width`/`height` eksplisit agar tidak ada CLS.
