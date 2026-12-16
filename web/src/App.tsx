import { useEffect, useMemo, useState, type ReactNode } from "react";
import clsx from "clsx";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  bins,
  fillTrend,
  history,
  mockChainRecords,
  statusDistribution,
  type ChainRecord,
  type SmartBin,
} from "./data/mock";
import { SystemFlow } from "./components/SystemFlow";
import {
  eventEmoji,
  formatTime,
  shortHash,
  statusEmoji,
  statusLabel,
} from "./lib/format";

function fillColor(pct: number) {
  if (pct >= 80) return "#c45c26";
  if (pct >= 45) return "#3d6b8c";
  return "#2d6a4f";
}

function FillBar({ value }: { value: number }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-sm bg-line">
      <div
        className="h-full rounded-sm transition-[width] duration-700 ease-out"
        style={{ width: `${value}%`, backgroundColor: fillColor(value) }}
      />
    </div>
  );
}

function BinListItem({
  bin,
  active,
  onPick,
}: {
  bin: SmartBin;
  active: boolean;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onPick}
      className={clsx(
        "flex w-full items-center gap-3 border-b border-line px-3 py-3 text-left transition-colors",
        active ? "border-l-4 border-l-leaf bg-leafsoft/60" : "hover:bg-panel",
      )}
    >
      <span className="text-xl" aria-hidden>
        {statusEmoji[bin.status]}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-ink">{bin.location}</p>
        <p className="text-xs text-muted">
          {bin.id} · {bin.zone}
        </p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-lg font-bold tabular-nums text-ink">{bin.fillPercent}%</p>
        <p className="text-[11px] text-muted">{statusLabel[bin.status]}</p>
      </div>
    </button>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState(bins[0]?.id ?? "");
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

  const needPickup = bins.filter((b) => b.fillPercent >= b.threshold);
  const avgFill = Math.round(
    bins.reduce((s, b) => s + b.fillPercent, 0) / bins.length,
  );

  const todayLabel = useMemo(
    () =>
      new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }).format(new Date()),
    [],
  );

  return (
    <div className="min-h-screen pb-10">
      <header className="border-b border-line bg-panel/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 py-5">
          <div>
            <p className="text-sm text-muted">{todayLabel}</p>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              <span aria-hidden>🗑️</span> Pantau tong sampah kampus
            </h1>
            <p className="mt-1 max-w-lg text-sm text-muted">
              Buat petugas kebersihan — lihat mana yang udah penuh, kapan harus
              diangkut, plus jejak data di blockchain.
            </p>
          </div>
          <dl className="flex gap-5 text-sm">
            <div>
              <dt className="text-muted">Perlu angkut</dt>
              <dd className="text-xl font-bold text-warn">
                {needPickup.length} 🚛
              </dd>
            </div>
            <div>
              <dt className="text-muted">Log chain</dt>
              <dd className="text-xl font-bold text-leaf">
                {chainRecords.length} ⛓️
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 pt-6">
        <SystemFlow />

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="paper rounded-lg p-4 shadow-pin sm:col-span-1">
            <p className="text-sm text-muted">Rata-rata isi semua tong</p>
            <p className="mt-1 text-3xl font-bold text-ink">{avgFill}%</p>
            <div className="mt-3">
              <FillBar value={avgFill} />
            </div>
          </div>
          <div className="paper rounded-lg p-4 shadow-pin sm:col-span-2">
            <p className="mb-2 text-sm font-medium text-ink">
              Yang prioritas hari ini ({needPickup.length})
            </p>
            {needPickup.length === 0 ? (
              <p className="text-sm text-muted">Semua aman 👍</p>
            ) : (
              <ul className="flex flex-wrap gap-2 text-sm">
                {needPickup.map((b) => (
                  <li
                    key={b.id}
                    className="rounded-md border border-warn/30 bg-warnsoft px-2 py-1"
                  >
                    {statusEmoji[b.status]} {b.location} ({b.fillPercent}%)
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <section className="paper overflow-hidden rounded-lg shadow-pin lg:col-span-2">
            <div className="border-b border-line px-4 py-3">
              <h2 className="font-semibold text-ink">
                <span aria-hidden>📍</span> Daftar lokasi
              </h2>
              <p className="text-xs text-muted">Pilih satu buat lihat detail</p>
            </div>
            <div className="max-h-[28rem] overflow-y-auto">
              {bins.map((bin) => (
                <BinListItem
                  key={bin.id}
                  bin={bin}
                  active={selected?.id === bin.id}
                  onPick={() => setSelectedId(bin.id)}
                />
              ))}
            </div>
          </section>

          <section className="space-y-4 lg:col-span-3">
            {selected && (
              <article className="paper rounded-lg p-5 shadow-pin">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-muted">Sedang dilihat</p>
                    <h2 className="text-xl font-bold text-ink">
                      {statusEmoji[selected.status]} {selected.location}
                    </h2>
                    <p className="text-sm text-muted">{selected.id}</p>
                  </div>
                  <p className="text-4xl font-bold tabular-nums text-ink">
                    {selected.fillPercent}%
                  </p>
                </div>
                <div className="mt-4">
                  <FillBar value={selected.fillPercent} />
                </div>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="rounded-md bg-surface px-3 py-2">
                    <dt className="text-muted">Terakhir sync</dt>
                    <dd className="font-medium">🕐 {formatTime(selected.lastSync)}</dd>
                  </div>
                  <div className="rounded-md bg-surface px-3 py-2">
                    <dt className="text-muted">Target angkut</dt>
                    <dd className="font-medium text-warn">
                      🚛{" "}
                      {selected.pickupBy === "—"
                        ? "belum perlu"
                        : formatTime(selected.pickupBy)}
                    </dd>
                  </div>
                </dl>
              </article>
            )}

            <article className="paper rounded-lg p-4 shadow-pin">
              <h3 className="mb-3 text-sm font-semibold text-ink">
                🗺️ Peta simpel kampus
              </h3>
              <div className="dot-grid relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-surface">
                {bins.map((bin) => (
                  <button
                    key={bin.id}
                    type="button"
                    title={bin.location}
                    onClick={() => setSelectedId(bin.id)}
                    className={clsx(
                      "absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-panel text-xs shadow-pin transition-transform",
                      bin.fillPercent >= 80 ? "bg-warn" : "bg-leaf",
                      selected?.id === bin.id && "scale-110 ring-2 ring-ink/20",
                    )}
                    style={{
                      left: `${28 + (bin.lng - 106.777) * 900}%`,
                      top: `${35 + (bin.lat + 6.201) * 900}%`,
                    }}
                  >
                    {statusEmoji[bin.status]}
                  </button>
                ))}
              </div>
            </article>
          </section>
        </div>

        <section className="grid gap-6 md:grid-cols-2">
          <Panel title="📈 Isi rata-rata hari ini">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={fillTrend}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="jam" tick={{ fontSize: 11 }} stroke="#5c6b63" />
                <YAxis unit="%" tick={{ fontSize: 11 }} stroke="#5c6b63" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="avg"
                  stroke="#2d6a4f"
                  fill="#2d6a4f"
                  fillOpacity={0.12}
                  strokeWidth={2}
                  isAnimationActive
                />
              </AreaChart>
            </ResponsiveContainer>
          </Panel>

          <Panel title="🥧 Ringkasan status tong">
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="55%" height={200}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    dataKey="value"
                    nameKey="label"
                    innerRadius={48}
                    outerRadius={70}
                    paddingAngle={3}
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
                  <li key={s.label} className="flex gap-2">
                    <span
                      className="mt-1 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                    <span>
                      {s.label}{" "}
                      <strong className="text-ink">{s.value}</strong>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
        </section>

        <Panel title="📊 Perbandingan per tong">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={bins} margin={{ top: 8, right: 8, left: 0 }}>
              <CartesianGrid strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#5c6b63" />
              <YAxis unit="%" tick={{ fontSize: 11 }} stroke="#5c6b63" />
              <Tooltip />
              <Bar dataKey="fillPercent" radius={[4, 4, 0, 0]} isAnimationActive>
                {bins.map((b) => (
                  <Cell key={b.id} fill={fillColor(b.fillPercent)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="paper rounded-lg shadow-pin lg:col-span-2">
            <div className="border-b border-line px-4 py-3">
              <h2 className="font-semibold text-ink">📜 Riwayat</h2>
            </div>
            <ul className="divide-y divide-line">
              {history.map((row) => (
                <li
                  key={row.id}
                  className="flex flex-wrap gap-x-3 gap-y-1 px-4 py-3 text-sm"
                >
                  <span className="w-6 shrink-0" aria-hidden>
                    {eventEmoji(row.event)}
                  </span>
                  <span className="w-28 shrink-0 text-muted">
                    {formatTime(row.at)}
                  </span>
                  <span className="min-w-[7rem] font-medium text-ink">
                    {row.location}
                  </span>
                  <span className="tabular-nums text-muted">
                    {row.fillPercent}%
                  </span>
                  <span className="flex-1 text-muted">{row.note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="paper rounded-lg shadow-pin">
            <div className="border-b border-line px-4 py-3">
              <h2 className="font-semibold text-ink">⛓️ Log blockchain</h2>
            </div>
            <div className="space-y-3 p-4 text-sm">
              <p className="rounded-md border border-line bg-surface px-3 py-2 text-xs leading-relaxed text-muted">
                Data sensor di-hash pakai{" "}
                <span className="font-medium text-ink">SHA-256</span>, terus
                disimpan di kontrak Hardhat. Buat audit aja, bukan bayar token
                😄
              </p>
              {contractAddr && (
                <p className="truncate font-mono text-[10px] text-muted">
                  {contractAddr}
                </p>
              )}
              <ul className="max-h-72 space-y-2 overflow-y-auto text-xs">
                {chainRecords.map((rec) => (
                  <li
                    key={rec.dataHash}
                    className="rounded-md border border-line px-2 py-2"
                  >
                    <p className="font-medium text-ink">
                      📍 {rec.location} · {rec.fillPercent}%
                    </p>
                    <p className="text-muted">block #{rec.blockNumber}</p>
                    <p className="font-mono text-[10px] text-muted">
                      {shortHash(rec.dataHash)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-8 border-t border-line py-5 text-center text-xs text-muted">
        Smart Trash Bin · data mock + blockchain lokal 🌱
      </footer>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="paper rounded-lg p-4 shadow-pin">
      <h2 className="mb-3 text-sm font-semibold text-ink">{title}</h2>
      {children}
    </section>
  );
}
