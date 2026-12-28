# Arsitektur

## Stack

| Bagian | Pilihan | Versi |
| --- | --- | --- |
| Build tool | Vite | 8.4.1 |
| UI | React | 19.3.1 |
| Bahasa | TypeScript | 7.0.2 |
| Styling | Tailwind CSS (Vite plugin) | 4.3.5 |
| Lint | oxlint | 1.94.0 |
| Test | Vitest + happy-dom | 5.1.2 |

Tailwind v4 dipakai CSS-first: token desain didefinisikan lewat `@theme` di `src/index.css`, tanpa `tailwind.config.js`.

## Brand & tampilan

Diambil langsung dari channel [HasKelip](https://www.youtube.com/@haskelip):

| Elemen | Nilai | Sumber |
| --- | --- | --- |
| Nama | `HasKelip` · `@haskelip` | Channel + banner |
| Warna aksen | `#01a4cd` (`--color-brand`) | Biru cyan pada kaus di avatar channel |
| Aksen hover | `#017a94` (`--color-brand-strong`) | Turunan lebih gelap; dipakai untuk teks aksen agar kontras |
| Teks di atas aksen | `#04252e` (`--color-on-brand`) | Biru sangat gelap, kontras 5.49:1 di atas `#01a4cd` |
| Latar | `#f7f9fb` (`--color-surface`) | Light theme |
| Kartu | `#ffffff` (`--color-surface-raised`) | Light theme |
| Garis | `#dbe3ea` (`--color-line`) | Pengganti `border-white/5` versi gelap |
| Teks utama / sekunder | `#0f1b24` / `#55636f` | Light theme |
| Ikon | Gamepad (SVG sendiri, `GamepadIcon`) | Silhouette gamepad di banner |

Karakter visual: **light theme** bersih dengan satu aksen cyan, tipografi tebal rapat, sudut kartu membulat (`--radius-card: 1.25rem`), glow radial cyan halus di belakang hero.

Prinsip warna yang dipegang:

- `--color-brand` hanya untuk **permukaan** (tombol, chip aktif, ikon), bukan teks di atas latar terang.
- Teks aksen memakai `--color-brand-strong` (5.85:1).
- Teks di atas tombol cyan memakai `--color-on-brand` (5.49:1) — putih di atas `#01a4cd` hanya 2.6:1, gagal WCAG AA.
- Semua pasangan teks/latar terukur ≥ 4.5:1 (detail di `03-progres.md`).

Penyesuaian tampilan yang dilakukan:

- Header sticky dengan blur, berisi logo gamepad + nama channel, tautan YouTube/Instagram/TikTok, dan tombol **Channel**.
- Hero baru menjelaskan isi channel: *clip momen, first impression game, gameplay live*, plus CTA **Kunjungi YouTube** dan **Tonton Live**.
- Filter dipindah ke halaman daftar (`#/games`) dengan panel label Genre/Platform yang jelas.
- Kartu game: judul 2 baris (`line-clamp-2`), metadata sebagai chip (`ul`). Tombol unduh ada di halaman detail dan bisa lebih dari satu.
- Footer berisi identitas channel + ikon sosial dengan `aria-label`.
- Favicon diganti ikon gamepad cyan di atas latar gelap.
- Semua tautan sosial dipusatkan di `src/features/site-shell/lib/links.ts`.

## Struktur folder

```
website/
├── content/games/*.json       # sumber data (dibaca saat build)
├── docs/                      # dokumentasi & log progres
├── public/                    # aset statis (favicon, admin CMS nanti)
├── src/
│   ├── app/App.tsx            # komposisi aplikasi
│   ├── features/
│   │   ├── game-catalog/
│   │   │   ├── components/    # GameCard, GameGrid, FilterChip, Pagination
│   │   │   ├── lib/
│   │   │   │   ├── games.ts       # loader import.meta.glob + tipe + urutan postedAt
│   │   │   │   ├── pagination.ts  # PAGE_SIZE, totalPages, clampPage, paginate
│   │   │   │   └── search.ts      # matchesTitle (pencarian judul)
│   │   │   └── pages/         # LatestGamesSection, GameListPage, GameDetailPage
│   │   └── site-shell/
│   │       ├── components/    # SiteHeader, ChannelHero, SiteFooter
│   │       └── lib/links.ts   # identitas & tautan channel
│   ├── shared/
│   │   ├── components/        # EmptyState, GamepadIcon, SocialIcons
│   │   └── utils/             # cn()
│   ├── index.css              # @import tailwindcss + @theme brand
│   └── main.tsx
├── index.html
├── tsconfig*.json
└── vite.config.ts
```

Aturan yang dipegang:

- **Feature-based**, bukan `components/` + `hooks/` + `utils/` global.
- `shared/` hanya untuk kode generik tanpa pengetahuan domain.
- Import lintas folder pakai alias `@/`; di dalam satu feature pakai path relatif.

## Alur data

```
content/games/*.json
        │  import.meta.glob (eager, saat build)
        ▼
src/features/game-catalog/lib/games.ts  →  Game[], gamesByPostedAt, genres, platforms
        ▼
beranda: LatestGamesSection (6 terbaru)   #/games: GameListPage (filter + pagination)
        ▼
GameGrid → GameCard (link ke detail)
```

Halaman daftar memakai helper murni `pagination.ts` (`filter → totalPages → clampPage → paginate`) dan `search.ts` (`matchesTitle` untuk pencarian judul); filter, pencarian, dan pagination disimpan di query string hash (`?genre=`, `?platform=`, `?q=`, `?page=`).

Semua data ikut ter-bundle ke JS saat build. Tidak ada fetch runtime, jadi situs tetap jalan penuh tanpa backend.

## Keputusan teknis

| Keputusan | Alasan |
| --- | --- |
| Vite, bukan Next.js | GitHub Pages hanya hosting statis; SSR/API routes tidak terpakai. Build Vite jauh lebih ringan. |
| Data JSON per game, bukan satu array besar | Enak diedit lewat CMS, diff Git rapi, dan siap dipakai Decap/Sveltia tanpa ubah komponen. |
| `import.meta.glob` eager | Tidak perlu fetch, tidak ada loading state, hasil build deterministik. |
| `base: './'` di Vite | Aman untuk GitHub Pages project site (`/nama-repo/`) maupun custom domain. |
| Hash routing buatan sendiri | GitHub Pages statis; `useHashRoute` cukup tanpa dependency router. Query string dipakai untuk filter, pencarian (`?q=`), dan `?page=`. |
| Beranda 6 kartu + halaman `#/games` | Beranda ringkas (6 terbaru via `postedAt`); daftar lengkap + filter + pagination pindah ke halaman sendiri. |
| Pagination 9 per halaman | 3×3 cocok dengan `lg:grid-cols-3`; helper murni tanpa React agar mudah diuji. |
| State filter, pencarian, & pagination di URL | Bisa di-bookmark/dibagikan, tombol back/forward berfungsi, tanpa library state. |
