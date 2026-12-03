// Standard 5-field cron (minute hour day-of-month month day-of-week), as in
// Vixie cron / cronie / crontab(5): lists, ranges, steps, names and @macros.

export const MACROS: Record<string, string> = {
  "@yearly": "0 0 1 1 *",
  "@annually": "0 0 1 1 *",
  "@monthly": "0 0 1 * *",
  "@weekly": "0 0 * * 0",
  "@daily": "0 0 * * *",
  "@midnight": "0 0 * * *",
  "@hourly": "0 * * * *",
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

type Seg =
  | { kind: "all" }
  | { kind: "value"; v: number }
  | { kind: "range"; from: number; to: number }
  | { kind: "step"; from: number; to: number; step: number; fromAll: boolean };

interface FieldSpec {
  name: string;
  min: number;
  max: number;
  names?: string[];
}

const FIELDS: FieldSpec[] = [
  { name: "minute", min: 0, max: 59 },
  { name: "hour", min: 0, max: 23 },
  { name: "day-of-month", min: 1, max: 31 },
  { name: "month", min: 1, max: 12, names: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"] },
  { name: "day-of-week", min: 0, max: 7, names: ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"] },
];

export interface Field {
  text: string;
  segs: Seg[];
  values: Set<number>;
  star: boolean; // starts with "*": matters for the day-of-month / day-of-week rule
}

export type Parsed = { fields: Field[]; macro?: string } | { error: string; field?: number } | { reboot: true };

function num(token: string, spec: FieldSpec): number {
  const upper = token.toUpperCase();
  const named = spec.names?.indexOf(upper) ?? -1;
  if (named >= 0) return named + (spec.name === "month" ? 1 : 0);
  if (!/^\d+$/.test(token)) throw new Error(`"${token}" isn't a valid ${spec.name}`);
  const n = Number(token);
  if (n < spec.min || n > spec.max) throw new Error(`${spec.name} must be ${spec.min}–${spec.max}, got ${n}`);
  return n;
}

function parseField(text: string, spec: FieldSpec): Field {
  const segs: Seg[] = [];
  const values = new Set<number>();
  for (const part of text.split(",")) {
    if (part === "") throw new Error(`empty item in the ${spec.name} list`);
    const [base, stepText, extra] = part.split("/");
    if (extra !== undefined) throw new Error(`"${part}" has more than one "/"`);
    let from: number, to: number;
    const fromAll = base === "*";
    if (fromAll) {
      from = spec.min;
      to = spec.max === 7 ? 6 : spec.max;
    } else if (base.includes("-")) {
      const [a, b] = base.split("-");
      from = num(a, spec);
      to = num(b, spec);
      if (from > to) throw new Error(`range "${base}" goes backwards`);
    } else {
      from = num(base, spec);
      // "5/15" means from 5 to the end, every 15.
      to = stepText !== undefined ? (spec.max === 7 ? 6 : spec.max) : from;
    }
    if (stepText !== undefined) {
      if (!/^\d+$/.test(stepText) || Number(stepText) === 0) throw new Error(`step "/${stepText}" must be a positive number`);
      const step = Number(stepText);
      segs.push({ kind: "step", from, to, step, fromAll });
      for (let v = from; v <= to; v += step) values.add(v);
    } else if (fromAll) {
      segs.push({ kind: "all" });
      for (let v = from; v <= to; v++) values.add(v);
    } else if (from === to) {
      segs.push({ kind: "value", v: from });
      values.add(from);
    } else {
      segs.push({ kind: "range", from, to });
      for (let v = from; v <= to; v++) values.add(v);
    }
  }
  // Day-of-week 7 is Sunday too.
  if (spec.name === "day-of-week" && values.has(7)) {
    values.delete(7);
    values.add(0);
  }
  return { text, segs, values, star: text.startsWith("*") };
}

export function parseCron(input: string): Parsed {
  const trimmed = input.trim().replace(/\s+/g, " ");
  if (trimmed === "") return { error: "Enter a cron expression." };
  const lower = trimmed.toLowerCase();
  if (lower === "@reboot") return { reboot: true };
  const macro = MACROS[lower];
  const parts = (macro ?? trimmed).split(" ");
  if (parts.length === 6) return { error: "This has 6 fields. Standard cron has 5; a leading seconds field (Quartz, Spring, node-cron) isn't supported here." };
  if (parts.length !== 5) return { error: `Cron needs 5 fields (minute hour day-of-month month day-of-week); this has ${parts.length}.` };
  const fields: Field[] = [];
  for (let i = 0; i < 5; i++) {
    try {
      fields.push(parseField(parts[i], FIELDS[i]));
    } catch (e) {
      return { error: (e as Error).message, field: i };
    }
  }
  return { fields, macro: macro ? lower : undefined };
}

// ---------- English description ----------

const pad = (n: number) => String(n).padStart(2, "0");
const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};
const join = (items: string[], word = "and") =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} ${word} ${items[items.length - 1]}`;

function segText(seg: Seg, unit: string, fmt: (n: number) => string): string {
  switch (seg.kind) {
    case "all":
      return `every ${unit}`;
    case "value":
      return fmt(seg.v);
    case "range":
      // Named units read better without "every": "Monday through Friday".
      return unit === "day-of-week" || unit === "month"
        ? `${fmt(seg.from)} through ${fmt(seg.to)}`
        : `every ${unit} from ${fmt(seg.from)} through ${fmt(seg.to)}`;
    case "step": {
      if (seg.step === 1) return seg.fromAll ? `every ${unit}` : segText({ kind: "range", from: seg.from, to: seg.to }, unit, fmt);
      const every = `every ${ordinal(seg.step)} ${unit}`;
      return seg.fromAll ? every : `${every} from ${fmt(seg.from)} through ${fmt(seg.to)}`;
    }
  }
}

function fieldText(f: Field, unit: string, fmt: (n: number) => string, prefix: string) {
  const values = f.segs.filter((s) => s.kind === "value").map((s) => fmt((s as { v: number }).v));
  const others = f.segs.filter((s) => s.kind !== "value").map((s) => segText(s, unit, fmt));
  const parts = [...(values.length ? [`${prefix}${join(values)}`] : []), ...others];
  return join(parts);
}

const isAll = (f: Field) =>
  f.segs.length === 1 && (f.segs[0].kind === "all" || (f.segs[0].kind === "step" && f.segs[0].fromAll && f.segs[0].step === 1));
const singleValues = (f: Field) => f.segs.every((s) => s.kind === "value");

export function describe(fields: Field[]): string {
  const [min, hour, dom, mon, dow] = fields;
  let time: string;

  if (singleValues(min) && singleValues(hour) && min.values.size * hour.values.size <= 6) {
    const times: string[] = [];
    for (const h of [...hour.values].sort((a, b) => a - b))
      for (const m of [...min.values].sort((a, b) => a - b)) times.push(`${pad(h)}:${pad(m)}`);
    time = `At ${join(times)}`;
  } else {
    const minuteText = isAll(min) ? "every minute" : fieldText(min, "minute", String, "minute ");
    const hourText = isAll(hour) ? "" : ` past ${fieldText(hour, "hour", String, "hour ")}`;
    time = `At ${minuteText}${hourText}`;
  }

  const parts = [time];
  const domText = isAll(dom) ? "" : `on ${fieldText(dom, "day-of-month", String, "day-of-month ")}`;
  const dowText = isAll(dow)
    ? ""
    : `on ${fieldText(
        { ...dow, segs: dow.segs.map((s) => (s.kind === "value" && s.v === 7 ? { kind: "value", v: 0 } : s)) },
        "day-of-week",
        (n) => DAYS[n % 7],
        "",
      )}`;
  if (domText && dowText && !dom.star && !dow.star) parts.push(`${domText} or ${dowText}`);
  else {
    if (domText) parts.push(domText);
    if (dowText) parts.push(dowText);
  }
  if (!isAll(mon)) parts.push(`in ${fieldText(mon, "month", (n) => MONTHS[n - 1], "")}`);
  // A daily time with no day or month limits: say so.
  if (parts.length === 1 && singleValues(hour) && singleValues(min)) parts.push("every day");
  return parts.join(" ") + ".";
}

// ---------- Next run times ----------

export function nextRuns(fields: Field[], from: Date, count = 5): Date[] {
  const [min, hour, dom, mon, dow] = fields;
  const minutes = [...min.values].sort((a, b) => a - b);
  const hours = [...hour.values].sort((a, b) => a - b);
  // Vixie cron: if both day fields are restricted, a day matches either one.
  const either = !dom.star && !dow.star;
  const start = new Date(from);
  start.setSeconds(0, 0);
  start.setMinutes(start.getMinutes() + 1);

  const out: Date[] = [];
  // Scan day by day; 8 years covers every Feb 29 and weekday combination.
  for (let i = 0; i < 366 * 8 && out.length < count; i++) {
    const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    if (!mon.values.has(day.getMonth() + 1)) continue;
    const domOk = dom.values.has(day.getDate());
    const dowOk = dow.values.has(day.getDay());
    if (either ? !(domOk || dowOk) : !(domOk && dowOk)) continue;
    for (const h of hours) {
      for (const m of minutes) {
        const t = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
        // Skip times that don't exist (DST gaps) or are already past.
        if (t.getHours() !== h || t < start) continue;
        out.push(t);
        if (out.length === count) return out;
      }
    }
  }
  return out;
}
