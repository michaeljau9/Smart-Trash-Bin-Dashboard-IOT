# Dashboard IOT — Smart Trash Bin

UI monitoring tong sampah pintar (mock data), selaras konsep **3-layer IoT** dari materi kuliah:

1. **Perception** — ESP32 + sensor ultrasonic (level sampah)
2. **Network** — Wi‑Fi / HTTP atau MQTT
3. **Application** — dashboard ini + notifikasi petugas

## Kenapa ada blockchain?

Bukan untuk bayar-bayar. **Smart contract** `TrashBinLog` menyimpan **hash SHA-256** dari payload sensor (id tong, % isi, timestamp, dll.) supaya ada **jejak audit** yang sulit dimanipulasi — mirip pola di materi *Blockchain IoT / smart city* (integritas data & governance).

Alur singkat:

```text
ESP32 → payload JSON → SHA-256 → logReading() on-chain → dashboard tampilkan hash & tx
```

---

## Jalankan dashboard (UI)

```bash
cd web
npm install
npm run dev
```

Buka URL yang muncul di terminal (biasanya `http://localhost:5173`).

Build production:

```bash
npm run build
npm run preview
```

---

## Jalankan blockchain lokal (Hardhat) — ikuti alur PPT

Butuh **2 terminal** (plus terminal ketiga untuk deploy/test).

### Terminal 1 — node lokal (biarkan jalan)

```bash
cd blockchain
npm install
npx hardhat node
```

Tunggu sampai muncul `http://127.0.0.1:8545` dan daftar akun test.

### Terminal 2 — compile & deploy

```bash
cd blockchain
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost
```

Deploy juga nulis `blockchain/deployed.local.json` — script `testStore` / `seed` baca file itu otomatis. Kalau node masih fresh, contoh address: `0x5FbDB2315678afecb367f032d93F642f64180aa3`.

### Terminal 2 (lanjut) — tes simpan 1 log

```bash
npx hardhat run scripts/testStore.js --network localhost
```

Harapan output: `using contract`, `tx sent`, `tx mined`, `count`, plus isi `record[last]`.

### Seed beberapa lokasi + export ke dashboard

```bash
npm run seed
```

Ini menulis `web/public/chain-records.json`. Refresh dashboard — panel **Blockchain audit trail** pakai data asli dari chain.

---

## Struktur repo

```text
blockchain/     Hardhat + TrashBinLog.sol + scripts
web/            React + Vite + Tailwind dashboard
```

---

## Cek rutin (biar ga error diam-diam)

```bash
cd web && npm run check
cd ../blockchain && npm run check
```

Kalau mau tes chain end-to-end (butuh `npx hardhat node` jalan):

```bash
cd blockchain
npm run deploy:local && npm run test:store && npm run seed
```

---

## Catatan

- Threshold penuh default: **80%** (sesuai skenario notifikasi di deck smart trash bin).
- Tanpa Hardhat, UI tetap jalan pakai mock chain di `web/src/data/mock.ts`.
