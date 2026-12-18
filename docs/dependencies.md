# Keputusan Arsitektur Pengelolaan Dependensi (`docs/dependencies.md`)

## Studi Kasus 1 — Solusi Konflik Dependensi ("Dependency Hell")

### 1. Skenario Masalah
Dua layanan berjalan pada host/server yang sama tetapi memerlukan versi major library yang bertabrakan (breaking change):
- **Service A** membutuhkan `libX@1.x`
- **Service B** membutuhkan `libX@2.x`

### 2. Identifikasi Konflik
Pemeriksaan awal dilakukan pada masing-masing direktori proyek:
```bash
cd service-a && npm ls libX
cd service-b && npm ls libX
```

### 3. Strategi yang Dipilih: Isolasi Container Per-Service (Docker Multi-Container)
```
[ Host Server ]
 ├── Container: service-a  --> /app/node_modules/libX@1.x (Dockerfile terpisah)
 └── Container: service-b  --> /app/node_modules/libX@2.x (Dockerfile terpisah)
```
Konfigurasi contoh isolasi tersedia di `docs/studi-kasus-1/service-a/Dockerfile`, `docs/studi-kasus-1/service-b/Dockerfile`, dan `docs/studi-kasus-1/docker-compose.yml`.

### 4. Analisis Trade-Off Strategi
| Strategi | Kelebihan | Kekurangan | Kelayakan |
| :--- | :--- | :--- | :--- |
| **Isolasi Container** *(Dipilih)* | Zero konflik dependensi, rilis & skalabilitas independen, kompatibel dengan multi-stage `npm ci` | Overhead RAM/disk container (~40–60 MB/service dengan Alpine) | **Direkomendasikan** untuk production |
| **Monorepo (`npm workspaces`)** | Satu repositori & sharing package internal rapi | Hoisting masih bisa memicu konflik versi jika berbagi runtime/singleton | Cocok jika dua service sepakat upgrade bertahap |
| **`resolutions` / `overrides`** | Cepat memaksa satu versi global | Berisiko runtime crash jika API `libX@1.x` vs `2.x` breaking change | Hanya darurat bila 1 runtime tunggal |
