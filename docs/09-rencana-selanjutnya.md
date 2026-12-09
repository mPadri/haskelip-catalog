# Rencana Selanjutnya (backlog)

Catatan untuk sesi berikutnya. Urutan = prioritas yang disarankan.

Status per 2026-12-09: **Beranda 6 terbaru + halaman daftar berpaginasi sudah selesai** (lihat `03-progres.md`). Pages CMS aktif; konten game asli **diisi sendiri oleh pemilik** lewat CMS.

## 1. ~~Implementasi beranda 6 game terbaru + halaman daftar berpaginasi~~ — selesai

Sudah dikerjakan: field `postedAt`, beranda 6 kartu terbaru + link "Lihat semua game", halaman `#/games` dengan filter + pagination 9 per halaman (`?page=`), komponen `GameGrid`/`Pagination`, dan `gamesByPostedAt`. Rencana aslinya di [10-beranda-terbaru-dan-pagination.md](./10-beranda-terbaru-dan-pagination.md).

## 2. Konten game asli channel — dikerjakan dari CMS (milik pemilik)

Input langsung lewat panel CMS, bukan edit JSON manual (Pages CMS sudah terbukti bisa commit → deploy). Per game isi: `title`, `description`, `genre`, `platforms`, `releaseYear`, `developer`, `downloads[]` (minimal satu, tiap item `label` + `url`), `featured`, plus opsional `longDescription`, `highlights[]`, `channelVideos[]`.

- Nama file dibuat otomatis dari `title` (`{primary}.json`) — **slug = nama file**, jadi judul yang diketik menentukan URL (`#/game/<slug>`).
- **Rename lewat CMS = URL berubah**, link lama mati. Hati-hati mengedit `title` game yang sudah dibagikan.
- `genre` masih teks bebas: pakai ejaan yang sama dengan genre lain, kalau tidak filter katalog dapat kategori baru (sudah terjadi: `Simulation RPG`).
- Belum ada field `price` — harga sudah sengaja dihapus. Jangan ditambahkan lagi tanpa mengubah tipe dan komponen.
- Setelah data asli masuk, perbarui screenshot di `docs/` (katalog & detail, desktop + mobile).

## 3. Sisa kecil

- Pindahkan `genre` jadi `select` setelah daftar genre final (hindari salah ketik filter). Catatan genre di `.pages.yml` sudah disamakan (`Simulation RPG`), tapi masih perlu dirawat setiap kali genre baru muncul.
- **#12 audit** `overscroll-behavior: contain` pada panel sticky — hanya kalau panel diberi konten ber-scroll (`GameDetailPage.tsx`).
- **Test otomatis** (Vitest belum dipasang): minimal untuk `games.ts` (slug dari nama file, filter), `pagination.ts` (clamp/paginate), dan `hash-route.ts` (parse/encode/hashHref).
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
