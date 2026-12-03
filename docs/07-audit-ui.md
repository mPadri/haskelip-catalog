# Audit UI — Web Interface Guidelines

Dijalankan: 2026-12-03
Acuan: [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) commit `434b7f9` (via skill `web-design-guidelines`)
Cakupan: seluruh `src/**/*.tsx`, `src/**/*.ts`, `src/index.css`, `index.html`

**Status: 12 temuan, 11 diperbaiki.** Sisa #12 hanya catatan preventif (tidak ada aksi). Item sudah diverifikasi ulang di browser (Chrome 158) dengan `agent-browser`, bukan hanya dari membaca kode.

Lihat bagian [Pembaruan 2026-12-03 — perbaikan](#pembaruan-2026-12-03--perbaikan) di bawah untuk detail.

---

## Ringkasan prioritas

| # | Prioritas | Temuan | Bukti |
| --- | --- | --- | --- |
| 1 | Tinggi | Judul panjang tanpa spasi membuat halaman overflow horizontal | Diukur di browser |
| 2 | Tinggi | Filter tidak tersinkron ke URL | Kode |
| 3 | Tinggi | Grup filter tanpa label → dua tombol "Semua" tanpa pembeda | Accessibility tree |
| 4 | Sedang | `aria-label` pada link kartu menimpa judul heading | Accessibility tree |
| 5 | Sedang | Tidak ada `touch-action: manipulation` | Kode |
| 6 | Sedang | Font `Inter` dideklarasikan tapi tidak dimuat | Diukur di browser |
| 7 | Sedang | `twitter:card=summary_large_image` tanpa `og:image` | Kode |
| 8 | Rendah | Nama brand tanpa `translate="no"` (3 tempat) | Kode |
| 9 | Rendah | Slug tidak di-encode saat menyusun hash | Kode |
| 10 | Rendah | Fokus tidak dipindah ke `<main>` saat route berubah | Kode |
| 11 | Rendah | Potensi pengumuman ganda `aria-live` + `role="status"` | Kode |
| 12 | Rendah | Pertimbangan `overscroll-behavior` pada panel sticky | Kode |

---

## Temuan detail

### 1. Judul panjang overflow horizontal — PRIORITAS TINGGI

```
src/features/site-shell/components/ChannelHero.tsx:19
src/features/game-catalog/pages/GameDetailPage.tsx:90
```

Kedua `<h1>` tidak punya `break-words` / `overflow-wrap`. Pada 320px, `scrollWidth === innerWidth` (aman). Tapi setelah H1 diisi string tanpa spasi:

```
"HollowKnightSuperlongunbreakabletitlewithoutspaces"
→ document.documentElement.scrollWidth > innerWidth   (true)
```

Dampak: kalau nanti ada judul game tanpa spasi (atau judul panjang), seluruh halaman bisa digeser ke samping. Ini tidak terlihat di data contoh sekarang karena semua judul pendek.

Perbaikan: tambah `break-words` (atau `wrap-break-word`) pada kedua H1.

### 2. Filter tidak tersinkron ke URL — PRIORITAS TINGGI

```
src/features/game-catalog/pages/GameCatalogPage.tsx:6-7
```

`genre` dan `platform` disimpan di `useState` saja. Aturan guidelines: *"URL reflects state—filters, tabs, pagination… in query params"* dan *"Deep-link all stateful UI"*.

Dampak: hasil filter tidak bisa di-bookmark, di-share, atau di-refresh tanpa hilang.

Perbaikan yang disarankan: karena sudah memakai hash routing, simpan filter di hash (`#/?genre=Platformer&platform=PC` atau `#/genre/Platformer`). Tidak perlu library tambahan.

### 3. Grup filter tanpa label — PRIORITAS TINGGI

```
src/features/game-catalog/pages/GameCatalogPage.tsx:49
src/features/game-catalog/pages/GameCatalogPage.tsx:68
```

Label "Genre"/"Platform" hanya `<span>` visual, tidak terhubung ke grup tombol. Hasil di accessibility tree:

```
StaticText "GENRE"
button "Semua"
...
StaticText "PLATFORM"
button "Semua"     ← identik dengan yang di atas
```

Pengguna screen reader mendengar dua tombol bernama sama tanpa konteks.

Perbaikan: bungkus tiap grup dengan `role="group"` + `aria-labelledby` yang menunjuk id label, atau `<fieldset>` + `<legend>`.

### 4. `aria-label` pada link kartu menimpa judul — PRIORITAS SEDANG

```
src/features/game-catalog/components/GameCard.tsx:10
```

```tsx
<a href={gamePath(game.slug)} aria-label={`Lihat detail ${game.title}`}>
```

Karena `aria-label` menimpa isi link, heading di accessibility tree berubah jadi:

```
heading "Lihat detail Celeste" [level=3]
```

Padahal visualnya "Celeste". Heading seharusnya tetap nama game; kata "Lihat detail" lebih tepat di `sr-only` di dalam link.

Perbaikan: hapus `aria-label`, tambahkan `<span className="sr-only">Lihat detail </span>` di dalam anchor.

### 5. Tidak ada `touch-action: manipulation` — PRIORITAS SEDANG

```
src/index.css:46  (di dalam @layer base)
```

Aturan: *"`touch-action: manipulation` (prevents double-tap zoom delay)"*. Semua kontrol (chip filter, tombol Unduh, ikon sosial) berupa `<button>`/`<a>`, jadi ini relevan di HP.

Perbaikan: tambah `touch-action: manipulation` pada `button, a` di `@layer base`, atau `html`.

Catatan: `-webkit-tap-highlight-color` tidak diubah — masih default browser. Itu boleh, tapi guidelines menyarankan diset secara sadar.

### 6. Font `Inter` tidak pernah dimuat — PRIORITAS SEDANG

```
src/index.css:20-21
```

`--font-sans` menempatkan `'Inter'` di urutan pertama, tapi tidak ada `@font-face`, `<link>`, maupun paket font. Hasil pengukuran di mesin ini:

```
document.fonts.check('16px Inter') → true
document.fonts.size → 0        ← tidak ada font yang dideklarasikan
```

Artinya `true` hanya karena Inter kebetulan terpasang di OS. Di komputer pengunjung yang tidak punya Inter, situs akan jatuh ke `system-ui` — tampilan berbeda dari yang dirancang.

Pilihan perbaikan:
- Muat Inter (self-host `.woff2` + `font-display: swap`, atau Google Fonts dengan `preconnect`), atau
- Jujur saja pakai system font stack dan hapus `'Inter'` dari daftar.

### 7. `og:image` belum ada — PRIORITAS SEDANG

```
index.html:17
```

`twitter:card` diset `summary_large_image`, tapi tidak ada `og:image` maupun `twitter:image`. Saat link dibagikan, preview akan kosong atau memakai gambar acak.

Perbaikan: buat satu gambar 1200×630 (bisa dari banner channel) di `public/`, lalu tambahkan `og:image` + `og:image:width`/`height`.

### 8. Nama brand tanpa `translate="no"` — PRIORITAS RENDAH

```
src/features/site-shell/components/ChannelHero.tsx:23
src/features/site-shell/components/SiteHeader.tsx:16
src/features/site-shell/components/SiteFooter.tsx:17
```

"HasKelip" adalah nama brand. Auto-translate (Google Translate di Chrome) bisa mengubahnya. Guidelines: *"Brand names, code tokens, identifiers: wrap with `translate="no"`"*.

Perbaikan: tambah `translate="no"` pada elemen yang memuat "HasKelip".

### 9. Slug tidak di-encode — PRIORITAS RENDAH

```
src/features/router/lib/hash-route.ts:20
```

```ts
export function gamePath(slug: string): string {
  return `#/game/${slug}`
}
```

Saat membaca route, `App.tsx` sudah `decodeURIComponent`, tapi saat menulis tidak di-`encodeURIComponent`. Kalau slug mengandung karakter khusus (mis. `%` atau spasi), URL bisa rusak.

Perbaikan: `#/game/${encodeURIComponent(slug)}`.

