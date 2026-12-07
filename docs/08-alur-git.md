# Alur Git & Branch

Model sederhana: kerja di `development`, rilis dari `main`.

## Branch

| Branch | Fungsi | Deploy |
| --- | --- | --- |
| `main` | Produksi. Selalu stabil & sama dengan yang live. | Ya — push ke `main` memicu workflow Pages. |
| `development` | Pengerjaan harian. | Tidak — workflow hanya `branches: [main]`. |

## Alur harian

```bash
# pastikan di development
git switch development

# ...kerjakan perubahan...
npm run lint
npm run build

git add -A
git commit -m "feat: ..."
git push origin development
```

Push ke `development` **tidak** men-deploy apa pun. Untuk mencoba hasil, jalankan `npm run dev` lokal atau `npm run preview` setelah `npm run build`.

## Rilis ke produksi

Setelah `development` oke dan build bersih:

```bash
# opsi A — PR di GitHub (disarankan, ada riwayat review)
#   buka PR development -> main, lalu merge

# opsi B — merge lokal
git switch main
git pull origin main
git merge --no-ff development
git push origin main
```

Setelah `main` di-push, workflow *Deploy to GitHub Pages* otomatis build & deploy ke https://mpadri.github.io/haskelip-catalog/.

## Prinsip

- Jangan commit langsung ke `main` saat masih mengerjakan sesuatu — lewat `development` dulu.
- `main` harus selalu lolos `npm run lint` + `npm run build` sebelum di-push.
- Jaga `development` tetap sinkron dengan `main` (`git merge main` / rebase) agar konflik kecil.
- Opsional: aktifkan branch protection untuk `main` di **Settings → Branches** (wajib PR + status check) supaya tidak ada push langsung.
