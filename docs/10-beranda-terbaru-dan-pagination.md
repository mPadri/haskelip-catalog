# Rencana: Beranda 6 Game Terbaru + Halaman Daftar Berpaginasi

Status: **belum dikerjakan** — dicatat 2026-12-08, disetujui untuk sesi berikutnya.

## Tujuan

1. Beranda menampilkan **maksimal 6 kartu game**, diurutkan dari **tanggal postingan terbaru**.
2. Ada **text link** di bawah grid beranda menuju halaman baru berisi **semua** game dengan **pagination**.
3. Filter genre/platform **dipindah dari beranda ke halaman daftar**, supaya beranda ringkas.

Keputusan yang sudah disepakati:

| Pertanyaan | Jawaban |
| --- | --- |
| Dasar "paling baru" | Tanggal postingan (field baru), bukan `releaseYear` |
| Game tanpa tanggal | Ditaruh paling bawah |
| Filter di beranda | Dipindah ke halaman daftar |
| Per halaman | 9 game (3×3, cocok dengan `lg:grid-cols-3`) |
| Posisi text link | Di bawah grid beranda |

## Kondisi kode saat mencatat

- `src/features/game-catalog/lib/games.ts` — loader `import.meta.glob`, `Game = GameData & { slug }`, array `games` urut judul, plus `genres`/`platforms`/`getGameBySlug`. Belum ada konsep tanggal postingan.
- `src/features/game-catalog/pages/GameCatalogPage.tsx` — **satu-satunya** halaman katalog: heading "Daftar Game", panel filter, grid semua game. Markup grid juga **diduplikasi** di `GameDetailPage.tsx` (bagian "Game lain dengan genre sama").
- `src/app/App.tsx` — routing dua cabang: prefix `/game/` → detail, sisanya → hero + `GameCatalogPage`. Efek `window.scrollTo(0,0)` + fokus `main` bergantung pada `[path, slug]`.
- `src/features/router/lib/hash-route.ts` — `useHashRoute()`, `setHashParams()`, `gamePath()`, `homePath()`. Query string sudah ter-parse ke `params`.

Catatan: `useHashRoute()` sudah mengembalikan `params` dan `setHashParams()` sudah mendukung banyak key, jadi pagination bisa dibangun **tanpa dependency baru**.

## Perubahan

### 1. Field konten `postedAt` (opsional)

`src/features/game-catalog/lib/games.ts` — tambah ke `GameData`:

```ts
postedAt?: string // format YYYY-MM-DD
```

`.pages.yml` — tambah field setelah `releaseYear`:

```yaml
      - name: postedAt
        label: Tanggal postingan
        type: date
        description: Dasar urutan "game terbaru" di beranda. Kosong = dianggap paling lama.
        options:
          format: yyyy-MM-dd
```

Tambahkan juga ke `view.fields` agar terlihat di daftar CMS:
`fields: [title, genre, releaseYear, postedAt, featured]`

Kalau dashboard menolak `type: date`, **fallback**: `type: string` + `pattern: { regex: '^\\d{4}-\\d{2}-\\d{2}$', message: 'Format YYYY-MM-DD' }`.

Tidak wajib diisi — 4 game contoh dibiarkan apa adanya.

### 2. Urutan berdasarkan tanggal postingan

Di `games.ts`, tambah helper murni + array turunan. **Jangan ubah `games`** (tetap urut judul) supaya perilaku detail dan filter tidak berubah.

```ts
function postedTime(game: Game): number | null {
  if (!game.postedAt) return null
  const time = Date.parse(game.postedAt)
  return Number.isNaN(time) ? null : time
}

export const gamesByPostedAt: Game[] = [...games].sort((a, b) => {
  const aTime = postedTime(a)
  const bTime = postedTime(b)
  if (aTime === null && bTime === null) return a.title.localeCompare(b.title, 'id')
  if (aTime === null) return 1
  if (bTime === null) return -1
  return bTime - aTime
})
```

`Date.parse` harus dibungkus `Number.isNaN` — string rusak menghasilkan `NaN`, bukan `null`.

### 3. Helper pagination murni

File baru `src/features/game-catalog/lib/pagination.ts`:

```ts
export const PAGE_SIZE = 9

export function totalPages(count: number): number {
  return Math.max(1, Math.ceil(count / PAGE_SIZE))
}

export function clampPage(page: number | null, pages: number): number {
  if (page === null || !Number.isFinite(page)) return 1
  return Math.min(Math.max(1, Math.trunc(page)), pages)
}

export function paginate<T>(items: T[], page: number): T[] {
  const start = (page - 1) * PAGE_SIZE
  return items.slice(start, start + PAGE_SIZE)
}
```

