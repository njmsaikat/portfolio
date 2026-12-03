"use client";

import Link from "next/link";
import { useState } from "react";
import { gatewayPlans } from "@/data/gatewayFees";

type Method = "mobile" | "card" | "amex";
type Mode = "pays" | "receive";

const methods: { key: Method; label: string }[] = [
  { key: "mobile", label: "bKash / Nagad / Rocket" },
  { key: "card", label: "Visa / Mastercard" },
  { key: "amex", label: "American Express" },
];

const taka = (n: number) =>
  "৳" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function FeeCalculator() {
  const [amount, setAmount] = useState("1000");
  const [mode, setMode] = useState<Mode>("pays");
  const [method, setMethod] = useState<Method>("mobile");
  const [vat, setVat] = useState("0");

  const value = Number(amount);
  const vatPct = Number(vat);
  const valid = amount.trim() !== "" && Number.isFinite(value) && value > 0;
  const vatValid = vat.trim() === "" || (Number.isFinite(vatPct) && vatPct >= 0 && vatPct <= 100);

  const rows = gatewayPlans
    .map((p) => {
      const rate = p[method];
      if (rate === null || !valid || !vatValid) return { plan: p, rate, fee: null, charge: null, receive: null };
      // VAT, if any, is charged on the fee, not on the payment.
      const effective = (rate / 100) * (1 + (vatPct || 0) / 100);
      if (mode === "pays") {
        const fee = Math.round(value * effective * 100) / 100;
        return { plan: p, rate, fee, charge: value, receive: value - fee };
      }
      // Gross up, rounding the price up to the next paisa so you receive at least the target.
      const charge = Math.ceil((value / (1 - effective)) * 100) / 100;
      return { plan: p, rate, fee: charge - value, charge, receive: value };
    })
    .sort((a, b) => (a.fee ?? Infinity) - (b.fee ?? Infinity));

  const maxFee = Math.max(...rows.map((r) => r.fee ?? 0), 0.01);
  const best = rows[0]?.fee !== null ? rows[0] : null;

  return (
    <div className="surface-panel rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap gap-2" role="group" aria-label="What do you know?">
        <button type="button" className="tool-seg" aria-pressed={mode === "pays"} onClick={() => setMode("pays")}>
          Customer pays
        </button>
        <button type="button" className="tool-seg" aria-pressed={mode === "receive"} onClick={() => setMode("receive")}>
          I want to receive
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="fee-amount" className="tool-label">
            {mode === "pays" ? "Amount the customer pays (৳)" : "Amount you want to receive (৳)"}
          </label>
          <input
            id="fee-amount"
            className="tool-input text-lg font-semibold"
            inputMode="decimal"
            value={amount}
            aria-invalid={!valid}
            onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))}
          />
        </div>
        <div>
          <label htmlFor="fee-vat" className="tool-label">
            VAT on the fee (%)
          </label>
          <input
            id="fee-vat"
            className="tool-input sm:w-28"
            inputMode="decimal"
            value={vat}
            aria-invalid={!vatValid}
            onChange={(e) => setVat(e.target.value.replace(/[^\d.]/g, ""))}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Payment method">
        {methods.map((m) => (
          <button
            key={m.key}
            type="button"
            className="tool-seg"
            aria-pressed={method === m.key}
            onClick={() => setMethod(m.key)}
          >
            {m.label}
          </button>
        ))}
      </div>

      {best && best.fee !== null && (
        <p key={`${best.plan.id}-${best.fee}-${mode}`} className="tool-pop mt-6 text-sm text-[var(--color-text-muted)]">
          Lowest published fee:{" "}
          <strong className="text-base text-[var(--color-text)]">
            {best.plan.gateway} {best.plan.plan}, {taka(best.fee)}
          </strong>
          {mode === "receive" && best.charge !== null && <> (charge {taka(best.charge)})</>}
        </p>
      )}

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead className="text-xs text-[var(--color-text-muted)]">
            <tr>
              <th className="py-2 pr-3 font-medium">Gateway and plan</th>
              <th className="py-2 pr-3 font-medium">Rate</th>
              <th className="py-2 pr-3 font-medium">Fee</th>
              <th className="py-2 pr-3 font-medium">{mode === "pays" ? "You receive" : "Charge the customer"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {rows.map((r) => (
              <tr key={r.plan.id}>
                <td className="py-3 pr-3 align-top">
                  <Link href={r.plan.post} className="font-medium hover:text-[var(--color-accent)]">
                    {r.plan.gateway} <span className="text-[var(--color-text-muted)]">· {r.plan.plan}</span>
                  </Link>
                  {r.plan.note && <span className="block text-xs text-[var(--color-text-muted)]">{r.plan.note}</span>}
                  <div className="mt-2 h-1.5 w-full max-w-40 rounded-full bg-[var(--color-border)]">
                    <div className="tool-bar" style={{ width: r.fee === null ? "0%" : `${(r.fee / maxFee) * 100}%` }} />
                  </div>
                </td>
                <td className="py-3 pr-3 align-top font-[family-name:var(--font-technical)]">
                  {r.rate === null ? "—" : `${r.rate.toFixed(2)}%`}
                </td>
                {r.fee === null ? (
                  <td colSpan={2} className="py-3 pr-3 align-top text-[var(--color-text-muted)]">
                    {r.rate === null ? "Not published" : "Enter an amount"}
                  </td>
                ) : (
                  <>
                    <td key={`f${r.fee}`} className="tool-pop py-3 pr-3 align-top tabular-nums">
                      {taka(r.fee)}
                    </td>
                    <td key={`v${r.fee}`} className="tool-pop py-3 pr-3 align-top font-semibold tabular-nums">
                      {taka(mode === "pays" ? r.receive! : r.charge!)}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
