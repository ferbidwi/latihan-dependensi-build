# Standar Pengelolaan Dependensi & Build (Minggu 13)

**Nama**: Febri Dwi Hardiyono  
**NIM**: E41251208  
**Golongan**: D  

Repositori ini mendemonstrasikan penerapan standar pengelolaan dependensi dan build yang *reproducible* untuk aplikasi Node.js/Express:
- **Pinning Versi Eksak & Lockfile**: `package.json` menyematkan versi eksak (`"express": "4.22.3"` setelah remediasi audit dari `4.18.2`), dan `package-lock.json` selalu di-commit ke Git.
- **Runtime Consistency**: `.nvmrc` (`20.11.1`) dibaca langsung oleh GitHub Actions (`node-version-file: '.nvmrc'`).
- **Docker Multi-Stage Build**: `Dockerfile` memisahkan tahap `builder` (`COPY package*.json ./` sebelum source + `npm ci --omit=dev`) dan tahap `runner` non-root (`appuser`).
- **CI Pipeline 4 Job**: `.github/workflows/ci.yml` menjalankan `build`, `test`, `security-audit`, dan `docker-build` dengan `concurrency` cancel-in-progress.
- **Automated Security & Docs**: `.github/dependabot.yml`, `CHANGELOG.md`, `docs/dependencies.md`, dan `docs/studi-kasus-1/`.

## Perintah Lokal
```bash
npm ci
npm run check
npm test
npm audit
```
