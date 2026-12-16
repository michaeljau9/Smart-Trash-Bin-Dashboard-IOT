import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import {
  Area,
  AreaChart,
  CartesianGrid,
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
  type ChainRecord,
  type SmartBin,
} from "./data/mock";
import { SystemFlow } from "./components/SystemFlow";
import {
  eventLabel,
  formatTime,
  shortHash,
  statusDot,
  statusLabel,
} from "./lib/format";

function fillColor(pct: number) {
  if (pct >= 80) return "#c45c26";
  if (pct >= 45) return "#3d6b8c";
  return "#2d6a4f";
}

function FillBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-line">
      <div
        className="h-full rounded-full transition-[width] duration-500 ease-out"
        style={{ width: `${value}%`, backgroundColor: fillColor(value) }}
      />
    </div>
  );
}

function BinRow({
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
        "flex w-full items-center gap-3 border-b border-line px-3 py-2.5 text-left text-sm",
        active && "border-l-4 border-l-leaf bg-leafsoft/50",
      )}
    >
      <span
        className={clsx("h-2.5 w-2.5 shrink-0 rounded-full", statusDot[bin.status])}
        aria-hidden
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-ink">{bin.location}</span>
        <span className="block truncate text-xs text-muted">
          {bin.id} · {bin.zone}
        </span>
      </span>
      <span className="shrink-0 text-right">
        <span className="block font-semibold tabular-nums text-ink">
          {bin.fillPercent}%
        </span>
        <span className="block text-[11px] text-muted">
          {statusLabel[bin.status]}
        </span>
      </span>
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
    <div className="min-h-screen pb-8">
      <header className="border-b border-line bg-panel">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <p className="text-sm text-muted">{todayLabel}</p>
          <h1 className="text-2xl font-bold text-ink sm:text-3xl">Smart Trash Bin</h1>
          <p className="mt-1 text-sm text-muted">
            Monitoring tong di kampus untuk petugas kebersihan.
          </p>
          <dl className="mt-4 flex flex-wrap gap-6 text-sm">
            <div>
              <dt className="text-muted">Rata-rata isi</dt>
              <dd className="text-lg font-semibold text-ink">{avgFill}%</dd>
            </div>
            <div>
              <dt className="text-muted">Perlu diangkut</dt>
              <dd className="text-lg font-semibold text-warn">
                {needPickup.length} tong
              </dd>
            </div>
            <div>
              <dt className="text-muted">Log on-chain</dt>
              <dd className="text-lg font-semibold text-leaf">
                {chainRecords.length}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-4 pt-6">
        <SystemFlow />

        {needPickup.length > 0 && (
          <div className="rounded-lg border border-warn/25 bg-warnsoft/40 px-4 py-3 text-sm">
            <p className="font-medium text-ink">Prioritas hari ini</p>
            <p className="mt-1 text-muted">
              {needPickup.map((b) => `${b.location} (${b.fillPercent}%)`).join(", ")}
            </p>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <section className="overflow-hidden rounded-lg border border-line bg-panel">
            <h2 className="border-b border-line px-4 py-2.5 text-sm font-semibold text-ink">
              Daftar lokasi
            </h2>
            <p className="border-b border-line px-4 py-1 text-xs text-muted">
              Pilih satu untuk lihat detail
            </p>
            <div className="max-h-96 overflow-y-auto">
              {bins.map((bin) => (
                <BinRow
                  key={bin.id}
                  bin={bin}
                  active={selected?.id === bin.id}
                  onPick={() => setSelectedId(bin.id)}
                />
              ))}
            </div>
          </section>

          {selected && (
            <section className="rounded-lg border border-line bg-panel p-4">
              <p className="text-xs text-muted">{selected.id}</p>
              <h2 className="text-lg font-bold text-ink">{selected.location}</h2>
              <p className="mt-1 text-sm text-muted">
                {statusLabel[selected.status]} · {selected.zone}
              </p>
              <p className="mt-3 text-3xl font-bold tabular-nums text-ink">
                {selected.fillPercent}%
              </p>
              <div className="mt-2">
                <FillBar value={selected.fillPercent} />
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Terakhir sync</dt>
                  <dd>{formatTime(selected.lastSync)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Target angkut</dt>
                  <dd className="font-medium text-warn">
                    {selected.pickupBy === "—"
                      ? "belum perlu"
                      : formatTime(selected.pickupBy)}
                  </dd>
                </div>
              </dl>
            </section>
          )}
        </div>

        <section className="rounded-lg border border-line bg-panel p-4">
          <h2 className="mb-3 text-sm font-semibold text-ink">
            Tren isi rata-rata (hari ini)
          </h2>
          <ResponsiveContainer width="100%" height={200}>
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
                fillOpacity={0.1}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-lg border border-line bg-panel">
            <h2 className="border-b border-line px-4 py-2.5 text-sm font-semibold text-ink">
              Riwayat aktivitas
            </h2>
            <ul className="divide-y divide-line text-sm">
              {history.map((row) => (
                <li key={row.id} className="space-y-0.5 px-4 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-surface px-1.5 py-0.5 text-[11px] font-medium text-ink">
                      {eventLabel(row.event)}
                    </span>
                    <span className="text-muted">{formatTime(row.at)}</span>
                  </div>
                  <p className="font-medium text-ink">
                    {row.location} · {row.fillPercent}%
                  </p>
                  <p className="text-muted">{row.note}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-lg border border-line bg-panel">
            <h2 className="border-b border-line px-4 py-2.5 text-sm font-semibold text-ink">
              Log blockchain
            </h2>
            <div className="space-y-3 p-4 text-sm">
              <p className="text-xs leading-relaxed text-muted">
                Hash SHA-256 dari data sensor disimpan di smart contract (Hardhat
                lokal) untuk audit.
              </p>
              {contractAddr && (
                <p className="truncate font-mono text-[10px] text-muted">
                  {contractAddr}
                </p>
              )}
              <ul className="max-h-64 space-y-2 overflow-y-auto text-xs">
                {chainRecords.map((rec) => (
                  <li
                    key={rec.dataHash}
                    className="rounded border border-line px-2 py-2"
                  >
                    <p className="font-medium text-ink">
                      {rec.location} · {rec.fillPercent}%
                    </p>
                    <p className="text-muted">Block {rec.blockNumber}</p>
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

      <footer className="mt-8 border-t border-line py-4 text-center text-xs text-muted">
        Smart Trash Bin — mock data
      </footer>
    </div>
  );
}
