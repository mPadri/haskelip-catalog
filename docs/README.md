# Dokumentasi Proyek

Katalog game statis untuk channel **HasKelip**, di-deploy ke GitHub Pages.

## Daftar isi

| File | Isi |
| --- | --- |
| [01-setup.md](./01-setup.md) | Prasyarat, cara menjalankan, dan perintah npm |
| [02-arsitektur.md](./02-arsitektur.md) | Stack, struktur folder, alur data, brand, keputusan teknis |
| [03-progres.md](./03-progres.md) | Log progres per tahap dan rencana berikutnya |
| [04-deploy.md](./04-deploy.md) | Deploy ke GitHub Pages dan rencana integrasi CMS |
| [05-rencana-repo.md](./05-rencana-repo.md) | Rencana setup repo (belum dijalankan) |
| [06-routing-dan-detail.md](./06-routing-dan-detail.md) | Hash routing dan halaman detail game |
| [07-audit-ui.md](./07-audit-ui.md) | Hasil audit Web Interface Guidelines (12 temuan, 11 diperbaiki) |
| [08-alur-git.md](./08-alur-git.md) | Alur branch: kerja di `development`, rilis dari `main` |
| [09-rencana-selanjutnya.md](./09-rencana-selanjutnya.md) | Backlog / rencana sesi berikutnya |
| [10-beranda-terbaru-dan-pagination.md](./10-beranda-terbaru-dan-pagination.md) | Rencana beranda 6 game terbaru + halaman daftar berpaginasi (sudah dikerjakan) |

## Status singkat

- Scaffold: **selesai**
- Katalog + filter: **selesai**
- Branding HasKelip: **selesai**
- Light theme + audit kontras WCAG: **selesai**
- Halaman detail + hash routing: **selesai**
- Audit UI (Web Interface Guidelines): **selesai**, 11/12 diperbaiki
- Git lokal + remote GitHub (`mPadri/haskelip-catalog`): **selesai**
- Deploy GitHub Pages: **selesai** → https://mpadri.github.io/haskelip-catalog/
- Branch `development` untuk pengerjaan, `main` untuk rilis: **aktif** (lihat `08-alur-git.md`)
- CMS: **Pages CMS** — aktif dan terverifikasi (edit uji live, commit `0a53b09`); lihat `04-deploy.md`
- Beranda 6 game terbaru + halaman daftar `#/games` (filter + pagination): **selesai**
- Pencarian judul di `#/games` (`?q=`): **selesai**
- Test otomatis (Vitest): **selesai** — `games.ts`, `pagination.ts`, `search.ts`, `hash-route.ts`
- Tombol unduh di detail bisa lebih dari satu, label diisi dari CMS (`downloads[]`): **selesai**
- Konten: **entri dari CMS** (4 game contoh sudah dihapus lewat CMS; total 25 game per 2026-12-28)
- Catatan: CMS commit langsung ke `main`, jadi sinkronkan `main` → `development` sebelum mulai kerja

Screenshot: [katalog desktop](./screenshot-katalog.png) · [katalog mobile](./screenshot-katalog-mobile.png) · [detail desktop](./screenshot-detail.png) · [detail mobile](./screenshot-detail-mobile.png)
