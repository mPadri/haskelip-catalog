# Log Progres

Catatan kronologis. Entri terbaru di atas.

---

## 2026-12-28 — Pencarian judul di halaman `#/games`

**Fitur**: kotak cari di panel filter `GameListPage`, mencocokkan **judul game saja** (case-insensitive, substring, spasi di-trim). Query tersimpan di URL sebagai `?q=`, jadi bisa di-bookmark/di-share dan bertahan saat reload; setiap perubahan query mereset `page`.

- `lib/search.ts` baru: `matchesTitle(title, query)`; 5 unit test.
- `hash-route.ts`: `replaceHashParams()` — memakai `history.replaceState` + dispatch `hashchange` supaya ketikan tidak membanjiri history; 2 unit test. Logika update param dibagi dengan `setHashParams`.
- `GameListPage.tsx`: input `type="search"` terkontrol langsung dari URL (tanpa state/effect lokal — menghindari warning `set-state-in-effect`), ikut filter genre/platform, pagination tetap membawa `q`, empty state khusus saat query tidak cocok.
- `App.tsx`: efek scroll/fokus dilewati saat pengguna sedang mengetik (`activeElement` input/textarea), supaya mengetik dari `?page=2` tidak merebut fokus ke `main`.
- Tidak ada perubahan `.pages.yml` atau dependency baru.

**Verifikasi**

| Uji | Hasil |
| --- | --- |
| `npm test` | 4 file, 31 test lolos (24 lama + 7 baru) |
| `npm run lint` | 0 warning, 0 error (27 file) |
| `npm run build` | lolos, JS 275.68 kB (gzip 85.99 kB), CSS 26.30 kB (gzip 5.73 kB) |
| Ketik "gta" (fill) | `#/games?q=gta`, 1 game (GTA San Andreas), fokus tetap di input, `history.length` tidak bertambah |
| Kombinasi filter | `#/games?q=gta&genre=Open+World`, 1 game |
| Hapus query via keyboard | `#/games?genre=Open+World`, 2 game |
| Query tanpa hasil | "0 game" + pesan `Tidak ada game dengan judul yang cocok dengan "zzzz".` |
| Deep link `#/games?q=gta` | input terisi "gta", 1 game |
| Dari `?page=2` ketik "a" | `page` hilang → `#/games?q=a`, fokus tetap di `#game-search` |
| Ketik per karakter "fifa" | input "fifa", 2 game (FIFA 17, FIFA Street 2) |

Catatan lingkungan: `npm test` gagal dengan error environment (`Cannot read properties of undefined (reading 'config')`) bila dijalankan lewat `cmd.exe`; lewat PowerShell lolos. Pakai PowerShell untuk menjalankan Vitest di mesin ini.

---

## 2026-12-09 — Ringkasan sesi

Semua pekerjaan hari ini sudah di-commit, di-merge ke `main`, dan live. `main` = `development` = `42f3246`.

| Fitur / perbaikan | Commit |
| --- | --- |
| Tombol unduh ganda, label diisi dari CMS (`downloads[]`) | `85c2b6e` |
| Beranda 6 game terbaru + halaman `#/games` berpaginasi | `d60013d` |
| Vitest + 24 unit test (`games`, `pagination`, `hash-route`) | `dfbeaa2` |
| Teks footer diperbarui | `3f611c3` |
| Deskripsi panjang detail menghormati baris baru | `e2b6ba3` |
| Konten: Fatal Frame Collection + update Bully (via CMS) | `e477ab2` dkk |

Verifikasi akhir: 24 test lolos, `npm run build` lolos, `npm run lint` 0 warning / 0 error.

