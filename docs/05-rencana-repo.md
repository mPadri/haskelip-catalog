# Rencana Setup Repo (belum dijalankan)

Status: **draft — hanya catatan, belum ada perintah yang dijalankan.**

## 1. Inisialisasi Git lokal

```bash
cd d:\Docs\Projects\website
git init -b main
git add .
git commit -m "chore: scaffold katalog game HasKelip"
```

Yang ikut ter-commit: `src/`, `content/`, `public/`, `docs/`, konfigurasi, `package.json`, `package-lock.json`.
Yang tidak ikut: `node_modules/`, `dist/`, `*.local` (sudah ada di `.gitignore`).

## 2. Buat repo di GitHub

```bash
# dengan GitHub CLI (perlu install gh + login)
gh repo create haskelip-catalog --public --source=. --remote=origin --push

# tanpa gh: buat repo kosong di web, lalu
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

## 3. Aktifkan GitHub Pages

1. **Settings → Pages → Build and deployment → Source: GitHub Actions**
2. Push ke `main` memicu `.github/workflows/deploy.yml` (lint → build → upload → deploy).
3. URL hasil: `https://<user>.github.io/<repo>/`

## 4. Yang perlu dicek setelah deploy

- [ ] Logo di header tetap di dalam situs (sudah pakai `import.meta.env.BASE_URL`).
- [ ] Tidak ada request 404 untuk `favicon.svg`.
- [ ] Tautan YouTube/Instagram/TikTok membuka tab baru dengan benar.
- [ ] Halaman tampil benar di mobile (viewport 375px).
- [ ] `npm ci` di CI berhasil (lockfile sudah sinkron dengan `package.json`).

## 5. Opsional

- Custom domain: tambah `public/CNAME` berisi domain, lalu set DNS.
- `pprotein`/preview branch: tambahkan workflow terpisah bila perlu.
- Rename repo: sesuaikan juga `<repo>` di URL; `base: './'` tidak perlu diubah.

## Catatan

- `agent-browser` adalah devDependency. CI tidak membutuhkannya untuk build, tapi `npm ci` tetap memasangnya (2 paket kecil).
- Repo ini belum punya remote maupun `.git`, jadi semua langkah di atas masih menunggu persetujuan.
