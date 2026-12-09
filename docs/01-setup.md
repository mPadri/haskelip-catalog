# Setup Lokal

## Prasyarat

- Node.js 20.19+ atau 22.12+ (terpasang: v24.14.1)
- npm 10+ (terpasang: 11.11.0)
- Git (terpasang: 2.53.0)

Tidak ada tool global yang perlu di-install. Semua dependency ada di `package.json`.

## Catatan Windows / PowerShell

Script npm memakai `.ps1`, dan di mesin ini execution policy memblokirnya. Pilih salah satu:

```powershell
# Opsi 1: izinkan script lokal satu kali
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned

# Opsi 2: pakai .cmd secara eksplisit
npm.cmd run dev
```

Skill Command Code juga bisa dipanggil lewat `cmdc` (bukan `cmd`, yang bentrok dengan `cmd.exe`).

## Perintah

```bash
npm install        # pasang dependency
npm run dev        # dev server (http://localhost:5173)
npm run build      # typecheck + build produksi ke dist/
npm run typecheck  # tsc -b saja
npm run lint       # oxlint
npm test           # Vitest (unit test)
npm run preview    # sajikan hasil build (http://localhost:4173)
```

## Verifikasi visual (agent-browser)

`agent-browser` terpasang sebagai **devDependency proyek ini saja** (tidak global), beserta Chrome 158 di `~/.agent-browser/browsers`.

```bash
npm run build
npm run preview -- --port 4173          # terminal lain
npx agent-browser open http://localhost:4173/
npx agent-browser snapshot -i           # struktur aksesibilitas + ref @eN
npx agent-browser screenshot --full out.png
npx agent-browser close
```

Catatan di PowerShell: bungkus ref dengan kutip (`'@e11'`), jika tidak `@` dibaca sebagai splatting.

## Menambah game

Lewat [Pages CMS](https://app.pagescms.org) (lihat [`04-deploy.md`](./04-deploy.md#pages-cms)) atau manual:

1. Buat file baru di `content/games/<slug>.json`.
2. **Nama file = URL game.** Loader menurunkan `slug` dari nama file (`src/features/game-catalog/lib/games.ts`), jadi `celeste.json` → `#/game/celeste`. Tidak ada field `slug` di JSON. Ganti nama file = ganti URL.
3. Jalankan `npm run dev` — game langsung muncul tanpa mengubah kode.

Nama file harus huruf kecil, angka, dan strip saja. Rename file akan mematikan link lama yang sudah tersebar, jadi tentukan slug sekali dan jangan diubah.

Field yang wajib ada:

```json
{
  "title": "Judul Game",
  "description": "Deskripsi singkat.",
  "genre": "Platformer",
  "platforms": ["PC", "Switch"],
  "releaseYear": 2024,
  "developer": "Nama Studio",
  "downloads": [
    { "label": "Steam", "url": "https://contoh.com/unduh" }
  ],
  "featured": false
}
```

`downloads` adalah daftar tombol unduh di halaman detail — boleh lebih dari satu. Tiap item punya `label` (teks tombol, diisi bebas) dan `url`. Minimal satu.

Field opsional: `longDescription`, `highlights[]`, `channelVideos[]` (`title` + `url`).