### 10. Fokus tidak dipindah saat route berubah — PRIORITAS RENDAH

```
src/features/router/lib/hash-route.ts:9
src/app/App.tsx:24-29
```

Navigasi hash tidak memicu pembacaan halaman oleh screen reader. `useEffect` saat ini hanya reset scroll dan judul.

Perbaikan: pindahkan fokus ke `<main>` (sudah `tabIndex={-1}`) setiap `path` berubah, mirip `skipToMain()`.

### 11. Potensi pengumuman ganda — PRIORITAS RENDAH

```
src/features/game-catalog/pages/GameCatalogPage.tsx:42
src/shared/components/EmptyState.tsx:4
```

Hitungan hasil sudah `aria-live="polite"`, lalu empty state juga `role="status"`. Saat filter menghasilkan kosong, dua live region berubah bersamaan → sebagian screen reader bisa mengumumkan dua kali.

Perbaikan: biarkan satu saja. Misalnya hapus `role="status"` di `EmptyState` dan andalkan `aria-live` pada hitungan.

### 12. Panel sticky tanpa pengaturan scroll — PRIORITAS RENDAH

```
src/features/game-catalog/pages/GameDetailPage.tsx:169
```

`aside` memakai `lg:sticky lg:top-24`. Belum ada masalah karena tidak ada konten ber-scroll di dalamnya. Catat saja: kalau nanti panel ini diberi daftar panjang atau drawer, tambahkan `overscroll-behavior: contain`.

---

## Pembaruan 2026-12-03 — perbaikan

