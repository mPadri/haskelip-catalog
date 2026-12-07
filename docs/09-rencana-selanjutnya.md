# Rencana Selanjutnya (backlog)

Catatan untuk sesi berikutnya. Urutan = prioritas yang disarankan.

## 1. Aktifkan Pages CMS — langkah manual, 5 menit

`.pages.yml` sudah ada di repo dan sudah memetakan semua field `Game`. Yang tersisa hanya di dashboard:

1. <https://app.pagescms.org> → login GitHub.
2. **Connect repository** → `mPadri/haskelip-catalog`, branch `main`.
3. Cek panel **Game** muncul dan keempat entri terbaca (4 game contoh).
4. Uji satu edit kecil → save → pastikan commit masuk dan Actions deploy jalan.
5. Setelah itu baru isi konten asli (lihat #2).

Detail di [04-deploy.md](./04-deploy.md#pages-cms). Kalau butuh mengubah opsi platform atau pemeriksaan tambahan, edit `.pages.yml` lewat menu **Configuration** (ada validasi).

## 2. Konten game asli channel — dikerjakan dari CMS

Input langsung lewat panel CMS, bukan edit JSON manual. Per game isi: `title`, `description`, `genre`, `platforms`, `releaseYear`, `developer`, `downloadUrl`, `featured`, plus opsional `longDescription`, `highlights[]`, `channelVideos[]`.

- Nama file dibuat otomatis dari `title` (`{primary}.json`) — **slug = nama file**, jadi judul yang diketik menentukan URL.
- `genre` masih teks bebas: pakai ejaan yang sama dengan genre lain, kalau tidak filter katalog dapat kategori baru.
- Setelah data asli masuk, perbarui screenshot di `docs/` (katalog & detail, desktop + mobile).

## 3. Sisa kecil

- Pindahkan `genre` jadi `select` setelah daftar genre final (hindari salah ketik filter).
- **#12 audit** `overscroll-behavior: contain` pada panel sticky — hanya kalau panel diberi konten ber-scroll (`GameDetailPage.tsx`).
- **Test otomatis** (Vitest belum dipasang): minimal untuk `games.ts` (slug dari nama file, filter) dan `hash-route.ts` (parse/encode).
- **Branch protection** `main` (Settings → Branches): wajib PR + status check `build` sebelum merge. Relevan karena CMS commit langsung ke `main`.

## 4. Opsional / nanti

- **Gambar cover game** — belum ada. Simpan di `public/`, cantumkan `width`/`height`, dan tambah field `image` di `.pages.yml`.
- **Custom domain**: tambah `public/CNAME` + set DNS, lalu ubah `og:image`/`og:url` ke domain baru.
- **Analytics** ringan (mis. umami/Plausible) kalau diperlukan.
- Halaman daftar video channel per game (data `channelVideos` sudah ada di tipe).

## Cara mulai sesi berikutnya

```bash
git switch development
git pull origin development
npm ci
npm run dev
```

Kerjakan di `development`; rilis ke `main` hanya saat sudah oke (lihat [08-alur-git.md](./08-alur-git.md)).

Catatan: Pages CMS di atas membaca branch yang dipilih saat connect. Kalau mau konten diedit di `development` dulu, connect dengan branch itu, lalu merge ke `main` untuk rilis.
