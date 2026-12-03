"use client";

import { useState, useSyncExternalStore } from "react";
import { CopyButton } from "./CopyButton";

// The same character set and length as Django's get_random_secret_key().
const DJANGO_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*(-_=+)";
// Letters, digits, - and _: nothing a .env parser or Docker Compose can misread.
const ENV_SAFE_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_";

function randomString(length: number, chars: string) {
  // Rejection sampling: only bytes below the largest multiple of chars.length
  // are used, so every character is equally likely (no modulo bias).
  const limit = 256 - (256 % chars.length);
  let out = "";
  while (out.length < length) {
    const bytes = crypto.getRandomValues(new Uint8Array(length * 2));
    for (const b of bytes) {
      if (b < limit && out.length < length) out += chars[b % chars.length];
    }
  }
  return out;
}

const noop = () => () => {};
// One key per (settings, round), generated on first read and then reused, so
// re-renders never swap the key under the user.
const cache = new Map<string, string>();
function getKey(id: string, length: number, chars: string) {
  let key = cache.get(id);
  if (!key) {
    key = randomString(length, chars);
    cache.set(id, key);
  }
  return key;
}

export function SecretKeyGenerator() {
  const [envSafe, setEnvSafe] = useState(false);
  const [length, setLength] = useState(50);
  const [round, setRound] = useState(0);
  const id = `${envSafe}-${length}-${round}`;
  // Keys are only ever generated in the browser: the static HTML must never contain one.
  const key = useSyncExternalStore(
    noop,
    () => getKey(id, length, envSafe ? ENV_SAFE_CHARS : DJANGO_CHARS),
    () => "",
  );

  const bits = Math.floor(length * Math.log2((envSafe ? ENV_SAFE_CHARS : DJANGO_CHARS).length));
  const envLine = `DJANGO_SECRET_KEY=${envSafe ? key : `'${key}'`}`;

  return (
    <div className="surface-panel rounded-2xl p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <span className="tool-label mb-0">Your secret key</span>
        <span className="text-xs text-[var(--color-text-muted)]">Generated in your browser · ≈{bits} bits</span>
      </div>
      <output
        aria-live="polite"
        className="tool-code mt-2 block min-h-[3.25rem] whitespace-pre-wrap break-all text-sm text-[var(--color-text)]"
      >
        {key ? (
          <span key={id} className="tool-sweep inline-block">
            {key}
          </span>
        ) : (
          <span className="text-[var(--color-text-muted)]">Your key is generated here, in your browser, when the page loads.</span>
        )}
      </output>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setRound((r) => r + 1)}
          className="tool-seg border-[var(--color-accent)] bg-[var(--color-accent)] font-medium text-[var(--color-accent-contrast)] hover:brightness-110"
        >
          Generate new key
        </button>
        {key && <CopyButton text={key} label="Copy key" />}
        {key && <CopyButton text={envLine} label="Copy as .env line" />}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-1 accent-[var(--color-accent)]"
            checked={envSafe}
            onChange={(e) => setEnvSafe(e.target.checked)}
          />
          <span>
            <span className="font-medium">.env-safe characters</span>
            <span className="block text-[var(--color-text-muted)]">
              Letters, digits, - and _ only, so no $ or # for Docker Compose or a .env parser to misread.
            </span>
          </span>
        </label>
        <div>
          <label htmlFor="key-length" className="tool-label">
            Length: {length} characters
          </label>
          <input
            id="key-length"
            type="range"
            min={50}
            max={100}
            step={5}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-[var(--color-accent)]"
          />
        </div>
      </div>
    </div>
  );
}
