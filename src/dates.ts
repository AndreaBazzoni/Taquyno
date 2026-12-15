const pad = (n: number) => String(n).padStart(2, "0");

/** timestamp -> valore per <input type="datetime-local"> (ora locale) */
export function toLocalInput(ts: number | null): string {
  if (ts === null) return "";
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}

/** valore di <input type="datetime-local"> -> timestamp, oppure null */
export function fromLocalInput(value: string): number | null {
  if (!value) return null;
  const ts = new Date(value).getTime();
  return Number.isNaN(ts) ? null : ts;
}

export function formatReminder(ts: number): string {
  return new Date(ts).toLocaleString("it-IT", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
