# Katalog Game

Katalog game statis dengan tautan unduhan resmi, dibangun dengan Vite + React + TypeScript + Tailwind CSS v4 dan di-deploy ke GitHub Pages.

## Mulai cepat

```bash
npm install
npm run dev
```

Buka http://localhost:5173.

```bash
npm run build      # typecheck + build ke dist/
npm run preview    # sajikan hasil build
npm run typecheck  # cek tipe saja
npm run lint       # oxlint
npm test           # Vitest (unit test)
```

## Menambah game

Cara termudah: lewat [Pages CMS](https://app.pagescms.org) — config ada di `.pages.yml`, panduan di [`docs/04-deploy.md`](docs/04-deploy.md#pages-cms).

Manual: tambah file JSON di `content/games/<slug>.json`. **Nama file menentukan URL game** (`celeste.json` → `#/game/celeste`); tidak ada field `slug` di JSON. Skema lengkap di [`docs/01-setup.md`](docs/01-setup.md).

## Dokumentasi

- [`docs/01-setup.md`](docs/01-setup.md) — prasyarat, perintah, catatan Windows/PowerShell
- [`docs/02-arsitektur.md`](docs/02-arsitektur.md) — stack, struktur folder, alur data, keputusan teknis
- [`docs/03-progres.md`](docs/03-progres.md) — log progres
- [`docs/04-deploy.md`](docs/04-deploy.md) — GitHub Pages dan rencana CMS

## Deploy

Push ke `main`, lalu set **Settings → Pages → Source: GitHub Actions**. Workflow ada di `.github/workflows/deploy.yml`.
