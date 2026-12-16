export function formatTime(iso) {
  if (iso === "—") return "belum perlu";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function shortHash(hash) {
  if (hash.length < 14) return hash;
  return `${hash.slice(0, 8)}…${hash.slice(-4)}`;
}

export const statusLabel = {
  empty: "Kosong",
  half: "Setengah",
  full: "Hampir penuh",
  critical: "Penuh",
};

export const statusDot = {
  empty: "bg-leaf",
  half: "bg-tide",
  full: "bg-warn",
  critical: "bg-warn ring-2 ring-warn/40",
};

export function eventLabel(event) {
  switch (event) {
    case "alert":
      return "Alert";
    case "on_chain":
      return "Chain";
    case "pickup_done":
      return "Selesai";
    default:
      return "Bacaan";
  }
}