**Berikutnya** (detail di [09-rencana-selanjutnya.md](./09-rencana-selanjutnya.md)): isi konten asli lewat CMS (#2); sisa kecil — `genre` jadi `select`, audit `overscroll`, hapus game contoh, branch protection; opsional — cover game, custom domain, analytics, halaman video channel.

---

## 2026-12-09 — Deskripsi panjang detail menghormati baris baru

**Masalah**: deskripsi panjang Fatal Frame yang diinput dengan Enter di CMS tampil jadi satu paragraf.

**Diagnosis**: newline benar-benar tersimpan di JSON `longDescription`, tetapi dirender dalam satu `<p>` sehingga di-collapse HTML. **Bukan bug Pages CMS.**

**Perbaikan**: tambah `whitespace-pre-line` pada paragraf "Tentang game ini" di `GameDetailPage.tsx`. Commit `e2b6ba3`, merge ke `main` `42f3246`; live (CSS memuat rule `whitespace-pre-line`).

Catatan: beberapa baris konten mengandung karakter U+200E (left-to-right mark) tak terlihat — berasal dari input CMS, bukan rendering; hapus di CMS bila tidak diinginkan.

---

## 2026-12-09 — Penyesuaian teks footer

Perubahan `SiteFooter.tsx`:

- Deskripsi footer jadi: "First impression game terbaru, gameplay, tutorial dan informasi game terbaru."
- Catatan bawah: kalimat "Semua tautan unduhan mengarah ke toko resmi masing-masing penerbit." dihapus; tinggal "Situs ini tidak menghosting berkas game apa pun."

Commit `3f611c3`, merge ke `main` `23c1c89`, live.

---

## 2026-12-09 — Test otomatis dengan Vitest

**Selesai** menyiapkan Vitest 5.1.2 + happy-dom dan unit test untuk logika inti.

- Dev dependency: `vitest`, `happy-dom`; script `test` (run) dan `test:watch`.
- `vitest.config.ts`: alias `@/`, environment `node`; file yang butuh DOM override lewat `// @vitest-environment happy-dom`.
- `lib/pagination.test.ts` (9 test): `PAGE_SIZE`, `totalPages`, `clampPage` (null/NaN/Infinity, batas, pecahan), `paginate`.
- `lib/games.test.ts` (7 test): slug dari nama file JSON, slug unik, urut judul, genres/platforms turunan, `getGameBySlug`, dan `gamesByPostedAt` (himpunan sama, tanggal menurun, tanpa tanggal di akhir).
- `router/lib/hash-route.test.ts` (8 test): `gamePath` encode, `gamesPath`/`homePath`, `hashHref` (set/hapus/tidak memutasi), `setHashParams` via happy-dom.

**Verifikasi**: `npm test` → 3 file, 24 test lolos. `npm run build` lolos (tsc + vite), `npm run lint` 0 warning / 0 error.

---

## 2026-12-09 — Beranda 6 terbaru + halaman daftar berpaginasi

**Selesai** implementasi rencana `10-beranda-terbaru-dan-pagination.md`.

**Kode**

- `games.ts`: field opsional `postedAt`, helper `postedTime`, dan array turunan `gamesByPostedAt` (terbaru dulu; kosong paling bawah).
- `lib/pagination.ts` baru: `PAGE_SIZE = 9`, `totalPages`, `clampPage`, `paginate`.
- `hash-route.ts`: `gamesPath()`, `hashHref(path, params, updates)` (pertahankan filter).
- Komponen baru `GameGrid` (menghapus markup grid terduplikasi di detail) dan `Pagination` (`<nav>`, `aria-current="page"`, tombol nonaktif `<span aria-disabled>`).
- `GameCatalogPage` → `LatestGamesSection`: heading "Game terbaru", 6 kartu, "Menampilkan X dari Y game" + link "Lihat semua game".
- `GameListPage` baru (`#/games`): breadcrumb, `h1` "Semua Game", filter pindah ke sini (setiap pilih mereset `page`), pagination 9/halaman.
- `App.tsx`: route `/games`, judul dokumen, dependency efek `[path, page, slug, isList]`.
- `.pages.yml`: field `postedAt` (date `yyyy-MM-dd`) + masuk `view.fields`.

**Verifikasi** (7 file dummy `postedAt` sementara, lalu dihapus; 12 game total)

| Uji | Hasil |
| --- | --- |
| `npm run build` / `npm run lint` | lolos, 0 error / 0 warning |
| Beranda | tepat 6 kartu, urut `postedAt` terbaru (Test 7→2), link `#/games`, "Menampilkan 6 dari 12 game" |
| Halaman `#/games` | `h1` "Semua Game", 9 kartu, 12 game |
| Pagination | 2 halaman; halaman 1 URL bersih, "2"/"Berikutnya" → `?page=2`, halaman 2 = 3 kartu |
| `?page=99` | clamp ke halaman terakhir (2), tidak error |
| Filter dari halaman 2 | URL jadi `?genre=Platformer` (page hilang), chip aktif |
| Filter + page | `?genre=Platformer&page=2` membawa filter (8 hasil, clamp 1 halaman) |
| Scroll | pindah halaman → atas (0); ganti filter → tetap (500) |
| Detail | "Game lain dengan genre sama" tetap 3 kartu |
| 375px | `scrollWidth === innerWidth` (beranda & daftar) |
| Fokus | pindah halaman → fokus ke `#main` |
| Judul dokumen | beranda / daftar benar |

**Dokumentasi** disinkronkan: `02-arsitektur.md`, `04-deploy.md`, `06-routing-dan-detail.md`, `09-rencana-selanjutnya.md`, `docs/README.md`.

---

## 2026-12-09 — Tombol unduh ganda dengan label dari CMS

**Perubahan skema**: `downloadUrl: string` diganti `downloads: Array<{ label, url }>`.

- Halaman detail kini merender **satu tombol per entri** di panel Ringkasan, dengan teks tombol = `label` (diisi dari CMS), bukan hardcode "Unduh".
- `.pages.yml`: field `downloadUrl` diganti objek-list `downloads` (`label` + `url`, `list.min: 1`, pola sama seperti `channelVideos`).
- `games.ts`: tipe `downloads`; `GameDetailPage.tsx`: `.map()` tombol, `aria-label` = `${label} — membuka tab baru`.
- 4 JSON contoh dimigrasi (label "Steam"/"itch.io").
- Docs: `01-setup.md` (contoh JSON + catatan), `04-deploy.md` (tabel field), `09-rencana-selanjutnya.md`.

**Verifikasi**: `npm run build` lolos, `npm run lint` 0 error (17 file). Di browser `#/game/celeste` dua tombol tampil rapi saat diuji dengan tautan kedua sementara (lalu dikembalikan), label custom benar.

---


## 2026-12-08 — Rencana beranda 6 terbaru + halaman daftar berpaginasi

**Tidak ada perubahan kode.** Permintaan dicatat sebagai rencana untuk sesi berikutnya: **[10-beranda-terbaru-dan-pagination.md](./10-beranda-terbaru-dan-pagination.md)**.

Isi permintaan:

1. Beranda maksimal **6 kartu**, diurutkan dari **tanggal postingan terbaru**.
2. **Text link** di bawah grid beranda menuju halaman baru berisi semua game, dengan **pagination**.

Keputusan yang disepakati: dasar urutan = tanggal postingan (field baru `postedAt`), game tanpa tanggal ditaruh paling bawah, filter genre/platform dipindah dari beranda ke halaman daftar, 9 game per halaman (3×3), text link di bawah grid.

Temuan saat membaca kode (masuk ke rencana):

- Markup grid kartu **terduplikasi** di `GameCatalogPage.tsx` dan `GameDetailPage.tsx` → dipecah jadi komponen `GameGrid`.
- Efek scroll-to-top di `App.tsx` bergantung pada `[path, slug]`, sehingga pindah halaman lewat `?page=` tidak akan scroll ke atas → perlu tambah `page` ke dependency.
- `useHashRoute()` sudah mem-parse query string, jadi pagination bisa dibuat tanpa dependency baru.

**Berikutnya**: implementasi sesuai rencana di sesi selanjutnya. Konten game asli diisi sendiri oleh pemilik lewat CMS.

---

## 2026-12-08 — Pages CMS aktif dan terverifikasi

**Status: aktivasi selesai.** Repo ter-connect di dashboard Pages CMS ke branch `main`, panel **Game** terbaca, dan satu edit uji berhasil sampai ke produksi.

**Bukti uji end-to-end**

| Tahap | Hasil |
| --- | --- |
| Connect repository | `mPadri/haskelip-catalog`, branch `main` |
| Panel Game | 4 entri contoh terbaca |
| Edit uji | `genre` Stardew Valley: `Simulation` → `Simulation RPG` |
| Commit CMS | `0a53b09` "Update content/games/stardew-valley.json (via Pages CMS)" di `main` |
| Workflow | run `48036403408` — `completed` / `success` |
| Live | HTTP 200, bundle `assets/index-6yGqG7Wc.js` memuat `Simulation RPG`, string `"Simulation"` lama sudah tidak ada |

**Catatan dari edit uji**

- Pages CMS menulis JSON dengan format berbeda: array `platforms` dipecah ke banyak baris dan file tidak lagi diakhiri newline. Aman untuk loader, tapi diff jadi lebih besar dari isi perubahan sebenarnya.
- Genre `Simulation RPG` adalah genre baru, jadi filter katalog sekarang punya kategori tambahan. Daftar genre di deskripsi field `genre` pada `.pages.yml` (`Platformer, Metroidvania, Visual Novel, Simulation`) sudah tidak akurat.

**Divergensi branch setelah CMS aktif**

CMS commit langsung ke `main`, sehingga `main` (`0a53b09`) lebih maju dari `development` (`65775f7`) untuk file konten. File `content/games/stardew-valley.json` di lokal `development` masih `"Simulation"`, jadi dev server lokal tidak menampilkan perubahan CMS.

- `git merge-base` = `453116d`.
- `main` punya: merge `54d9e58` + CMS `0a53b09`.
- `development` punya: 3 commit docs (`b0881ea`, `de8c97b`, `65775f7`).

Aman saat nanti merge `development` → `main`: `development` tidak pernah menyentuh `stardew-valley.json` sejak `453116d`, jadi merge memakai versi CMS tanpa konflik. Tapi selama celah ini terbuka, **konten di lokal berbeda dari live** — perlu `merge main` ke `development` supaya dev server mencerminkan kondisi produksi.

**Berikutnya**

1. Sinkronkan `development` dengan `main` (isi konten CMS + merge commit rilis).
2. Perbarui catatan genre di `.pages.yml` agar tidak menyesatkan editor.
3. Isi konten game asli dari panel CMS.

---

## 2026-12-07 — Sesi ditutup: backlog diperbarui

Backlog di [09-rencana-selanjutnya.md](./09-rencana-selanjutnya.md) ditulis ulang sesuai kondisi akhir sesi:

- `main` live dengan `.pages.yml`; tidak ada pekerjaan kode yang menggantung.
- Prioritas #1 tetap aktivasi Pages CMS (manual, di browser), #2 isi konten asli dari CMS.
- Ditambahkan bagian **Perangkap yang sudah ditemukan**: jangan edit konten JSON dengan `Get-Content`/`Set-Content` PowerShell 5.1 (merusak UTF-8), jangan tambah `slug` manual, dan heredoc tidak jalan di PowerShell.
- Ditambahkan catatan hapus 4 game contoh begitu konten asli siap.

Status `docs/README.md` diperbarui: `.pages.yml` sudah live, konten masih 4 game contoh. Dev server dimatikan (`npm run dev`, port 5173 bebas). Branch `development` sinkron dengan `origin` di `de8c97b`.

---

## 2026-12-07 — Rilis ke produksi (merge development → main)

Merge `--no-ff`, commit `54d9e58`. Build + lint diverifikasi di `main` sebelum push (prinsip `08-alur-git.md`).

| Uji | Hasil |
| --- | --- |
| `npm run build` / `npm run lint` di `main` | lolos, 0 error |
| File ter-track | 51 file; tidak ada `node_modules`, `dist`, `.commandcode` |
| Workflow "Deploy to GitHub Pages" run #5 | `completed` / `success` |
| Bundle live | `assets/index-UV5zeCNW.js` (sama dengan build lokal) |
| Live — katalog | 4 kartu, chip Unggulan/Genre/Platform, tanpa harga |
| Live — detail `#/game/celeste` | H1 "Celeste", Ringkasan 4 baris, tanpa harga |

`.pages.yml` sekarang ada di `main`, jadi Pages CMS bisa langsung connect ke branch itu.

---

## 2026-12-07 — Skema konten untuk Pages CMS

**Keputusan**: CMS dipilih **Pages CMS** (login GitHub langsung, tanpa OAuth proxy). Ini menaikkan prioritas CMS di atas pengisian konten, karena konten asli akan diinput dari panel CMS, bukan edit JSON manual.

**Perubahan**

- `.pages.yml` baru di root repo: koleksi `games` → `content/games`, `filename: '{primary}.json'`, `view.primary: title`. Field: `title`, `description`, `genre`, `platforms` (select multiple), `releaseYear`, `developer`, `downloadUrl`, `price` (select), `featured`, `longDescription`, `highlights` (list, maks 6), `channelVideos` (list of object).
- **Field `slug` dihapus dari tipe maupun dari 4 JSON.** Loader kini menurunkan `slug` dari nama file (`src/features/game-catalog/lib/games.ts`). Alasannya: CMS membuat/mengganti nama file dari `title`, sehingga `slug` manual pasti bisa tidak sinkron dan memicu error slug-mismatch. Sekarang hanya ada satu sumber kebenaran: nama file.
- `Game` menjadi `GameData & { slug: string }`; `slug` dihitung saat modul dimuat.
- Dokumentasi disesuaikan: `01-setup.md` (aturan slug), `04-deploy.md` (bagian Pages CMS + langkah aktivasi), `09-rencana-selanjutnya.md` (backlog ditulis ulang), `README.md`, `docs/README.md`.

**Verifikasi**

| Uji | Hasil |
| --- | --- |
| `npm run build` | lolos, JS 246.70 kB (gzip 76.07 kB), CSS 25.67 kB (gzip 5.58 kB), 34 modul |
| `npm run lint` | 0 warning, 0 error, 17 file |
| Slug di bundle | `celeste`, `doki-doki`, `hollow-knight`, `stardew-valley` terbentuk dari nama file |
| Katalog (browser) | 4 kartu, 4 heading benar, href `#/game/celeste` |
| Detail `#/game/doki-doki-literature-club` | H1 benar, judul dokumen ikut, tombol Unduh benar, 4 section |

**Catatan proses**: percobaan pertama menghapus `slug` memakai `Get-Content` PowerShell 5.1 dan merusak encoding (em dash jadi mojibake). File di-restore dari git lalu dikerjakan ulang dengan Node `readFileSync(utf8)`. Untuk edit konten JSON di mesin ini, jangan pakai `Get-Content`/`Set-Content` polos.

**Berikutnya**

1. Aktivasi repo di dashboard Pages CMS (manual, di luar kode).
2. Isi konten game asli dari CMS.
3. Setelah daftar genre final, ubah `genre` jadi `select`.

**Susulan (permintaan)**: baris "Harga" dihapus dari panel Ringkasan halaman detail (`GameDetailPage.tsx`). Ringkasan kini berisi Developer, Rilis, Genre, Platform.

**Susulan 2 (permintaan)**: chip harga di kartu katalog juga dihapus. Karena tidak ada lagi tempat menampilkannya, field `price` dibuang total: tipe `GameData`, 4 file JSON, `.pages.yml`, dan dokumentasi (`01-setup.md`, `04-deploy.md`, `09-rencana-selanjutnya.md`). Kartu kini menampilkan chip Unggulan / Genre / Platform saja. Verifikasi: `article ul li` tidak memuat "Berbayar"/"Gratis", `dl` hanya 4 label, teks harga tidak ada di halaman katalog maupun detail, build + lint lolos.

---

## 2026-12-03 — Deploy ke GitHub Pages

**Live**: https://mpadri.github.io/haskelip-catalog/

- Repo: `github.com/mPadri/haskelip-catalog` (public). Remote `origin` ditambahkan, `main` di-push.
- Pages diaktifkan: **Settings → Pages → Source: GitHub Actions**. Workflow `.github/workflows/deploy.yml` jalan tiap push ke `main` (build → upload → deploy).
- Run pertama gagal di job `deploy` (Pages belum aktif); setelah Pages diaktifkan, run berikutnya sukses.
- `og:image`/`twitter:image` diubah ke URL absolut (`https://mpadri.github.io/haskelip-catalog/og-image.png`) + `og:url`, karena domain sudah diketahui.
- Verifikasi live: HTTP 200, judul benar, meta og/twitter absolut terpasang, `og-image.png` terakses.

**Kebersihan repo (dicek sebelum & sesudah push)**

- `.gitignore` menutup `node_modules/`, `dist/`, `.commandcode/` (taste/settings personal), `*.local`, log, file editor.
- `git ls-tree -r origin/main` = 47 file; tidak ada `node_modules/`, `dist/`, `.commandcode/`.

**Commit**

- `fb20d99` perbaikan audit + og-image + kartu.
- `2818925` pemicu ulang deploy.
- `51b9d0f` og:image absolut + og:url.

---

## 2026-12-03 — Perbaikan audit UI

**Status: 11 dari 12 temuan diperbaiki** (menyusul #7). Sisa #12 hanya catatan preventif. Detail + bukti di [07-audit-ui.md](./07-audit-ui.md#pembaruan-2026-12-03--perbaikan).

Ringkas:

1. **#1 overflow** — `break-words` di H1 hero & detail. Diuji judul tanpa spasi di 375px: `scrollWidth == innerWidth`.
2. **#2 filter ke URL** — `useHashRoute` sekarang mem-parsing `path` + query string; `setHashParams` menulis filter ke hash. Format `#/?genre=Platformer&platform=PC`, bertahan saat reload dan shareable.
3. **#3 label grup** — `role="group"` + `aria-labelledby` untuk grup Genre dan Platform.
4. **#4 heading kartu** — `aria-label` dibuang; heading kembali jadi nama game (mis. "Celeste").
5. **#5 `touch-action`** — `button, a { touch-action: manipulation }` di `@layer base`.
6. **#6 font** — `'Inter'` dihapus dari `--font-sans`, pakai system stack (jujur, tanpa unduh font).
7. **#7 og:image** — kartu 1200×630 dirender dari `scripts/social-card.html` → `public/og-image.png` (via `agent-browser`), plus meta `og:image`/`twitter:image` + width/height/alt.
8. **#8 brand** — `translate="no"` di hero, header, footer.
8. **#9 slug** — `gamePath` pakai `encodeURIComponent`.
9. **#10 fokus** — `App` memindahkan fokus ke `<main>` saat route berubah (lewati render pertama).
10. **#11 pengumuman ganda** — `role="status"` dihapus dari `EmptyState`.

**Tambahan (permintaan lanjutan)**: tombol **Unduh** dihapus dari `GameCard` — kartu kini hanya menampilkan "Detail" (seluruh kartu tetap bisa diklik). Tombol Unduh tetap ada di halaman detail. Diverifikasi: 4 kartu tanpa "Unduh", halaman detail masih punya 1 tombol Unduh.

**Belum**: #12 (catatan preventif `overscroll-behavior`, tidak ada kode berubah). Catatan #7: `og:image` masih path relatif — ganti ke URL absolut setelah domain diketahui.

**Verifikasi**

- `npm run typecheck`, `npm run lint` → 0 error, 17 file.
- `npm run build` → lolos, JS 247.97 kB (gzip 76.23 kB), CSS 25.66 kB (gzip 5.58 kB), `dist/og-image.png` ikut tersalin.
- Browser (`agent-browser`, Chrome 158): filter → hash, reload tetap terfilter, fokus pindah ke `main` saat klik kartu & `back()`, heading kartu bersih, `touch-action: manipulation` aktif, font stack `system-ui`.

**Berikutnya**

1. Remote GitHub + aktifkan Pages.
2. Setelah domain diketahui: ubah `og:image` jadi URL absolut.
3. Ganti konten contoh dengan game asli channel.

---

## 2026-12-03 — Audit UI (Web Interface Guidelines)

**Status: sesi berhenti di sini. 12 temuan dicatat, belum ada yang diperbaiki.**

- Acuan: skill `web-design-guidelines` (vercel-labs, commit `434b7f9`), guidelines dibaca dari file bundled di folder supporting-files.
- Cakupan: semua `src/**/*.tsx`, `src/**/*.ts`, `src/index.css`, `index.html`.
- Detail lengkap + prioritas: **[07-audit-ui.md](./07-audit-ui.md)**.

Temuan paling berdampak:

1. **Overflow horizontal** pada `ChannelHero.tsx:19` dan `GameDetailPage.tsx:90` — H1 tanpa `break-words`. Dibuktikan di browser: mengganti judul dengan string tanpa spasi membuat `scrollWidth > innerWidth`.
2. **Filter tidak di URL** (`GameCatalogPage.tsx:6-7`) — hasil filter tidak bisa di-share/bookmark.
3. **Grup filter tanpa label** (`GameCatalogPage.tsx:49,68`) — dua tombol "Semua" tanpa pembeda di accessibility tree.
4. `aria-label` pada link kartu menimpa judul heading (`GameCard.tsx:10`) — heading terbaca "Lihat detail Celeste", bukan "Celeste".
5. Font `Inter` dideklarasikan tapi tidak pernah dimuat — `document.fonts.size === 0`; hanya tampil benar kalau OS punya Inter.

Yang sudah lolos: skip link, semantik tombol/anchor, `aria-pressed`, `aria-hidden` pada ikon dekoratif, `:focus-visible` global, `prefers-reduced-motion`, `scroll-padding-top`, `text-balance`/`text-pretty`, `line-clamp` + `min-w-0`, tidak ada `transition: all`, tidak ada gambar tanpa dimensi, kontras ≥ 4.5:1, tap target 34–40px.

**Saat lanjut lagi, urutan yang disarankan**: #1 (overflow) → #2 (URL state) → #3 (label grup) → #4 → sisanya.

---

## 2026-12-03 — Git setup + halaman detail

### Git

- `git init -b main`, commit baseline `3617f0c` (40 file).
- Tambah `.gitattributes` (`* text=auto eol=lf`) untuk menghentikan warning LF→CRLF.
- `.commandcode/taste` masuk `.gitignore` — taste bersifat personal, tidak perlu di repo publik.
- Identitas commit: `mpadri <35441466+mPadri@users.noreply.github.com>`.
- Remote GitHub **belum** dibuat (menunggu keputusan).

### Halaman detail

- `useHashRoute` + `gamePath`/`homePath` di `src/features/router/lib/hash-route.ts` (tanpa dependency).
- `GameDetailPage`: breadcrumb, judul, deskripsi panjang, highlights, link video channel, panel Ringkasan sticky, tombol Unduh, plus bagian "Game lain dengan genre sama".
- Halaman 404 untuk slug tidak dikenal.
- `App` merutekan `#/game/<slug>` vs beranda, reset scroll, dan reset `document.title`.
- Konten 4 game diperkaya: `longDescription`, `highlights`, `channelVideos`.

### Bug yang ditemukan & diperbaiki saat implementasi

| Masalah | Dampak | Perbaikan |
| --- | --- | --- |
| Skip link memakai `href="#main"` | Menimpa hash route → keluar dari halaman detail | Diganti `<button>` + `main.focus()` |
| `<main>` tidak bisa difokus | Skip link tidak bekerja | `tabIndex={-1}` di ketiga `<main>` |
| Logo header memakai `BASE_URL` | Tidak kembali ke katalog | Diganti `homePath()` |
| `gamePath` diimpor tapi tak dipakai | `tsc` gagal (TS6133) | Import dibetulkan jadi `homePath` |

### Verifikasi

| Uji | Hasil |
| --- | --- |
| `npm run lint` | 0 error, 17 file |
| `npm run build` | lolos, JS 247.40 kB (gzip 76.05 kB), CSS 24.78 kB |
| Klik kartu → detail | hash `#/game/celeste`, H1 "Celeste", 4 section, judul dokumen ikut berubah |
| Deep link `#/game/hollow-knight` | render langsung benar |
| Slug tidak dikenal | halaman "Game tidak ditemukan" |
| `history.back()` | kembali ke katalog, hash kosong, judul reset |
| Viewport 375px | `scrollWidth == innerWidth`, tanpa overflow |
| Celah sebelum footer | tidak ada (main berakhir 819, footer 899 — selisih = `mt-20` footer) |

**Screenshot**: `docs/screenshot-detail.png`, `docs/screenshot-detail-mobile.png`

**Berikutnya**

1. Evaluasi pakai skill `web-design-guidelines`.
2. Sinkronkan filter katalog ke URL (mis. `#/genre/...`) agar bisa di-share.
3. Remote GitHub + aktifkan Pages.
4. Ganti konten contoh dengan game asli channel.

---

## 2026-12-03 — Konversi ke light theme

**Permintaan**: tema jangan gelap, lebih ke light supaya enak dibaca mata.

**Perubahan**

- Token `@theme` ditulis ulang: `--color-surface: #f7f9fb`, `--color-surface-raised: #ffffff`, `--color-surface-muted: #eef2f6`, `--color-surface-hollow: #f1f5f8`, teks `#0f1b24` / `#55636f`, `color-scheme: light`.
- Token baru `--color-line: #dbe3ea` menggantikan semua `border-white/5` (11 pemakaian).
- Token baru `--color-on-brand: #04252e` untuk teks di atas tombol cyan. Putih di atas `#01a4cd` hanya **2.6:1** — gagal WCAG AA untuk teks normal.
- `--color-brand-strong` digelapkan ke `#017a94` dan sekarang dipakai untuk **semua teks aksen** (judul "HasKelip", hover nav, badge Unggulan).
- `--color-brand-soft` dihapus (tidak layak kontras di latar terang).
- Hover tombol: `hover:text-white` saat latar jadi `#017a94`.
- Kartu dapat `shadow-sm` → `hover:shadow-lg` sebagai pengganti elevasi versi gelap.
- `html` dapat `scroll-padding-top: 5rem` agar anchor tidak tertutup sticky header.
- Favicon dibuat ulang berlatar putih dengan ikon cyan gelap; `<meta name="theme-color">` jadi `#f7f9fb`.

**Verifikasi kontras (diukur di browser, latar efektif dihitung lewat canvas)**

| Elemen | Rasio | Minimal | Hasil |
| --- | --- | --- | --- |
| H1 | 16.55 | 3 (teks besar) | lolos |
| Deskripsi hero | 5.85 | 4.5 | lolos |
| Deskripsi kartu | 6.18 | 4.5 | lolos |
| Chip di kartu | 5.49 | 4.5 | lolos |
| Tombol Unduh | 5.49 | 4.5 | lolos |
| Chip filter aktif | 5.49 | 4.5 | lolos |
| Chip filter idle | 6.18 | 4.5 | lolos |
| Nav header | 5.85 | 4.5 | lolos |
| Nama brand di header | 16.55 | 4.5 | lolos |
| Catatan footer | 5.85 | 4.5 | lolos |

Tidak ada yang gagal. Pengukuran awal sempat melaporkan nav header 2.47:1 — itu keliru karena `bg-surface/85` dikompilasi menjadi `oklab(...)` dan parser regex salah membaca; setelah warna diresolusi lewat canvas, hasilnya 5.85:1.

**Verifikasi lain**

- `npm run lint` → 0 error (15 file).
- `npm run build` → lolos, JS 235.82 kB (gzip 73.27 kB), CSS 21.46 kB (gzip 4.95 kB).
- Tidak ada sisa `white/` atau `text-surface` di `src`.
- Viewport 375×812: `scrollWidth == innerWidth` (375), 4 kartu render.

**Screenshot**: `docs/screenshot-katalog.png`, `docs/screenshot-katalog-mobile.png`

---

## 2026-12-03 — Branding HasKelip

**Konteks**: situs ini untuk channel https://www.youtube.com/@haskelip.

**Riset brand** (dari halaman channel, banner, dan avatar resmi)

- Channel: `HasKelip` · `@haskelip` · gaming Indonesia (clip momen, first impression game, gameplay live).
- Banner: monokrom hitam-putih, silhouette gamepad, wordmark tebal, avatar chibi.
- Aksen diambil dari piksel avatar: `#01A4CD` (kaus cyan). Ini jadi warna brand utama.

**Perubahan**

- `@theme` dirombak: `--color-brand: #01a4cd`, varian `strong`/`soft`, latar near-black kebiruan, `--radius-card`.
- Background radial glow cyan di belakang hero (CSS murni, tanpa gambar).
- `SiteHeader`: sticky + blur, logo gamepad, nama channel, nav YouTube/Instagram/TikTok, tombol **Channel**.
- `ChannelHero` (baru): badge kategori, judul "Katalog game HasKelip", deskripsi channel, CTA YouTube + Live, tautan handle.
- `GameCatalogPage`: heading "Daftar Game", filter dipindah ke panel, hitungan hasil, empty state dengan ajakan coba kombinasi lain.
- `GameCard`: judul `line-clamp-2`, metadata jadi chip `ul`, tombol Unduh cyan penuh.
- `SiteFooter`: identitas channel + ikon sosial ber-`aria-label`.
- Ikon baru: `GamepadIcon`, `YouTubeIcon`, `InstagramIcon`, `TikTokIcon` (SVG inline, tanpa dependency).
- `lib/links.ts`: satu sumber untuk semua tautan channel.
- Favicon diganti gamepad cyan; `index.html` dapat meta description + Open Graph dasar.
- 5 file baru, 8 file diubah.

**Verifikasi**

| Uji | Hasil |
| --- | --- |
| `npm run lint` | 0 warning, 0 error (15 file) |
| `npm run build` | lolos, JS 235.62 kB (gzip 73.26 kB), CSS 20.22 kB (gzip 4.75 kB) |
| Judul H1 | "Katalog game HasKelip" |
| `--color-brand` aktif | `#01a4cd` |
| Kartu render | 4 |
| Overflow horizontal desktop & 375px | tidak ada |
| Judul kartu terpotong | tidak — `scrollWidth == clientWidth` di keempat kartu (yang tampak terpotong saat probe hanya tertutup sticky header) |

**Screenshot**: `docs/screenshot-katalog.png`, `docs/screenshot-katalog-mobile.png`

**Catatan**: setup repo Git/GitHub hanya **dicatat** di `docs/05-rencana-repo.md`, belum dijalankan.

**Berikutnya**

1. Ganti 4 game contoh dengan konten asli channel.
2. Sinkronkan filter ke URL query.
3. Setup repo + GitHub Pages sesuai `05-rencana-repo.md`.
4. Integrasi CMS.

---

## 2026-12-03 — Scaffold awal

**Selesai**

- Vite 8.4.1 + React 19.3.1 + TypeScript 7.0.2 (template `react-ts`).
- Tailwind CSS v4.3.5 via `@tailwindcss/vite` (tanpa PostCSS, tanpa `tailwind.config.js`).
- Alias `@/` di `vite.config.ts` dan `tsconfig.app.json`.
- `base: './'` untuk kompatibilitas GitHub Pages.
- Struktur feature-based: `src/app`, `src/features/game-catalog`, `src/features/site-shell`, `src/shared`.
- Loader konten `import.meta.glob` + validasi slug vs nama file.
- 4 contoh game di `content/games/`.
- Halaman katalog: hero, filter genre, filter platform, grid kartu, empty state, hitungan hasil dengan `aria-live`.
- Aksesibilitas dasar: skip link, label form/filter, `aria-label` pada tombol ikon, `aria-pressed` pada chip, focus-visible global.
- Hapus aset demo template (`App.css`, `src/assets/*`, `public/icons.svg`).

**Verifikasi**

- `npm run typecheck` → lolos.
- `npm run build` → lolos, 28 modul, JS 228.56 kB (gzip 71.75 kB), CSS 14.25 kB (gzip 3.80 kB).
- Utilitas Tailwind kustom (`bg-surface`, `text-ink`, `text-balance`, `text-pretty`) terbukti ada di CSS hasil build.
- Data keempat game terbukti ikut ter-bundle.

**Berikutnya**

1. Audit UI pakai skill `web-design-guidelines`.
2. Sinkronkan filter ke URL query (`?genre=...&platform=...`) supaya bisa di-bookmark/di-share.
3. `git init` + repo GitHub + aktifkan Pages lewat workflow yang sudah disiapkan.
4. Integrasi CMS (Decap/Sveltia/Pages CMS) memakai `content/games/*.json`.

---

## 2026-12-03 — Verifikasi di browser

`agent-browser` dipasang sebagai devDependency proyek (**bukan global**), dengan Chrome 158.0.8127.107.

**Hasil uji**

| Uji | Hasil |
| --- | --- |
| Halaman render (React mount) | 4 kartu game tampil |
| Accessibility tree | 11 filter chip, 4 heading level 3, 4 link dengan `aria-label` |
| Filter genre "Platformer" | "1 game ditampilkan" → hanya Celeste, `aria-pressed=true` |
| Filter tidak mungkin (Platformer + Mobile) | "0 game ditampilkan" + empty state `role="status"` |
| Reset filter | kembali ke 4 game |
| Viewport 375×812 | `scrollWidth === innerWidth` (375), tidak ada overflow horizontal |
| Console | tanpa error |

**Temuan yang diperbaiki**

- `text-wrap-balance` / `text-wrap-pretty` bukan utilitas Tailwind yang valid → diganti `text-balance` / `text-pretty`.
- `SiteHeader` memakai `href="/"` yang keluar dari situs pada GitHub Pages project site → diganti `import.meta.env.BASE_URL`.

**Bukti perbaikan header**

`dist/` disalin ke `<scratch>/gh-pages-sim/website/` lalu disajikan di `http://127.0.0.1:4180/website/` (meniru `user.github.io/website/`):

```
url        : /website/
logo href  : "./"
resolved   : http://127.0.0.1:4180/website/
kartu      : 4
```

**Temuan yang belum diperbaiki**

- Filter belum tersinkron ke URL, jadi state tidak bisa di-bookmark atau di-share.
- Belum ada `og:image` / gambar cover game.
- Belum ada test otomatis (Vitest belum dipasang).

**Artefak**

- `docs/screenshot-katalog.png` (desktop 1280×900)
- `docs/screenshot-katalog-mobile.png` (mobile 375×812)
