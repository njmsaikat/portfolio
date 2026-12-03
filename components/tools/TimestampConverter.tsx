"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import { relative } from "./time";
import { useNow } from "./useNow";

type Zone = "local" | "utc" | "dhaka";

// Bangladesh Standard Time is a fixed UTC+6 (no daylight saving since 2009).
const DHAKA_OFFSET_MS = 6 * 3600 * 1000;

function parseTimestamp(raw: string): { ms: number; unit: string } | null {
  const s = raw.trim();
  if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
  const digits = s.replace(/^-/, "").split(".")[0].length;
  const n = Number(s);
  // Guess the unit from the size, as most converters do.
  if (digits >= 17) return { ms: n / 1e6, unit: "nanoseconds" };
  if (digits >= 15) return { ms: n / 1e3, unit: "microseconds" };
  if (digits >= 12) return { ms: n, unit: "milliseconds" };
  return { ms: n * 1000, unit: "seconds" };
}

function fromDateInput(value: string, zone: Zone): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value);
  if (!m) return null;
  const [y, mo, d, h, mi, s] = m.slice(1).map((x) => Number(x ?? 0));
  if (zone === "local") return new Date(y, mo - 1, d, h, mi, s).getTime();
  const utc = Date.UTC(y, mo - 1, d, h, mi, s);
  return zone === "utc" ? utc : utc - DHAKA_OFFSET_MS;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 py-2">
      <dt className="text-sm text-[var(--color-text-muted)]">{label}</dt>
      <dd className="flex items-center gap-2">
        <code key={value} className="tool-pop break-all text-sm">
          {value}
        </code>
        <CopyButton text={value} />
      </dd>
    </div>
  );
}

export function TimestampConverter() {
  const now = useNow();
  const [ts, setTs] = useState("1796256000");
  const [date, setDate] = useState("2026-12-03T09:00");
  const [zone, setZone] = useState<Zone>("dhaka");

  const parsed = parseTimestamp(ts);
  const valid = parsed !== null && Number.isFinite(new Date(parsed.ms).getTime());
  const d = valid ? new Date(parsed!.ms) : null;
  const dateMs = fromDateInput(date, zone);

  return (
    <div className="space-y-6">
      <div className="surface-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <span aria-hidden className="tool-pulse h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
          <span className="text-sm text-[var(--color-text-muted)]">Current Unix time</span>
        </div>
        <span className="font-[family-name:var(--font-technical)] text-2xl font-semibold tabular-nums">
          {now === null ? "—" : Math.floor(now / 1000)}
        </span>
        <button
          type="button"
          className="tool-seg text-xs"
          disabled={now === null}
          onClick={() => now !== null && setTs(String(Math.floor(now / 1000)))}
        >
          Convert this
        </button>
      </div>

      <div className="surface-panel rounded-2xl p-5 sm:p-7">
        <h2 className="text-lg font-semibold">Timestamp to date</h2>
        <label htmlFor="ts-input" className="tool-label mt-4">
          Unix timestamp (seconds, milliseconds, microseconds or nanoseconds)
        </label>
        <input
          id="ts-input"
          className="tool-input font-[family-name:var(--font-technical)]"
          inputMode="numeric"
          value={ts}
          aria-invalid={!valid}
          onChange={(e) => setTs(e.target.value)}
        />
        {d ? (
          <>
            <p className="mt-2 text-xs text-[var(--color-text-muted)]">Read as {parsed!.unit}.</p>
            <dl className="mt-3 divide-y divide-[var(--color-border)]">
              <Row label="UTC (ISO 8601)" value={d.toISOString()} />
              <Row label="Bangladesh (UTC+6)" value={new Date(d.getTime() + DHAKA_OFFSET_MS).toISOString().replace("Z", "+06:00")} />
              <Row label="RFC 2822 / HTTP date" value={d.toUTCString()} />
              {now !== null && <Row label="Your time zone" value={d.toLocaleString()} />}
              {now !== null && <Row label="Relative" value={relative(d.getTime(), now)} />}
            </dl>
          </>
        ) : (
          <p className="mt-3 text-sm text-[var(--color-text-muted)]">Enter a whole number, like 1796256000.</p>
        )}
      </div>

      <div className="surface-panel rounded-2xl p-5 sm:p-7">
        <h2 className="text-lg font-semibold">Date to timestamp</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor="date-input" className="tool-label">
              Date and time
            </label>
            <input
              id="date-input"
              type="datetime-local"
              step={1}
              className="tool-input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div>
            <span className="tool-label">Time zone</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Time zone">
              {(
                [
                  ["dhaka", "Bangladesh"],
                  ["utc", "UTC"],
                  ["local", "Mine"],
                ] as const
              ).map(([z, label]) => (
                <button key={z} type="button" className="tool-seg" aria-pressed={zone === z} onClick={() => setZone(z)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        {dateMs !== null && (zone !== "local" || now !== null) && (
          <dl className="mt-3 divide-y divide-[var(--color-border)]">
            <Row label="Seconds" value={String(Math.floor(dateMs / 1000))} />
            <Row label="Milliseconds" value={String(dateMs)} />
            <Row label="UTC (ISO 8601)" value={new Date(dateMs).toISOString()} />
          </dl>
        )}
      </div>
    </div>
  );
}
