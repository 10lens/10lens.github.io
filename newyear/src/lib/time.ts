export interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

/**
 * Target is always midnight on 1 Jan 2027 in the VISITOR'S local timezone.
 * Never Date.UTC(), never a fixed offset, never server time.
 */
export function newYearTarget(): number {
  return new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
}

export function getTimeParts(remainingMs: number): TimeParts {
  const safe = Math.max(0, Math.floor(remainingMs / 1000));
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return { days, hours, minutes, seconds, totalMs: Math.max(0, remainingMs) };
}

export function pad2(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, "0");
}

export function localClock(now: number): string {
  const d = new Date(now);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

export function localDateLabel(now: number): string {
  const d = new Date(now);
  return `${d.getFullYear()}.${pad2(d.getMonth() + 1)}.${pad2(d.getDate())}`;
}

export function timezoneLabel(now: number): { zone: string; offset: string } {
  let zone = "LOCAL TIME";
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "LOCAL TIME";
  } catch {
    /* keep fallback */
  }
  const offsetMin = -new Date(now).getTimezoneOffset();
  const sign = offsetMin >= 0 ? "+" : "−";
  const abs = Math.abs(offsetMin);
  const offset = `UTC${sign}${pad2(Math.floor(abs / 60))}:${pad2(abs % 60)}`;
  return { zone, offset };
}

export function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00";
  const s = Math.floor(totalSeconds % 60);
  const m = Math.floor(totalSeconds / 60);
  return `${m}:${pad2(s)}`;
}
