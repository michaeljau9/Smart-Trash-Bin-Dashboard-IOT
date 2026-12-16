const steps = [
  { emoji: "📏", label: "Sensor ultrasonic" },
  { emoji: "📶", label: "ESP32 → MQTT" },
  { emoji: "🖥️", label: "Backend cek data" },
  { emoji: "🔐", label: "Hash SHA-256" },
  { emoji: "⛓️", label: "Smart contract" },
  { emoji: "📱", label: "Dashboard / APK" },
];

export function SystemFlow() {
  return (
    <section className="paper rounded-lg p-4 shadow-pin">
      <p className="text-sm text-muted">
        Alur dari deck kuliah — sensor sampai log blockchain, contoh record{" "}
        <span className="font-medium text-ink">BIN001 · 85% · FULL</span>
      </p>
      <ol className="mt-3 flex flex-wrap items-center gap-y-2 text-sm">
        {steps.map((step, i) => (
          <li key={step.label} className="flex items-center">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-leafsoft/80 px-2 py-1 text-ink">
              <span aria-hidden>{step.emoji}</span>
              <span>{step.label}</span>
            </span>
            {i < steps.length - 1 && (
              <span className="mx-2 text-muted" aria-hidden>
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
