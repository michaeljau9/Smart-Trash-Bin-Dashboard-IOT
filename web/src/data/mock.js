export const THRESHOLD = 80;

export function statusFromFill(fill) {
  if (fill >= THRESHOLD) return fill >= 95 ? "critical" : "full";
  if (fill >= 45) return "half";
  return "empty";
}

const ZONE = "Zona demo";

export const bins = [
  {
    id: "BIN001",
    name: "Titik 1",
    location: "Gerbang utara",
    zone: ZONE,
    lat: -6.2,
    lng: 106.78,
    fillPercent: 85,
    status: statusFromFill(85),
    lastSync: "2026-12-16T12:00:00+07:00",
    pickupBy: "2026-12-16T14:00:00+07:00",
    threshold: THRESHOLD,
  },
  {
    id: "BIN002",
    name: "Titik 2",
    location: "Kantin A",
    zone: ZONE,
    lat: -6.201,
    lng: 106.781,
    fillPercent: 45,
    status: statusFromFill(45),
    lastSync: "2026-12-16T11:38:00+07:00",
    pickupBy: "—",
    threshold: THRESHOLD,
  },
  {
    id: "BIN003",
    name: "Titik 3",
    location: "Perpustakaan",
    zone: ZONE,
    lat: -6.199,
    lng: 106.779,
    fillPercent: 91,
    status: statusFromFill(91),
    lastSync: "2026-12-16T11:45:00+07:00",
    pickupBy: "2026-12-16T13:30:00+07:00",
    threshold: THRESHOLD,
  },
  {
    id: "BIN004",
    name: "Titik 4",
    location: "Lab teknik",
    zone: ZONE,
    lat: -6.202,
    lng: 106.777,
    fillPercent: 28,
    status: statusFromFill(28),
    lastSync: "2026-12-16T11:35:00+07:00",
    pickupBy: "—",
    threshold: THRESHOLD,
  },
  {
    id: "BIN005",
    name: "Titik 5",
    location: "Parkir motor B",
    zone: ZONE,
    lat: -6.198,
    lng: 106.782,
    fillPercent: 67,
    status: statusFromFill(67),
    lastSync: "2026-12-16T11:40:00+07:00",
    pickupBy: "2026-12-17T08:00:00+07:00",
    threshold: THRESHOLD,
  },
  {
    id: "BIN006",
    name: "Titik 6",
    location: "Sport hall",
    zone: ZONE,
    lat: -6.203,
    lng: 106.784,
    fillPercent: 76,
    status: statusFromFill(76),
    lastSync: "2026-12-16T11:41:00+07:00",
    pickupBy: "2026-12-16T18:00:00+07:00",
    threshold: THRESHOLD,
  },
  {
    id: "BIN007",
    name: "Titik 7",
    location: "Gedung rektorat",
    zone: ZONE,
    lat: -6.204,
    lng: 106.785,
    fillPercent: 52,
    status: statusFromFill(52),
    lastSync: "2026-12-16T11:30:00+07:00",
    pickupBy: "—",
    threshold: THRESHOLD,
  },
];

export const history = [
  {
    id: "h1",
    binId: "BIN003",
    location: "Perpustakaan",
    fillPercent: 91,
    event: "alert",
    at: "2026-12-16T11:45:00+07:00",
    note: "Level ≥ 80% — notifikasi ke petugas kebersihan",
  },
  {
    id: "h2",
    binId: "BIN003",
    location: "Perpustakaan",
    fillPercent: 91,
    event: "on_chain",
    at: "2026-12-16T11:45:12+07:00",
    note: "Hash SHA-256 payload tersimpan di smart contract",
  },
  {
    id: "h3",
    binId: "BIN001",
    location: "Gerbang utara",
    fillPercent: 85,
    event: "alert",
    at: "2026-12-16T11:42:00+07:00",
    note: "Jadwal pengangkutan dipercepat",
  },
  {
    id: "h4",
    binId: "BIN004",
    location: "Lab teknik",
    fillPercent: 28,
    event: "reading",
    at: "2026-12-16T11:35:00+07:00",
    note: "ESP32 + ultrasonic — kirim via Wi‑Fi",
  },
  {
    id: "h5",
    binId: "BIN005",
    location: "Parkir motor B",
    fillPercent: 67,
    event: "reading",
    at: "2026-12-16T11:40:00+07:00",
    note: "Update dashboard (mock)",
  },
  {
    id: "h6",
    binId: "BIN002",
    location: "Kantin A",
    fillPercent: 12,
    event: "pickup_done",
    at: "2026-12-16T08:10:00+07:00",
    note: "Pengosongan selesai — level reset",
  },
];

export const mockChainRecords = [
  {
    binId: "BIN003",
    location: "Perpustakaan",
    fillPercent: 91,
    dataHash:
      "0xa3f2c891e04b7d12c9e0088f4b2e6d1c88f90a1b2c3d4e5f6789012345678abcd",
    txHash: "0x9c4e…mock",
    blockNumber: 12,
    measuredAt: "2026-12-16T04:45:12.000Z",
  },
  {
    binId: "BIN001",
    location: "Gerbang utara",
    fillPercent: 85,
    dataHash:
      "0xb71e9d02f331ac44d5566778899aabbccddeeff0011223344556677889900aa",
    txHash: "0x1f8a…mock",
    blockNumber: 11,
    measuredAt: "2026-12-16T04:42:05.000Z",
  },
  {
    binId: "BIN004",
    location: "Lab teknik",
    fillPercent: 28,
    dataHash:
      "0xc02ab155e77899f4a3b1c2d3e4f5061728394a5b6c7d8e9f00112233445566",
    txHash: "0x7de2…mock",
    blockNumber: 10,
    measuredAt: "2026-12-16T04:35:00.000Z",
  },
];

export const fillTrend = [
  { jam: "07:00", avg: 42 },
  { jam: "09:00", avg: 55 },
  { jam: "11:00", avg: 63 },
  { jam: "13:00", avg: 58 },
  { jam: "15:00", avg: 71 },
  { jam: "17:00", avg: 68 },
];
