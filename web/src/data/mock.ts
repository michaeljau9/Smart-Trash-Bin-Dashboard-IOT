export type BinStatus = "empty" | "half" | "full" | "critical";

export interface SmartBin {
  id: string;
  name: string;
  location: string;
  zone: string;
  lat: number;
  lng: number;
  fillPercent: number;
  status: BinStatus;
  lastSync: string;
  pickupBy: string;
  threshold: number;
}

export interface HistoryEvent {
  id: string;
  binId: string;
  location: string;
  fillPercent: number;
  event: "reading" | "alert" | "pickup_done" | "on_chain";
  at: string;
  note: string;
}

export interface ChainRecord {
  binId: string;
  location: string;
  fillPercent: number;
  dataHash: string;
  txHash: string;
  blockNumber: number;
  measuredAt: string;
}

export const THRESHOLD = 80;

export function statusFromFill(fill: number): BinStatus {
  if (fill >= THRESHOLD) return fill >= 95 ? "critical" : "full";
  if (fill >= 45) return "half";
  return "empty";
}

export const bins: SmartBin[] = [
  {
    id: "BIN001",
    name: "Demo deck",
    location: "Spot prototype (deck)",
    zone: "Zona demo",
    lat: -6.204,
    lng: 106.785,
    fillPercent: 85,
    status: statusFromFill(85),
    lastSync: "2026-12-16T12:00:00+07:00",
    pickupBy: "2026-12-16T14:00:00+07:00",
    threshold: THRESHOLD,
  },
  {
    id: "BIN-GERBANG-01",
    name: "Tong A",
    location: "Gerbang Utama Kampus",
    zone: "Zona A",
    lat: -6.2,
    lng: 106.78,
    fillPercent: 82,
    status: statusFromFill(82),
    lastSync: "2026-12-16T11:42:00+07:00",
    pickupBy: "2026-12-16T15:00:00+07:00",
    threshold: THRESHOLD,
  },
  {
    id: "BIN-KANTIN-A",
    name: "Tong B",
    location: "Kantin A",
    zone: "Zona B",
    lat: -6.201,
    lng: 106.781,
    fillPercent: 45,
    status: statusFromFill(45),
    lastSync: "2026-12-16T11:38:00+07:00",
    pickupBy: "—",
    threshold: THRESHOLD,
  },
  {
    id: "BIN-PERPUSTAKAAN",
    name: "Tong C",
    location: "Perpustakaan",
    zone: "Zona C",
    lat: -6.199,
    lng: 106.779,
    fillPercent: 91,
    status: statusFromFill(91),
    lastSync: "2026-12-16T11:45:00+07:00",
    pickupBy: "2026-12-16T13:30:00+07:00",
    threshold: THRESHOLD,
  },
  {
    id: "BIN-LAB-TEKNIK",
    name: "Tong D",
    location: "Lab Teknik",
    zone: "Zona D",
    lat: -6.202,
    lng: 106.777,
    fillPercent: 28,
    status: statusFromFill(28),
    lastSync: "2026-12-16T11:35:00+07:00",
    pickupBy: "—",
    threshold: THRESHOLD,
  },
  {
    id: "BIN-PARKIR-B",
    name: "Tong E",
    location: "Parkir Motor B",
    zone: "Zona E",
    lat: -6.198,
    lng: 106.782,
    fillPercent: 67,
    status: statusFromFill(67),
    lastSync: "2026-12-16T11:40:00+07:00",
    pickupBy: "2026-12-17T08:00:00+07:00",
    threshold: THRESHOLD,
  },
  {
    id: "BIN-SPORT-HALL",
    name: "Tong F",
    location: "Sport Hall",
    zone: "Zona F",
    lat: -6.203,
    lng: 106.784,
    fillPercent: 76,
    status: statusFromFill(76),
    lastSync: "2026-12-16T11:41:00+07:00",
    pickupBy: "2026-12-16T18:00:00+07:00",
    threshold: THRESHOLD,
  },
];

export const history: HistoryEvent[] = [
  {
    id: "h1",
    binId: "BIN-PERPUSTAKAAN",
    location: "Perpustakaan",
    fillPercent: 91,
    event: "alert",
    at: "2026-12-16T11:45:00+07:00",
    note: "Level ≥ 80% — notifikasi ke petugas kebersihan",
  },
  {
    id: "h2",
    binId: "BIN-PERPUSTAKAAN",
    location: "Perpustakaan",
    fillPercent: 91,
    event: "on_chain",
    at: "2026-12-16T11:45:12+07:00",
    note: "Hash SHA-256 payload tersimpan di smart contract",
  },
  {
    id: "h3",
    binId: "BIN-GERBANG-01",
    location: "Gerbang Utama",
    fillPercent: 82,
    event: "alert",
    at: "2026-12-16T11:42:00+07:00",
    note: "Jadwal pengangkutan dipercepat",
  },
  {
    id: "h4",
    binId: "BIN-LAB-TEKNIK",
    location: "Lab Teknik",
    fillPercent: 28,
    event: "reading",
    at: "2026-12-16T11:35:00+07:00",
    note: "ESP32 + ultrasonic — kirim via Wi‑Fi",
  },
  {
    id: "h5",
    binId: "BIN-PARKIR-B",
    location: "Parkir Motor B",
    fillPercent: 67,
    event: "reading",
    at: "2026-12-16T11:40:00+07:00",
    note: "Update dashboard real-time (mock)",
  },
  {
    id: "h6",
    binId: "BIN-KANTIN-A",
    location: "Kantin A",
    fillPercent: 12,
    event: "pickup_done",
    at: "2026-12-16T08:10:00+07:00",
    note: "Pengosongan selesai — level reset",
  },
];

export const mockChainRecords: ChainRecord[] = [
  {
    binId: "BIN-PERPUSTAKAAN",
    location: "Perpustakaan",
    fillPercent: 91,
    dataHash:
      "0xa3f2c891e04b7d12c9e0088f4b2e6d1c88f90a1b2c3d4e5f6789012345678abcd",
    txHash: "0x9c4e…mock",
    blockNumber: 12,
    measuredAt: "2026-12-16T04:45:12.000Z",
  },
  {
    binId: "BIN-GERBANG-01",
    location: "Gerbang Utama",
    fillPercent: 82,
    dataHash:
      "0xb71e9d02f331ac44d5566778899aabbccddeeff0011223344556677889900aa",
    txHash: "0x1f8a…mock",
    blockNumber: 11,
    measuredAt: "2026-12-16T04:42:05.000Z",
  },
  {
    binId: "BIN-LAB-TEKNIK",
    location: "Lab Teknik",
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

export const statusDistribution = [
  { label: "Kosong", value: 1, color: "#0d9488" },
  { label: "Setengah", value: 3, color: "#4895ef" },
  { label: "Hampir penuh", value: 2, color: "#f4a261" },
];
