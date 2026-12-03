# Routing & Halaman Detail

## Kenapa hash routing

GitHub Pages menyajikan file statis apa adanya. Untuk URL seperti `/game/hollow-knight`, server akan mencari file `game/hollow-knight/index.html` dan mengembalikan **404** — karena itu semua SPA di GitHub Pages butuh trik `404.html` atau memakai hash.

Keputusan: **hash routing** (`#/game/<slug>`).

| Kebutuhan | Hash routing |
| --- | --- |
| Reload / buka langsung | aman di Pages |
| Bookmark & share | bisa (URL lengkap ikut hash) |
| Tombol back/forward | berfungsi normal |
| Dependency tambahan | tidak ada |
| URL terlihat bersih | tidak (ada `#/`) |

Kalau nanti pindah ke hosting yang mendukung rewrite (Netlify/Vercel/Cloudflare Pages), `useHashRoute` bisa diganti `BrowserRouter` tanpa mengubah komponen halaman.

## Peta URL

| URL | Halaman |
| --- | --- |
| `/` atau `/#/` | Katalog (hero + daftar game) |
| `/#/game/<slug>` | Detail game |
| `/#/game/<slug-tidak-ada>` | Halaman "Game tidak ditemukan" |

## Implementasi

`src/features/router/lib/hash-route.ts` — sekitar 30 baris:

- `useHashRoute()` → mengembalikan path dari `location.hash`, ikut berubah saat event `hashchange`.
- `gamePath(slug)` → `#/game/<slug>`
- `homePath()` → `#/`

`src/app/App.tsx` membaca path, memotong prefix `/game/`, lalu merender `GameDetailPage` atau `GameCatalogPage`. Efek sampingnya:

- `window.scrollTo(0, 0)` setiap path berubah.
- `document.title` direset ke judul katalog saat kembali ke beranda (detail mengatur judulnya sendiri).

## Detail kartu → halaman

Kartu memakai **stretched link**: anchor di dalam `<h3>` direntangkan dengan pseudo-element `after:absolute after:inset-0`, sehingga seluruh area kartu bisa diklik.

- Tombol **Unduh** diberi `relative z-10` agar tetap bisa diklik dan membuka tab baru.
- Anchor tetap berupa `<a href>` sungguhan → Cmd/Ctrl+click, middle-click, dan menu "open in new tab" berfungsi.
- Fokus keyboard menampilkan ring di seluruh kartu lewat `has-[:focus-visible]:ring-*`.

## Catatan aksesibilitas

- Skip link diubah dari `<a href="#main">` menjadi `<button>` yang memfokuskan `<main>`. Kalau tetap memakai anchor, hash `#main` akan **menimpa** route dan melempar pengguna keluar dari halaman detail.
- Ketiga elemen `<main>` (katalog, detail, 404) punya `tabIndex={-1}` agar bisa menerima fokus dari skip link.
- Logo header mengarah ke `homePath()`, bukan `BASE_URL`, karena `BASE_URL` bukan route.

## Field konten baru

`content/games/*.json` sekarang mendukung field opsional:

```json
{
  "longDescription": "2–4 paragraf tentang game.",
  "highlights": ["Poin menarik 1", "Poin menarik 2"],
  "channelVideos": [
    { "title": "Judul video", "url": "https://youtube.com/..." }
  ]
}
```

Semua opsional. Kalau tidak diisi, detail memakai `description` dan bagian terkait tidak dirender. Tipe ada di `src/features/game-catalog/lib/games.ts`.
