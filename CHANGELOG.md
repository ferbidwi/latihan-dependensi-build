# Changelog

Seluruh perubahan penting pada dependensi, keamanan, dan konfigurasi build didokumentasikan pada berkas ini.

## [1.0.1] - 2026-12-18

### Security & Dependencies
- Menghapus dependensi latihan rentan `lodash@4.17.15` (`npm uninstall lodash`).
- Memperbarui `express` ter-pin exact dari `4.18.2` ke `4.22.3` melalui branch terkontrol untuk menambal 7 kerentanan pada paket transitif (`body-parser`, `cookie`, `path-to-regexp`, `qs`, `send`, `serve-static`) hingga `npm audit` melaporkan `0 vulnerabilities`.
- Menambahkan konfigurasi `.github/dependabot.yml` untuk pemantauan rutin mingguan npm & Docker base image.

### CI/CD & Testing
- Menambahkan `tests/app.test.js` dan workflow GitHub Actions 4-job (`build`, `test`, `security-audit`, `docker-build`) menggunakan `.nvmrc` (`20.11.1`) dan `npm ci`.
- Menambahkan dokumentasi studi kasus di `docs/dependencies.md` dan `docs/studi-kasus-1/`.

## [1.0.0] - 2026-12-18

### Added
- Inisialisasi repositori standar dengan `package.json` (`express` pinned `4.18.2`), `package-lock.json` ter-commit, `.nvmrc` (`20.11.1`), `.gitignore`, `index.js`, dan `Dockerfile` multi-stage berbasis `npm ci`.