Fungsi murni tanpa React — kandidat test Vitest yang sudah ada di backlog.

### 4. Helper URL

`src/features/router/lib/hash-route.ts`:

- `export function gamesPath(): string { return '#/games' }`
- Helper murni untuk href pagination yang **mempertahankan filter**:

```ts
export function hashHref(
  path: string,
  current: URLSearchParams,
  updates: Record<string, string | null>,
): string {
  const params = new URLSearchParams(current)
  for (const [key, value] of Object.entries(updates)) {
    if (value === null || value === '') params.delete(key)
    else params.set(key, value)
  }
  const query = params.toString()
  return `#${path}${query ? `?${query}` : ''}`
}
```

Pagination memakai `<a href>` sungguhan (bukan `onClick`) supaya middle-click/Ctrl+click dan back/forward tetap jalan — pola sama dengan `GameCard`.

### 5. Komponen grid bersama

File baru `src/features/game-catalog/components/GameGrid.tsx` — ekstrak markup grid yang sudah terduplikasi:

```tsx
export function GameGrid({ games }: { games: Game[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => (
        <li key={game.slug} className="flex">
          <div className="flex w-full">
            <GameCard game={game} />
          </div>
        </li>
      ))}
    </ul>
  )
}
```

Dipakai di 3 tempat: beranda (6 item), halaman daftar (9 item), detail (terkait).

### 6. Komponen pagination

File baru `src/features/game-catalog/components/Pagination.tsx`:

- Dibungkus `<nav aria-label="Navigasi halaman">`.
- **Sebelumnya / Berikutnya** + nomor halaman.
- Item aktif: `aria-current="page"`, dirender `<span>` (bukan link ke diri sendiri).
- Di batas halaman: `<span>` dengan `aria-disabled` + gaya muted, bukan `<a>` tanpa href.
- Nomor halaman memakai `<a href>`.
- Props: `page`, `pages`, `hrefFor: (page: number) => string`.
- Belum ada elipsis; aman sampai ~7 halaman.

### 7. Beranda: `GameCatalogPage` → `LatestGamesSection`

Rename (`git mv`) `src/features/game-catalog/pages/GameCatalogPage.tsx` → `LatestGamesSection.tsx`, lalu rampingkan:

- Heading `h2` **"Game terbaru"** + deskripsi "Enam entri terbaru di katalog."
- `GameGrid` berisi `gamesByPostedAt.slice(0, 6)`.
- Di bawah grid: `Menampilkan X dari Y game` + text link **"Lihat semua game"** (`href={gamesPath()}`) dengan panah, gaya `text-sm font-medium text-ink-muted hover:text-brand-strong`.
- `EmptyState` tetap untuk katalog kosong.
- **Panel filter, hitungan `aria-live`, dan catatan "Filter aktif" dihapus dari sini.**

### 8. Halaman baru: `GameListPage`

File baru `src/features/game-catalog/pages/GameListPage.tsx`:

- `<main id="main" tabIndex={-1}>` — wajib, karena skip link dan fokus pindah-route bergantung pada `id="main"`.
- Breadcrumb `Katalog / Semua Game` (pola `GameDetailPage`).
- `h1` **"Semua Game"**.
- Panel filter genre & platform — **pindah apa adanya**, dengan satu perubahan: setiap `onSelect` mereset halaman:

```tsx
onSelect={() => setHashParams({ genre: item, page: null })}
```

- `GameGrid` berisi hasil filter yang dipotong `paginate(...)`.
- `EmptyState` kalau hasil filter kosong; pagination disembunyikan.
- `Pagination` kalau `pages > 1`.

Urutan hitung yang benar: **filter dulu → hitung `pages` dari hasil filter → `clampPage` → `paginate`**. Jangan clamp sebelum filter, karena jumlah halaman bergantung hasil filter.

Href pagination: `hashHref('/games', params, { page: n === 1 ? null : String(n) })` — halaman 1 tidak menulis `?page=1` agar URL bersih.

### 9. Routing di `App.tsx`

- Konstanta `LIST_PATH = '/games'`.
- Urutan cek: `path.startsWith(DETAIL_PREFIX)` → detail; `path === LIST_PATH` → `GameListPage`; selain itu → hero + `LatestGamesSection`.

  `/games` tidak bertabrakan dengan `/game/` karena detail butuh garis miring penutup.

- Judul dokumen: beranda `HasKelip — Katalog Game`; `/games` → `Semua Game — Katalog Game HasKelip`; detail tetap diurus `GameDetailPage`.
- **Perbaikan penting**: efek scroll-to-top + fokus saat ini bergantung pada `[path, slug]`. Pindah halaman lewat `?page=2` **tidak mengubah path**, jadi tanpa perubahan, daftar tidak scroll ke atas. Tambahkan halaman ke dependency:

```ts
const { path, params } = useHashRoute()
const page = params.get('page')

