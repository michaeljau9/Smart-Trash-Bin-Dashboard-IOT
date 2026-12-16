import { useEffect, useMemo, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Blocks,
  MapPin,
  Recycle,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import clsx from "clsx";
import {
  bins,
  fillTrend,
  history,
  mockChainRecords,
  statusDistribution,
  type BinStatus,
  type ChainRecord,
  type SmartBin,
} from "./data/mock";
import { SystemFlow } from "./components/SystemFlow";

const statusLabel: Record<BinStatus, string> = {
  empty: "Kosong",
  half: "Setengah",
  full: "Hampir penuh",
  critical: "Penuh",
};

const statusStyles: Record<BinStatus, string> = {
  empty: "bg-mint/15 text-mint border-mint/30",
  half: "bg-sky/15 text-sky border-sky/30",
  full: "bg-amber/15 text-amber border-amber/30",
  critical: "bg-coral/15 text-coral border-coral/30",
};

function formatTime(iso: string) {
  if (iso === "—") return "—";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function shortHash(hash: string) {
  if (hash.length < 14) return hash;
  return `${hash.slice(0, 10)}…${hash.slice(-6)}`;
}

function FillBar({ value }: { value: number }) {
  const color =
    value >= 80 ? "#e76f51" : value >= 45 ? "#4895ef" : "#0d9488";
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}

function BinCard({ bin }: { bin: SmartBin }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-100 bg-card p-4 shadow-soft"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            {bin.zone}
          </p>
          <h3 className="font-display text-lg font-semibold text-ink">
            {bin.location}
          </h3>
          <p className="text-xs text-muted">{bin.id}</p>
        </div>
        <span
          className={clsx(
            "rounded-full border px-2.5 py-1 text-xs font-medium",
            statusStyles[bin.status],
          )}
        >
          {statusLabel[bin.status]}
        </span>
      </div>
      <div className="mb-2 flex items-end justify-between">
        <span className="font-display text-3xl font-bold text-ink">
          {bin.fillPercent}%
        </span>
        <span className="text-xs text-muted">isi tong</span>
      </div>
      <FillBar value={bin.fillPercent} />
      <dl className="mt-4 grid gap-2 text-sm">
        <div className="flex justify-between gap-2">
          <dt className="text-muted">Sync terakhir</dt>
          <dd className="text-right font-medium">{formatTime(bin.lastSync)}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted">Target angkut</dt>
          <dd className="text-right font-medium text-coral">
            {bin.pickupBy === "—" ? "Belum perlu" : formatTime(bin.pickupBy)}
          </dd>
        </div>
      </dl>
    </motion.article>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(bins[0]?.id ?? null);
  const [chainRecords, setChainRecords] =
    useState<ChainRecord[]>(mockChainRecords);
  const [contractAddr, setContractAddr] = useState<string | null>(null);

  useEffect(() => {
    fetch("/chain-records.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.records?.length) {
          setChainRecords(data.records);
          setContractAddr(data.contractAddress ?? null);
        }
      })
      .catch(() => {});
  }, []);

  const selected = useMemo(
    () => bins.find((b) => b.id === selectedId) ?? bins[0],
    [selectedId],
  );

  const needPickup = bins.filter((b) => b.fillPercent >= b.threshold).length;
  const avgFill = Math.round(
    bins.reduce((s, b) => s + b.fillPercent, 0) / bins.length,
  );

  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-slate-200/80 bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint/15 text-mint">
              <Recycle className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Smart Trash Bin Monitor
              </h1>
              <p className="text-sm text-muted">
                Layer aplikasi — monitoring & notifikasi petugas kebersihan
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1.5 font-medium text-mint">
              IoT: ESP32 + ultrasonic
            </span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium text-ink">
              Blockchain: audit log SHA-256
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Trash2,
              label: "Total tong",
              value: bins.length,
              accent: "text-sky",
            },
            {
              icon: Activity,
              label: "Rata-rata isi",
              value: `${avgFill}%`,
              accent: "text-mint",
            },
            {
              icon: MapPin,
              label: "Perlu diangkut",
              value: needPickup,
              accent: "text-coral",
            },
            {
              icon: Blocks,
              label: "Log on-chain",
              value: chainRecords.length,
              accent: "text-amber",
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-slate-100 bg-card p-5 shadow-soft"
            >
              <stat.icon className={clsx("mb-3 h-5 w-5", stat.accent)} />
              <p className="text-sm text-muted">{stat.label}</p>
              <p className="font-display text-2xl font-bold text-ink">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </section>

        <SystemFlow />

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-ink">
                Lokasi tong sampah
              </h2>
              <p className="text-sm text-muted">Klik kartu untuk highlight</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {bins.map((bin) => (
                <button
                  key={bin.id}
                  type="button"
                  onClick={() => setSelectedId(bin.id)}
                  className={clsx(
                    "text-left transition",
                    selected?.id === bin.id && "ring-2 ring-mint/40 ring-offset-2 ring-offset-surface rounded-2xl",
                  )}
                >
                  <BinCard bin={bin} />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-card p-5 shadow-soft">
            <h2 className="font-display text-lg font-semibold text-ink">
              Peta ringkas
            </h2>
            <p className="mb-4 text-sm text-muted">
              Koordinat mock — fokus tampilan UI
            </p>
            <Card className="relative aspect-square overflow-hidden rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4">
              {bins.map((bin) => (
                <motion.span
                  key={bin.id}
                  title={bin.location}
                  className={clsx(
                    "absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow",
                    bin.fillPercent >= 80 ? "bg-coral" : "bg-mint",
                    selected?.id === bin.id && "ring-2 ring-ink/30 scale-125",
                  )}
                  style={{
                    left: `${30 + ((bin.lng - 106.777) * 800)}%`,
                    top: `${40 + ((bin.lat + 6.201) * 800)}%`,
                  }}
                  animate={{ scale: selected?.id === bin.id ? 1.35 : 1 }}
                />
              ))}
              {selected && (
                <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-white/95 p-3 text-xs shadow-sm">
                  <p className="font-semibold text-ink">{selected.location}</p>
                  <p className="text-muted">Angkut: {formatTime(selected.pickupBy)}</p>
                </div>
              )}
            </Card>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <ChartCard title="Tren rata-rata isi (hari ini)" subtitle="Animasi area chart">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={fillTrend}>
                <defs>
                  <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0d9488" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="jam" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <YAxis unit="%" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="avg"
                  stroke="#0d9488"
                  strokeWidth={2}
                  fill="url(#fillGrad)"
                  isAnimationActive
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Distribusi status" subtitle="Per kategori threshold 80%">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    dataKey="value"
                    nameKey="label"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={4}
                    isAnimationActive
                  >
                    {statusDistribution.map((entry) => (
                      <Cell key={entry.label} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <ul className="space-y-2 text-sm">
                {statusDistribution.map((s) => (
                  <li key={s.label} className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="text-muted">{s.label}</span>
                    <span className="font-semibold text-ink">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ChartCard>
        </section>

        <section className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ChartCard
              title="History aktivitas"
              subtitle="Bacaan sensor, alert, pengosongan, anchoring blockchain"
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-muted">
                      <th className="pb-3 pr-4">Waktu</th>
                      <th className="pb-3 pr-4">Lokasi</th>
                      <th className="pb-3 pr-4">Level</th>
                      <th className="pb-3">Catatan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b border-slate-50 last:border-0"
                      >
                        <td className="py-3 pr-4 whitespace-nowrap text-muted">
                          {formatTime(row.at)}
                        </td>
                        <td className="py-3 pr-4 font-medium">{row.location}</td>
                        <td className="py-3 pr-4">{row.fillPercent}%</td>
                        <td className="py-3 text-muted">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ChartCard>
          </div>

          <div className="lg:col-span-2">
            <ChartCard
              title="Blockchain audit trail"
              subtitle="Smart contract TrashBinLog (Hardhat local)"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4 rounded-xl border border-mint/20 bg-mint/5 p-3 text-xs leading-relaxed text-ink"
              >
                <div className="mb-1 flex items-center gap-2 font-semibold text-mint">
                  <ShieldCheck className="h-4 w-4" />
                  Kenapa blockchain di sini?
                </div>
                Sensor IoT kirim JSON (bin, level, waktu). Server hitung{" "}
                <strong>SHA-256</strong> lalu simpan hash di smart contract — log
                tidak bisa diedit seenyap-nyenyap, cocok buat audit &amp;
                transparansi smart city (bukan bayar crypto).
              </motion.div>
              {contractAddr && (
                <p className="mb-2 truncate text-xs text-muted">
                  Contract: {contractAddr}
                </p>
              )}
              <ul className="max-h-64 space-y-3 overflow-y-auto pr-1 text-xs">
                {chainRecords.map((rec) => (
                  <li
                    key={rec.dataHash}
                    className="rounded-lg border border-slate-100 bg-slate-50/80 p-3"
                  >
                    <p className="font-medium text-ink">{rec.location}</p>
                    <p className="text-muted">
                      {rec.fillPercent}% · block #{rec.blockNumber}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-slate-600">
                      hash {shortHash(rec.dataHash)}
                    </p>
                  </li>
                ))}
              </ul>
            </ChartCard>
          </div>
        </section>

        <section>
          <ChartCard
            title="Level per lokasi"
            subtitle="Bar chart — entrance animation"
          >
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={bins} margin={{ left: 0, right: 8 }}>
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  stroke="#94a3b8"
                />
                <YAxis unit="%" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <Tooltip />
                <Bar
                  dataKey="fillPercent"
                  radius={[8, 8, 0, 0]}
                  isAnimationActive
                >
                  {bins.map((b) => (
                    <Cell
                      key={b.id}
                      fill={b.fillPercent >= 80 ? "#e76f51" : "#4895ef"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-card py-6 text-center text-xs text-muted">
        Smart Trash Bin — CC week 2 · blockchain opsi nyala via Hardhat
      </footer>
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-card p-5 shadow-soft">
      <h2 className="font-display text-lg font-semibold text-ink">{title}</h2>
      {subtitle && <p className="mb-4 text-sm text-muted">{subtitle}</p>}
      {!subtitle && <div className="mb-4" />}
      {children}
    </div>
  );
}

function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={className}>{children}</div>;
}
