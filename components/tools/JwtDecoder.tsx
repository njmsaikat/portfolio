"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import { relative } from "./time";
import { useNow } from "./useNow";

// A made-up example: its "signature" is just base64 text, not a real one.
const SAMPLE =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkV4YW1wbGUgVXNlciIsInJvbGUiOiJjdXN0b21lciIsImlhdCI6MTc2NDcyMDAwMCwiZXhwIjoxNzY0NzIzNjAwfQ.c2FtcGxlLXNpZ25hdHVyZS1ub3QtcmVhbA";

const CLAIM_NAMES: Record<string, string> = {
  iss: "Issuer",
  sub: "Subject",
  aud: "Audience",
  exp: "Expires",
  nbf: "Not before",
  iat: "Issued at",
  jti: "Token ID",
};

function decodePart(part: string): unknown {
  const b64 = part.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(part.length / 4) * 4, "=");
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

type Decoded = { header: Record<string, unknown>; payload: Record<string, unknown>; signature: string } | { error: string };

function decode(token: string): Decoded {
  const parts = token.trim().replace(/^Bearer\s+/i, "").split(".");
  if (parts.length === 5) return { error: "This looks like an encrypted JWT (JWE, five parts). Its payload can't be read without the key." };
  if (parts.length !== 3) return { error: `A JWT has three parts separated by dots; this has ${parts.length}.` };
  try {
    const header = decodePart(parts[0]);
    const payload = decodePart(parts[1]);
    if (typeof header !== "object" || header === null || typeof payload !== "object" || payload === null) {
      return { error: "The header or payload isn't a JSON object." };
    }
    return { header: header as Record<string, unknown>, payload: payload as Record<string, unknown>, signature: parts[2] };
  } catch {
    return { error: "The header or payload isn't valid base64url-encoded JSON." };
  }
}

export function JwtDecoder() {
  const [token, setToken] = useState(SAMPLE);
  const now = useNow();
  const result = token.trim() ? decode(token) : null;

  const exp = result && "payload" in result && typeof result.payload.exp === "number" ? result.payload.exp : null;
  const status =
    exp === null || now === null
      ? null
      : exp * 1000 < now
        ? { ok: false, text: `Expired ${relative(exp * 1000, now)}` }
        : { ok: true, text: `Expires ${relative(exp * 1000, now)}` };

  return (
    <div className="surface-panel rounded-2xl p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor="jwt-input" className="tool-label mb-0">
          Paste a JWT
        </label>
        <div className="flex gap-2">
          <button type="button" className="tool-seg text-xs" onClick={() => setToken(SAMPLE)}>
            Example
          </button>
          <button type="button" className="tool-seg text-xs" onClick={() => setToken("")}>
            Clear
          </button>
        </div>
      </div>
      <textarea
        id="jwt-input"
        rows={4}
        spellCheck={false}
        className="tool-input mt-2 break-all font-[family-name:var(--font-technical)] text-xs"
        value={token}
        aria-invalid={!!result && "error" in result}
        onChange={(e) => setToken(e.target.value)}
      />
      <p className="mt-2 text-xs text-[var(--color-text-muted)]">
        Decoded in your browser; the token isn&apos;t sent anywhere. Still, avoid pasting live production tokens into any website.
      </p>

      {result && "error" in result && (
        <p role="alert" className="tool-pop mt-5 rounded-lg border border-red-600/40 bg-red-600/10 p-3 text-sm">
          {result.error}
        </p>
      )}

      {result && "payload" in result && (
        <div className="mt-6 space-y-5">
          {status && (
            <p
              key={status.text.split(" ")[0]}
              className={`tool-pop inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${
                status.ok ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]" : "bg-red-600/10 text-red-600 dark:text-red-400"
              }`}
            >
              <span aria-hidden className={`h-2 w-2 rounded-full ${status.ok ? "tool-pulse bg-[var(--color-accent)]" : "bg-red-500"}`} />
              {status.text}
            </p>
          )}

          {(["header", "payload"] as const).map((part) => {
            const json = JSON.stringify(result[part], null, 2);
            return (
              <div key={part}>
                <div className="flex items-center justify-between">
                  <h3 className="font-[family-name:var(--font-technical)] text-xs uppercase tracking-wide text-[var(--color-text-muted)]">
                    {part}
                  </h3>
                  <CopyButton text={json} label={`Copy ${part}`} />
                </div>
                <pre key={json} className="tool-code tool-pop mt-2">
                  {json}
                </pre>
              </div>
            );
          })}

          <div>
            <h3 className="font-[family-name:var(--font-technical)] text-xs uppercase tracking-wide text-[var(--color-text-muted)]">
              Registered claims
            </h3>
            <dl className="mt-2 divide-y divide-[var(--color-border)] text-sm">
              {Object.entries(result.payload)
                .filter(([k]) => k in CLAIM_NAMES)
                .map(([k, v]) => (
                  <div key={k} className="flex flex-wrap gap-x-4 gap-y-1 py-2">
                    <dt className="w-28 shrink-0 text-[var(--color-text-muted)]">
                      {CLAIM_NAMES[k]} <code className="text-xs">({k})</code>
                    </dt>
                    <dd className="min-w-0 break-all">
                      {typeof v === "number" && ["exp", "nbf", "iat"].includes(k) ? (
                        <>
                          {new Date(v * 1000).toISOString().replace(".000", "")}
                          {now !== null && (
                            <span className="text-[var(--color-text-muted)]">
                              {" "}
                              · {new Date(v * 1000).toLocaleString()} · {relative(v * 1000, now)}
                            </span>
                          )}
                        </>
                      ) : (
                        JSON.stringify(v)
                      )}
                    </dd>
                  </div>
                ))}
            </dl>
          </div>

          <p className="text-xs text-[var(--color-text-muted)]">
            Signature ({String(result.header.alg ?? "unknown")}) isn&apos;t verified here: decoding shows what a token
            says, not whether it&apos;s genuine. Your server must verify it with the key.
          </p>
        </div>
      )}
    </div>
  );
}