| # | Temuan | Perbaikan | Bukti |
| --- | --- | --- | --- |
| 1 | Overflow judul | `break-words` di H1 `ChannelHero` & `GameDetailPage` | Judul tanpa spasi di 375px → `scrollWidth == innerWidth` |
| 2 | Filter tak di URL | `useHashRoute` kini mem-parsing `path` + query; filter ditulis lewat `setHashParams` | Klik → `#/?genre=Platformer&platform=PC`; reload tetap terfilter |
| 3 | Grup filter tanpa label | `role="group"` + `aria-labelledby` ke id label | `aria-labelledby` terpasang di kedua grup |
| 4 | `aria-label` menimpa judul | `aria-label` dihapus dari link kartu | Heading `Celeste` (bukan "Lihat detail Celeste") |
| 5 | `touch-action` | `button, a { touch-action: manipulation }` di `@layer base` | `getComputedStyle(button).touchAction == "manipulation"` |
| 6 | Font `Inter` tak dimuat | `'Inter'` dihapus dari `--font-sans` (pakai system stack) | `fontFamily` = `system-ui, ...` |
| 7 | `og:image` belum ada | Kartu 1200×630 dirender dari `scripts/social-card.html` → `public/og-image.png`; meta `og:image`/`twitter:image` + width/height/alt | `dist/og-image.png` ada, meta masuk `dist/index.html` |
| 8 | Brand tanpa `translate="no"` | Ditambah di hero, header, footer | — |
| 9 | Slug tak di-encode | `gamePath` → `encodeURIComponent(slug)`; decode tetap di `App` | `#/game/foo%20bar` → tampil "foo bar" |
| 10 | Fokus tak pindah | `App` memfokus `<main>` saat `path`/`slug` berubah (lewati render pertama) | Klik kartu & `back()` → `activeElement.id == "main"` |
| 11 | Pengumuman ganda | `role="status"` dihapus dari `EmptyState`; andalkan `aria-live` hitungan | — |

Catatan #4: sempat dicoba `<span class="sr-only">Lihat detail </span>` di dalam anchor, tapi nama heading jadi "Lihat detail Celeste" — bertentangan dengan tujuan. Solusi akhir: cukup hapus `aria-label`, judul heading tetap bersih.

Sisa yang **belum** dikerjakan:

- **#12 `overscroll-behavior`** — hanya catatan preventif; panel sticky belum punya konten ber-scroll, jadi tidak ada perubahan kode.

Catatan #7: `og:image` masih memakai path relatif (`og-image.png`) karena domain akhir belum ditentukan. Setelah domain/deploy diketahui, ganti jadi URL absolut (mis. `https://domain/og-image.png`) — banyak crawler (Facebook) lebih andal dengan URL absolut.

Verifikasi: `npm run typecheck`, `npm run lint` (0 error), `npm run build` (JS 247.97 kB / gzip 76.23 kB, CSS 25.66 kB, + `og-image.png` ~92 KB).

---

## Sudah sesuai guidelines (tidak perlu diubah)

- `<html lang="id">`, meta viewport tanpa `user-scalable=no`/`maximum-scale`
- Skip link + `<main tabIndex={-1}>` di ketiga halaman
- `<button>` untuk aksi, `<a href>` untuk navigasi — tidak ada `<div onClick>`
- `aria-pressed` pada chip filter; `aria-current="page"` pada breadcrumb
- Semua ikon dekoratif `aria-hidden="true"`; ikon sosial punya `aria-label`
- Semua elemen interaktif punya `hover:` state
- `:focus-visible` global (`outline-brand-strong`), tanpa `outline-none` yang menggantung
- `scroll-padding-top` mencegah sticky header menutupi target anchor
- Fokus tidak tertutup sticky header — diukur: link kartu `top=478`, header `bottom=65`
- `text-balance` pada H1, `text-pretty` pada paragraf
- `line-clamp-2`/`line-clamp-3` + `min-w-0` pada kartu untuk konten panjang
- Empty state ditangani (`role="status"`), tidak ada UI rusak untuk array kosong
- Tidak ada `transition: all` — properti didaftarkan eksplisit
- `prefers-reduced-motion` dihormati (`scroll-behavior` + `motion-reduce:transform-none`)
- Tidak ada gambar `<img>` sama sekali → tidak ada risiko CLS dari gambar
- Kontras teks terukur ≥ 4.5:1 (audit terpisah, lihat `03-progres.md`)
- Tap target: chip 34px, tombol Unduh 40px (naik dari rekomendasi 24px minimum)

---

## Catatan cara audit

- Guidelines dibaca dari `references/command.md` yang dibundel skill, bukan diambil ulang dari network.
- Temuan #1 dan #6 diverifikasi dengan mengubah DOM/font di browser, bukan diasumsikan.
- Tap target diukur pada viewport 375×812.
- `web-design-guidelines` versi terpasang (PyModel v1.0.0) mengambil guidelines via network tiap review; versi vercel-labs v1.1.0 membundelnya. Lihat catatan di `03-progres.md`.
