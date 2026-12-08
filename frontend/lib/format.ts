import { formatUnits } from "viem";

export function fmtAmt(v: bigint, maxDp = 5): string {
  const n = parseFloat(formatUnits(v, 18));
  if (n === 0) return "0";
  // toFixed for consistent cross-locale output, parseFloat strips trailing zeros
  return parseFloat(n.toFixed(maxDp)).toString();
}

export function timeAgo(timestamp: number): string {
  const diff = Date.now() / 1000 - timestamp;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function formatCountdown(ms: number): string | null {
  if (ms <= 0) return null;
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export function shortAddr(address?: string): string {
  return `${address?.slice(0, 6)}…${address?.slice(-4)}`;
}
