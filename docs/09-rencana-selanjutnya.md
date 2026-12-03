# Rencana Selanjutnya (backlog)

Catatan untuk sesi berikutnya. Urutan = prioritas yang disarankan.

## 1. Konten game asli channel — prioritas utama

Situs masih memakai 4 game contoh (`content/games/*.json`). Ganti dengan game yang benar-benar pernah dibahas di channel.

- Butuh input user per game: `title`, `slug` (= nama file), `description`, `longDescription`, `highlights[]`, `genre`, `platforms[]`, `releaseYear`, `developer`, `price`, `featured`, `downloadUrl`, opsional `channelVideos[]`.
- Aturan loader: `slug` **harus** sama dengan nama file (validasi di `src/features/game-catalog/lib/games.ts`).
- Setelah ganti data, perbarui screenshot di `docs/` (katalog & detail, desktop + mobile).

## 2. CMS untuk update konten — setelah konten stabil

Pilihan: Decap CMS / Sveltia CMS / Pages CMS, semuanya bisa baca `content/games/*.json`.

- Butuh auth (GitHub OAuth) — ini yang paling banyak makan waktu.
- Struktur konten sudah siap, jadi CMS tinggal menambahkan config + admin route.

## 3. Sisa kecil

- **#12 audit** `overscroll-behavior: contain` pada panel sticky — hanya kalau panel diberi konten ber-scroll (`GameDetailPage.tsx`).
- **Test otomatis** (Vitest belum dipasang): minimal untuk `games.ts` (validasi slug, filter) dan `hash-route.ts` (parse/encode).
- **Branch protection** `main` (Settings → Branches): wajib PR + status check `build` sebelum merge.

## 4. Opsional / nanti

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
