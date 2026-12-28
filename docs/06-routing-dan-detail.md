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
| `/` atau `/#/` | Beranda (hero + 6 game terbaru) |
| `/#/games` | Daftar semua game (filter + pagination) |
| `/#/games?genre=…&platform=…&q=…&page=…` | Daftar terfilter / dicari (judul) / halaman tertentu |
| `/#/game/<slug>` | Detail game |
| `/#/game/<slug-tidak-ada>` | Halaman "Game tidak ditemukan" |

## Implementasi

`src/features/router/lib/hash-route.ts` — sekitar 30 baris:

- `useHashRoute()` → mengembalikan path + `params` (query string) dari `location.hash`, ikut berubah saat event `hashchange`.
- `gamePath(slug)` → `#/game/<slug>`
- `gamesPath()` → `#/games`
- `homePath()` → `#/`
- `hashHref(path, params, updates)` → href yang mempertahankan query string (dipakai pagination agar filter dan `?q=` tidak hilang)
- `replaceHashParams(updates)` → mengubah query string lewat `history.replaceState` (plus dispatch event `hashchange`), dipakai kotak pencarian agar tiap ketikan tidak menambah history entry

`src/app/App.tsx` membaca path dan memotong prefix `/game/`. Urutan render: `path` berawalan `/game/` → `GameDetailPage`; `path === '/games'` → `GameListPage`; selain itu → hero + `LatestGamesSection`. Detail mengatur judulnya sendiri. Efek sampingnya:

- `window.scrollTo(0, 0)` saat `path` **atau** `page` berubah — pindah halaman daftar scroll ke atas, ganti filter tidak.
- `document.title`: beranda `HasKelip — Katalog Game`; `#/games` → `Semua Game — Katalog Game HasKelip`.
- Efek scroll + fokus dilewati saat `document.activeElement` adalah input/textarea — mencegah fokus direbut saat pengguna mengetik pencarian (mis. perubahan `page` saat query berubah).

## Detail kartu → halaman

Kartu memakai **stretched link**: anchor di dalam `<h3>` direntangkan dengan pseudo-element `after:absolute after:inset-0`, sehingga seluruh area kartu bisa diklik.

- Tombol unduh ada di halaman detail (bisa lebih dari satu), bukan di kartu; seluruh kartu menuju detail.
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
