import { motion } from "framer-motion";
import { ArrowRight, Radio, Server, Smartphone, Cpu } from "lucide-react";

const steps = [
  {
    icon: Cpu,
    title: "Perception",
    detail: "Ultrasonic + ESP32",
    color: "text-mint",
    bg: "bg-mint/10 border-mint/25",
  },
  {
    icon: Radio,
    title: "Network",
    detail: "MQTT → Broker",
    color: "text-sky",
    bg: "bg-sky/10 border-sky/25",
  },
  {
    icon: Server,
    title: "Backend",
    detail: "Validate + SHA-256",
    color: "text-amber",
    bg: "bg-amber/10 border-amber/25",
  },
  {
    icon: Server,
    title: "Blockchain",
    detail: "Smart contract log",
    color: "text-ink",
    bg: "bg-slate-100 border-slate-200",
  },
  {
    icon: Smartphone,
    title: "Application",
    detail: "Dashboard / APK",
    color: "text-coral",
    bg: "bg-coral/10 border-coral/25",
  },
];

export function SystemFlow() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-card p-5 shadow-soft">
      <h2 className="font-display text-lg font-semibold text-ink">
        Alur sistem (sesuai deck)
      </h2>
      <p className="mb-5 text-sm text-muted">
        Pembacaan sensor → MQTT → backend → rekam hash di blockchain → tampil di
        dashboard. Contoh record: BIN001, 85%, status FULL + timestamp.
      </p>
      <motion.ol
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.08 } },
        }}
        className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-2"
      >
        {steps.map((step, i) => (
          <motion.li
            key={step.title + step.detail}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex flex-1 items-center gap-2 lg:flex-col lg:justify-center lg:text-center"
          >
            <div
              className={`flex w-full flex-1 items-center gap-3 rounded-xl border p-3 ${step.bg}`}
            >
              <step.icon className={`h-5 w-5 shrink-0 ${step.color}`} />
              <div className="min-w-0 text-left lg:text-center">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {step.title}
                </p>
                <p className="text-sm font-medium text-ink">{step.detail}</p>
              </div>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight className="hidden h-4 w-4 shrink-0 text-slate-300 lg:block" />
            )}
          </motion.li>
        ))}
      </motion.ol>
      <div className="mt-4 grid gap-2 rounded-xl bg-slate-50 p-3 text-xs text-muted sm:grid-cols-3">
        <p>
          <span className="font-semibold text-ink">Integritas:</span> hash ulang
          payload → bandingkan dengan on-chain (match / no match).
        </p>
        <p>
          <span className="font-semibold text-ink">Threshold:</span> notifikasi
          petugas saat ≥ 80% (SIPSN / smart waste context).
        </p>
        <p>
          <span className="font-semibold text-ink">3 layer:</span> perception,
          network, application — dipisah jelas di prototype.
        </p>
      </div>
    </div>
  );
}
