# Rencana Selanjutnya (backlog)

Catatan untuk sesi berikutnya. Urutan = prioritas yang disarankan.

Status per 2026-12-08: **Pages CMS sudah aktif dan terverifikasi** (connect ke `main`, edit uji `0a53b09` live). `main` sudah live. Sisa pekerjaan: isi konten asli dari CMS.

## 1. Sinkronkan `development` dengan `main`

CMS commit langsung ke `main`, jadi `main` lebih maju dari `development` untuk file konten:

- `main` = `0a53b09` (CMS), `development` = `65775f7` (docs).
- `content/games/stardew-valley.json` di `development` masih `genre: "Simulation"`, sementara live sudah `"Simulation RPG"`.
- Tanpa sinkronisasi, dev server lokal menampilkan konten yang berbeda dari produksi.

```bash
git switch development
git merge origin/main     # tidak konflik: development tidak menyentuh file konten
```

## 2. Konten game asli channel — dikerjakan dari CMS

Input langsung lewat panel CMS, bukan edit JSON manual (Pages CMS sudah terbukti bisa commit → deploy). Per game isi: `title`, `description`, `genre`, `platforms`, `releaseYear`, `developer`, `downloadUrl`, `featured`, plus opsional `longDescription`, `highlights[]`, `channelVideos[]`.

- Nama file dibuat otomatis dari `title` (`{primary}.json`) — **slug = nama file**, jadi judul yang diketik menentukan URL (`#/game/<slug>`).
- **Rename lewat CMS = URL berubah**, link lama mati. Hati-hati mengedit `title` game yang sudah dibagikan.
- `genre` masih teks bebas: pakai ejaan yang sama dengan genre lain, kalau tidak filter katalog dapat kategori baru (sudah terjadi: `Simulation RPG`).
- Belum ada field `price` — harga sudah sengaja dihapus. Jangan ditambahkan lagi tanpa mengubah tipe dan komponen.
- Setelah data asli masuk, perbarui screenshot di `docs/` (katalog & detail, desktop + mobile).

## 3. Sisa kecil

- **Perbarui catatan genre di `.pages.yml`** — deskripsi field `genre` masih menyebut `Platformer, Metroidvania, Visual Novel, Simulation`, padahal sekarang ada `Simulation RPG`. Catatan basi ini menyesatkan editor CMS.
- Pindahkan `genre` jadi `select` setelah daftar genre final (hindari salah ketik filter).
- **#12 audit** `overscroll-behavior: contain` pada panel sticky — hanya kalau panel diberi konten ber-scroll (`GameDetailPage.tsx`).
- **Test otomatis** (Vitest belum dipasang): minimal untuk `games.ts` (slug dari nama file, filter) dan `hash-route.ts` (parse/encode).
- **Branch protection** `main` (Settings → Branches): wajib PR + status check `build` sebelum merge. **Jangan aktifkan sebelum CMS dipindah ke alur PR** — branch protection akan memblokir commit langsung CMS ke `main`.
- Hapus 4 game contoh (`content/games/*.json`) setelah konten asli siap, supaya katalog tidak menampilkan entri palsu.

## 4. Opsional / nanti

- **Gambar cover game** — belum ada. Simpan di `public/`, cantumkan `width`/`height`, dan tambah field `image` di `.pages.yml`.
- **Custom domain**: tambah `public/CNAME` + set DNS, lalu ubah `og:image`/`og:url` ke domain baru.
- **Analytics** ringan (mis. umami/Plausible) kalau diperlukan.
- Halaman daftar video channel per game (data `channelVideos` sudah ada di tipe).

## Cara mulai sesi berikutnya

```bash
git switch development
git merge origin/main      # CMS commit langsung ke main — wajib disinkronkan
git pull origin development
npm ci
npm run dev
```

Catatan Windows: `npm` bisa diblokir execution policy — pakai `npm.cmd run dev` (lihat [01-setup.md](./01-setup.md#catatan-windows--powershell)).

Kerjakan di `development`; rilis ke `main` hanya saat sudah oke (lihat [08-alur-git.md](./08-alur-git.md)).

Catatan: Pages CMS ter-connect ke `main`. Setiap edit CMS langsung tayang dan membuat `main` maju dari `development`, jadi pull/merge `main` ke branch kerja sebelum mulai.

## Perangkap yang sudah ditemukan (jangan diulang)

- **Jangan edit file konten dengan `Get-Content`/`Set-Content` polos di PowerShell 5.1** — membaca UTF-8 sebagai ANSI dan merusak em dash. Pakai Node (`readFileSync(..., 'utf8')`) atau tool edit file.
- **Jangan menambah field `slug` manual** — loader menurunkannya dari nama file; field manual hanya menciptakan sumber ketidaksinkronan.
- **Jangan mengandalkan file konten lokal sebagai cermin produksi** — CMS menulis langsung ke `main`. `development` bisa tertinggal.
- Heredoc `<<'EOF'` tidak jalan di PowerShell; tulis pesan commit ke file lalu `git commit -F <file>`.