useEffect(() => { /* scroll + title + focus */ }, [path, page])
```

  Jangan pakai `params` mentah sebagai dependency: mengganti chip filter akan ikut memicu scroll ke atas yang mengganggu. Dengan `page` saja, pindah halaman scroll, ganti filter tidak.

### 10. `GameDetailPage.tsx`

Ganti markup grid "Game lain dengan genre sama" dengan `GameGrid`. Tidak ada perubahan perilaku.

## File yang disentuh

| File | Aksi |
| --- | --- |
| `.pages.yml` | Field `postedAt` + masuk `view.fields` |
| `src/features/game-catalog/lib/games.ts` | `postedAt?` di tipe, `gamesByPostedAt` |
| `src/features/game-catalog/lib/pagination.ts` | **Baru** |
| `src/features/router/lib/hash-route.ts` | `gamesPath()`, `hashHref()` |
| `src/features/game-catalog/components/GameGrid.tsx` | **Baru** |
| `src/features/game-catalog/components/Pagination.tsx` | **Baru** |
| `src/features/game-catalog/pages/GameCatalogPage.tsx` → `LatestGamesSection.tsx` | Rename + rampingkan |
| `src/features/game-catalog/pages/GameListPage.tsx` | **Baru** |
| `src/app/App.tsx` | Route `/games`, judul, dependency `page` |
| `src/features/game-catalog/pages/GameDetailPage.tsx` | Pakai `GameGrid` |

Dokumentasi setelah implementasi lolos verifikasi: `02-arsitektur.md` (peta URL, struktur folder, keputusan pagination), `06-routing-dan-detail.md` (`#/games` + `?page=`), `04-deploy.md` (baris `postedAt`), `09-rencana-selanjutnya.md`, `README.md`, `03-progres.md`.

## Verifikasi

Dengan 4 game, pagination (9/halaman) belum bisa diuji. Karena itu:

1. Tambah **sementara** ~7 file JSON dummy (`zz-test-1.json` … `zz-test-7.json`) dengan `postedAt` berbeda, uji, lalu **hapus** — pastikan tidak ikut ter-commit (`git status` sebelum commit).
2. `npm run build` + `npm run lint` → 0 error.

| Uji | Harapan |
| --- | --- |
| Beranda | tepat **6 kartu**, bukan 11 |
| Urutan beranda | `postedAt` terbaru di atas; yang kosong paling bawah |
| Text link | "Lihat semua game" di bawah grid → `#/games` |
| Halaman daftar | semua game tampil, `h1` "Semua Game" |
| Pagination | 2 halaman (9 + 2) |
| URL halaman 1 | tetap `#/games` (tanpa `?page=1`) |
| Deep link | `#/games?page=2` reload → tetap halaman 2 |
| Filter dari halaman 2 | klik genre → `page` hilang, kembali halaman 1 |
| Filter + pagination | `#/games?genre=Platformer&page=2` tetap membawa filter |
| Page di luar rentang | `?page=99` → halaman terakhir, tidak kosong/error |
| Pindah halaman | scroll ke atas |
| Ganti filter | **tidak** scroll ke atas |
| Detail | "Game lain dengan genre sama" tetap 3 kartu |
| 375px | `scrollWidth === innerWidth` |
| Keyboard | `aria-current="page"` benar, fokus pindah ke `main` |
| Judul dokumen | beranda / daftar / detail benar |

## Risiko & catatan

- **`postedAt` kosong di semua game** → urutan jatuh ke abjad judul. Beranda tetap 6 kartu, tidak error, hanya belum "terbaru".
- **`postedAt` salah format** → diperlakukan seperti kosong, bukan crash.
- **Rename `/games` nanti** mematikan link yang sudah dibagikan; putuskan sekarang.
- **Elipsis pagination** belum ada; perlu kalau game > ~60.
- **`.pages.yml` tipe `date`** belum teruji di dashboard ini; siapkan fallback `string` + regex.
