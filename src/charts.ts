// History loading and small SVG chart helpers (no chart library, keeps the card one small file).

import type { HomeAssistant, Point } from "./types";

export const DAY_MS = 24 * 3600 * 1000;

interface CompressedState {
  s: string;
  lu?: number;
  lc?: number;
  last_updated?: string;
  last_changed?: string;
}

export interface History {
  /** entity_id -> points (numeric) */
  num: Record<string, Point[]>;
  /** entity_id -> raw [time, state] for non-numeric entities */
  raw: Record<string, { t: number; s: string }[]>;
  start: number;
  end: number;
}

/** Load the last 24 h for the given entities via the websocket history API. */
export async function loadHistory(hass: HomeAssistant, entityIds: string[]): Promise<History> {
  const end = Date.now();
  const start = end - DAY_MS;
  const ids = entityIds.filter((id) => hass.states[id]);
  const res = ids.length
    ? await hass.callWS<Record<string, CompressedState[]>>({
        type: "history/history_during_period",
        start_time: new Date(start).toISOString(),
        end_time: new Date(end).toISOString(),
        entity_ids: ids,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      })
    : {};
  const out: History = { num: {}, raw: {}, start, end };
  for (const [id, list] of Object.entries(res || {})) {
    const raw = list
      .map((e) => ({
        t: e.lu !== undefined ? e.lu * 1000 : Date.parse(e.last_updated || e.last_changed || ""),
        s: e.s,
      }))
      .filter((e) => !isNaN(e.t));
    out.raw[id] = raw;
    out.num[id] = raw
      .map((e) => ({ t: e.t, v: parseFloat(e.s) }))
      .filter((p) => !isNaN(p.v));
  }
  return out;
}

export interface Scale {
  min: number;
  max: number;
  log?: boolean;
}

/** Range with a little headroom, at least `minSpan` wide. */
export function autoScale(points: Point[], minSpan: number, fixed?: Partial<Scale>): Scale {
  if (!points.length) return { min: 0, max: minSpan, ...fixed };
  let min = Math.min(...points.map((p) => p.v));
  let max = Math.max(...points.map((p) => p.v));
  if (max - min < minSpan) {
    const mid = (max + min) / 2;
    min = mid - minSpan / 2;
    max = mid + minSpan / 2;
  }
  const pad = (max - min) * 0.1;
  return { min: min - pad, max: max + pad, ...fixed };
}

function yOf(v: number, s: Scale, h: number): number {
  let f: number;
  if (s.log) {
    const lv = Math.log10(Math.max(v, 0.1));
    f = (lv - Math.log10(Math.max(s.min, 0.1))) / (Math.log10(s.max) - Math.log10(Math.max(s.min, 0.1)));
  } else {
    f = (v - s.min) / (s.max - s.min || 1);
  }
  return h - Math.max(0, Math.min(1, f)) * h;
}

/** Line through the points, extended to `end`. Returns "" with no points. */
export function linePath(points: Point[], start: number, end: number, s: Scale, w: number, h: number): string {
  if (!points.length) return "";
  const x = (t: number) => ((Math.max(t, start) - start) / (end - start)) * w;
  let d = "";
  points.forEach((p, i) => {
    const px = x(p.t).toFixed(1);
    const py = yOf(p.v, s, h).toFixed(1);
    d += i === 0 ? `M${px} ${py}` : `L${px} ${py}`;
  });
  d += `H${w}`;
  return d;
}

/** Same as linePath, closed to the bottom for a filled area. */
export function areaPath(points: Point[], start: number, end: number, s: Scale, w: number, h: number): string {
  const line = linePath(points, start, end, s, w, h);
  if (!line) return "";
  const x0 = (((Math.max(points[0].t, start) - start) / (end - start)) * w).toFixed(1);
  return `${line}V${h}H${x0}Z`;
}

export function yFor(v: number, s: Scale, h: number): number {
  return yOf(v, s, h);
}

/** Time ranges in which a binary sensor was "on". */
export function onRanges(raw: { t: number; s: string }[] | undefined, start: number, end: number) {
  const out: { from: number; to: number }[] = [];
  if (!raw) return out;
  let from: number | null = null;
  for (const e of raw) {
    if (e.s === "on" && from === null) from = Math.max(e.t, start);
    if (e.s !== "on" && from !== null) {
      out.push({ from, to: e.t });
      from = null;
    }
  }
  if (from !== null) out.push({ from, to: end });
  return out;
}

/** x positions (0..w) of midnight and noon within [start, end] for the axis labels */
export function dayMarks(start: number, end: number, w: number) {
  const marks: { x: number; hour: number }[] = [];
  const d = new Date(start);
  d.setMinutes(0, 0, 0);
  for (let t = d.getTime(); t <= end; t += 3600 * 1000) {
    const h = new Date(t).getHours();
    if (t >= start && (h === 0 || h === 12)) marks.push({ x: ((t - start) / (end - start)) * w, hour: h });
  }
  return marks;
}
