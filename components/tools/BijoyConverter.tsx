"use client";

import { useRef, useState } from "react";
import { CopyButton } from "./CopyButton";

type Direction = "toUnicode" | "toBijoy";
type Engine = typeof import("@/lib/vendor/bijoy-unicode");

// The example is converted ahead of time, so the page shows a working result
// without downloading the converter (~37 KB gzipped). It loads on first edit.
const EXAMPLE = { bijoy: "Avgvi †mvbvi evsjv, Avwg †Zvgvq fv‡jvevwm|", unicode: "আমার সোনার বাংলা, আমি তোমায় ভালোবাসি।" };

export function BijoyConverter({ banglaClass }: { banglaClass: string }) {
  const [direction, setDirection] = useState<Direction>("toUnicode");
  const [input, setInput] = useState(EXAMPLE.bijoy);
  const [output, setOutput] = useState(EXAMPLE.unicode);
  const [keepEnglish, setKeepEnglish] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const engine = useRef<Engine | null>(null);

  async function convert(text: string, dir: Direction, english: boolean) {
    if (!text) return setOutput("");
    if (!engine.current) {
      setLoading(true);
      try {
        engine.current = await import("@/lib/vendor/bijoy-unicode");
      } catch {
        setFailed(true);
        return;
      } finally {
        setLoading(false);
      }
    }
    setFailed(false);
    setOutput(dir === "toUnicode" ? engine.current.toUnicode(text, { keepEnglish: english }) : engine.current.toBijoy(text));
  }

  function swap() {
    const next = direction === "toUnicode" ? "toBijoy" : "toUnicode";
    setDirection(next);
    setInput(output);
    void convert(output, next, keepEnglish);
  }

  const isUnicodeIn = direction === "toBijoy";
  const inLabel = isUnicodeIn ? "Unicode (বাংলা)" : "Bijoy (SutonnyMJ)";
  const outLabel = isUnicodeIn ? "Bijoy (SutonnyMJ)" : "Unicode (বাংলা)";

  return (
    <div className="surface-panel rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Direction">
        <button
          type="button"
          className="tool-seg"
          aria-pressed={direction === "toUnicode"}
          onClick={() => direction !== "toUnicode" && swap()}
        >
          Bijoy → Unicode
        </button>
        <button
          type="button"
          className="tool-seg"
          aria-pressed={direction === "toBijoy"}
          onClick={() => direction !== "toBijoy" && swap()}
        >
          Unicode → Bijoy
        </button>
        {direction === "toUnicode" && (
          <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="accent-[var(--color-accent)]"
              checked={keepEnglish}
              onChange={(e) => {
                setKeepEnglish(e.target.checked);
                void convert(input, direction, e.target.checked);
              }}
            />
            Keep English words
          </label>
        )}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
        <div className="flex flex-col">
          <label htmlFor="bijoy-in" className="tool-label">
            {inLabel}
          </label>
          <textarea
            id="bijoy-in"
            rows={8}
            spellCheck={false}
            className={`tool-input flex-1 ${isUnicodeIn ? banglaClass : ""}`}
            value={input}
            placeholder={isUnicodeIn ? "এখানে বাংলা লিখুন বা পেস্ট করুন" : "Paste Bijoy text here, e.g. Avgvi †mvbvi evsjv"}
            onChange={(e) => {
              setInput(e.target.value);
              void convert(e.target.value, direction, keepEnglish);
            }}
          />
        </div>
        <button
          type="button"
          onClick={swap}
          aria-label="Swap direction"
          className="tool-seg self-center justify-self-center text-lg transition-transform hover:rotate-180 hover:text-[var(--color-accent)] motion-reduce:hover:rotate-0"
        >
          ⇄
        </button>
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <span className="tool-label">{outLabel}</span>
            {output && <CopyButton text={output} />}
          </div>
          <output
            aria-live="polite"
            className={`tool-input block min-h-[12rem] flex-1 whitespace-pre-wrap break-words ${isUnicodeIn ? "" : banglaClass}`}
          >
            {loading ? (
              <span className="text-[var(--color-text-muted)]">Loading the converter…</span>
            ) : failed ? (
              <span className="text-red-600 dark:text-red-400">The converter couldn&apos;t load. Check your connection and try again.</span>
            ) : (
              <span key={output.length} className="tool-pop block">
                {output}
              </span>
            )}
          </output>
        </div>
      </div>
      <p className="mt-3 text-xs text-[var(--color-text-muted)]">
        Converted in your browser; your text isn&apos;t sent anywhere.
        {!isUnicodeIn && " Bijoy text looks like random letters outside a SutonnyMJ font: that's normal."}
      </p>
    </div>
  );
}
