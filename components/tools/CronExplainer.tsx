"use client";

import { useState } from "react";
import { describe, nextRuns, parseCron } from "./cron";
import { useNow } from "./useNow";

const PRESETS = ["*/5 * * * *", "0 9 * * 1-5", "30 2 * * 0", "0 0 1 * *", "0 */6 * * *", "@daily"];
const LABELS = ["minute", "hour", "day (month)", "month", "day (week)"];

export function CronExplainer() {
  const [expr, setExpr] = useState("0 9 * * 1-5");
  const now = useNow();
  const parsed = parseCron(expr);
  const fields = "fields" in parsed ? parsed.fields : null;
  const runs = fields && now !== null ? nextRuns(fields, new Date(now)) : [];
  const zone = now !== null ? Intl.DateTimeFormat().resolvedOptions().timeZone : null;

  return (
    <div className="surface-panel rounded-2xl p-5 sm:p-7">
      <label htmlFor="cron-input" className="tool-label">
        Cron expression
      </label>
      <input
        id="cron-input"
        className="tool-input text-center font-[family-name:var(--font-technical)] text-xl tracking-wider sm:text-2xl"
        spellCheck={false}
        autoComplete="off"
        value={expr}
        aria-invalid={"error" in parsed}
        aria-describedby="cron-result"
        onChange={(e) => setExpr(e.target.value)}
      />

      <div className="mt-3 grid grid-cols-5 gap-1 text-center font-[family-name:var(--font-technical)] text-[0.7rem] text-[var(--color-text-muted)]">
        {LABELS.map((label, i) => (
          <div
            key={label}
            className={
              "error" in parsed && parsed.field === i
                ? "rounded bg-red-600/10 py-1 text-red-600 dark:text-red-400"
                : "rounded py-1"
            }
          >
            <span className="block truncate text-[var(--color-text)]">{fields ? fields[i].text : "·"}</span>
            {label}
          </div>
        ))}
      </div>

      <div id="cron-result" aria-live="polite" className="mt-6 min-h-16">
        {"error" in parsed ? (
          <p role="alert" className="tool-pop rounded-lg border border-red-600/40 bg-red-600/10 p-3 text-sm">
            {parsed.error}
          </p>
        ) : "reboot" in parsed ? (
          <p className="tool-pop text-lg font-semibold">Once, when the cron daemon starts (usually at boot).</p>
        ) : (
          <p key={expr.trim()} className="tool-pop text-lg font-semibold sm:text-xl">
            &ldquo;{describe(parsed.fields)}&rdquo;
          </p>
        )}
        {"fields" in parsed && parsed.macro && (
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {parsed.macro} is shorthand for <code>{parsed.fields.map((f) => f.text).join(" ")}</code>.
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button key={p} type="button" className="tool-seg font-[family-name:var(--font-technical)] text-xs" aria-pressed={expr === p} onClick={() => setExpr(p)}>
            {p}
          </button>
        ))}
      </div>

      {fields && (
        <div className="mt-7">
          <h3 className="font-[family-name:var(--font-technical)] text-xs uppercase tracking-wide text-[var(--color-text-muted)]">
            Next runs{zone && <> · your time zone ({zone})</>}
          </h3>
          {now === null ? (
            <p className="mt-3 text-sm text-[var(--color-text-muted)]">Upcoming run times appear here.</p>
          ) : runs.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--color-text-muted)]">No run in the next 8 years: check the day and month.</p>
          ) : (
            <ol key={`${expr}-${runs[0].getTime()}`} className="tool-stagger relative mt-3 space-y-2 border-l border-[var(--color-border)] pl-5">
              {runs.map((d, i) => (
                <li key={d.getTime()} className="relative text-sm">
                  <span
                    aria-hidden
                    className={`absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full ${i === 0 ? "tool-pulse bg-[var(--color-accent)]" : "bg-[var(--color-border)]"}`}
                  />
                  <span className="font-[family-name:var(--font-technical)] tabular-nums">
                    {d.toLocaleString(undefined, { weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </span>
                </li>
              ))}
            </ol>
          )}
          <p className="mt-4 text-xs text-[var(--color-text-muted)]">
            Cron uses the server&apos;s time zone, which is often UTC: 09:00 UTC is 15:00 in Bangladesh.
          </p>
        </div>
      )}
    </div>
  );
}
