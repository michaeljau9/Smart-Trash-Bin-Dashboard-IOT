import type { BinStatus } from "../data/mock";

export function formatTime(iso: string) {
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

export function shortHash(hash: string) {
  if (hash.length < 14) return hash;
  return `${hash.slice(0, 8)}…${hash.slice(-4)}`;
}

export const statusLabel: Record<BinStatus, string> = {
  empty: "Masih longgar",
  half: "Setengah",
  full: "Mau penuh",
  critical: "Penuh beneran",
};

export const statusEmoji: Record<BinStatus, string> = {
  empty: "🙂",
  half: "📦",
  full: "⚠️",
  critical: "🚨",
};

export function eventEmoji(event: string) {
  switch (event) {
    case "alert":
      return "🔔";
    case "on_chain":
      return "⛓️";
    case "pickup_done":
      return "✅";
    default:
      return "📡";
  }
}
