// Radar heatmap: where people were over a time range, from the recorder history
// of sensor.<device>_target_{1..3}_x / _y.
//
// The LD2450 component only publishes a coordinate when it changes, and
// "unknown" when a target is gone. A person sitting still therefore produces
// no new rows, so counting rows would hide exactly the places where people
// stay. Each position is weighted with how long it held instead (until the
// next change of that target, at most MAX_HOLD_S).

import type { HomeAssistant } from "./types";

export const CELL_MM = 100;
export const X_MIN = -6000;
export const X_MAX = 6000;
export const Y_MAX = 6000;
export const COLS = (X_MAX - X_MIN) / CELL_MM; // 120
export const ROWS = Y_MAX / CELL_MM; // 60
const MAX_HOLD_S = 300;
const CHUNK_MS = 6 * 3600 * 1000;

export interface Heatmap {
  /** seconds spent per cell, row 0 = nearest the radar */
  grid: Float32Array;
  max: number;
  total: number;
  start: number;
  end: number;
  computed: number;
}

export type RangeKind = "1h" | "24h" | "7d" | "30d" | "custom";
export interface RangeSpec {
  kind: RangeKind;
  start?: number; // custom
  end?: number;
}

export const RANGE_MS: Record<Exclude<RangeKind, "custom">, number> = {
  "1h": 3600e3,
  "24h": 24 * 3600e3,
  "7d": 7 * 24 * 3600e3,
  "30d": 30 * 24 * 3600e3,
};

export function resolveRange(r: RangeSpec, now = Date.now()): { start: number; end: number } {
  if (r.kind === "custom" && r.start && r.end && r.end > r.start) return { start: r.start, end: Math.min(r.end, now) };
  const ms = RANGE_MS[r.kind === "custom" ? "24h" : r.kind];
  return { start: now - ms, end: now };
}

interface Row {
  s: string;
  lu?: number;
  lc?: number;
  last_updated?: string;
}

/** Per target: current x/y and since when; adds the held time to the grid on every change */
class Track {
  x: number | null = null;
  y: number | null = null;
  since = 0;
  constructor(private grid: Float32Array) {}

  flush(t: number) {
    if (this.x === null || this.y === null || !this.since) return;
    const held = Math.min((t - this.since) / 1000, MAX_HOLD_S);
    if (held <= 0) return;
    const col = Math.floor((this.x - X_MIN) / CELL_MM);
    const row = Math.floor(this.y / CELL_MM);
    if (col >= 0 && col < COLS && row >= 0 && row < ROWS) this.grid[row * COLS + col] += held;
  }

  set(axis: "x" | "y", value: number | null, t: number) {
    this.flush(t);
    this[axis] = value;
    this.since = t;
  }
}

const rowTime = (r: Row) => (r.lu !== undefined ? r.lu * 1000 : Date.parse(r.last_updated || ""));

/**
 * Loads the history in 6 h chunks (a busy day can be several 100 000 rows)
 * and bins it right away, so raw rows are never kept.
 */
export async function loadHeatmap(
  hass: HomeAssistant,
  device: string,
  start: number,
  end: number,
  onProgress: (fraction: number) => void,
  isCancelled: () => boolean,
): Promise<Heatmap | null> {
  const grid = new Float32Array(COLS * ROWS);
  const tracks = [1, 2, 3].map(() => new Track(grid));
  const ids: { id: string; target: number; axis: "x" | "y" }[] = [];
  for (let n = 1; n <= 3; n++) {
    for (const axis of ["x", "y"] as const) {
      const id = `sensor.${device}_target_${n}_${axis}`;
      if (hass.states[id]) ids.push({ id, target: n - 1, axis });
    }
  }
  if (!ids.length) return { grid, max: 0, total: 0, start, end, computed: Date.now() };

  const chunks = Math.max(1, Math.ceil((end - start) / CHUNK_MS));
  for (let c = 0; c < chunks; c++) {
    if (isCancelled()) return null;
    const from = start + c * CHUNK_MS;
    const to = Math.min(end, from + CHUNK_MS);
    const res = await hass.callWS<Record<string, Row[]>>({
      type: "history/history_during_period",
      start_time: new Date(from).toISOString(),
      end_time: new Date(to).toISOString(),
      entity_ids: ids.map((i) => i.id),
      minimal_response: true,
      no_attributes: true,
      significant_changes_only: false,
    });
    // Merge the six streams by time, so x and y of a target are paired
    const events: { t: number; target: number; axis: "x" | "y"; v: number | null }[] = [];
    for (const { id, target, axis } of ids) {
      for (const r of res?.[id] || []) {
        const t = rowTime(r);
        if (isNaN(t)) continue;
        const v = parseFloat(r.s);
        events.push({ t: Math.max(t, from), target, axis, v: isNaN(v) ? null : v });
      }
    }
    events.sort((a, b) => a.t - b.t);
    for (const e of events) tracks[e.target].set(e.axis, e.v, e.t);
    onProgress((c + 1) / chunks);
  }
  for (const tr of tracks) tr.flush(end);

  // A target reported as 0/0 is no target (older firmware)
  let max = 0;
  let total = 0;
  const zeroCell = Math.floor((0 - X_MIN) / CELL_MM);
  grid[zeroCell] = 0;
  for (let i = 0; i < grid.length; i++) {
    total += grid[i];
    if (grid[i] > max) max = grid[i];
  }
  return { grid, max, total, start, end, computed: Date.now() };
}

/** Grid as a tiny PNG (one pixel per cell), alpha from the time spent; drawn scaled and smoothed. */
export function heatmapImage(h: Heatmap, rgb: [number, number, number], mirror: boolean): string {
  const canvas = document.createElement("canvas");
  canvas.width = COLS;
  canvas.height = ROWS;
  const ctx = canvas.getContext("2d");
  if (!ctx || h.max <= 0) return "";
  const img = ctx.createImageData(COLS, ROWS);
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const v = h.grid[row * COLS + col];
      if (v <= 0) continue;
      // square root, so places with a little time still show
      const a = Math.sqrt(v / h.max);
      const px = mirror ? COLS - 1 - col : col;
      const i = ((ROWS - 1 - row) * COLS + px) * 4; // image row 0 = far end
      img.data[i] = rgb[0];
      img.data[i + 1] = rgb[1];
      img.data[i + 2] = rgb[2];
      img.data[i + 3] = Math.round(40 + a * 175);
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

// Cache across tab switches and card instances: key -> heatmap
const cache = new Map<string, Heatmap>();
export function cacheKey(device: string, r: RangeSpec): string {
  return r.kind === "custom" ? `${device}|custom|${r.start}|${r.end}` : `${device}|${r.kind}`;
}
export function getCached(key: string): Heatmap | undefined {
  return cache.get(key);
}
export function setCached(key: string, h: Heatmap) {
  cache.set(key, h);
  if (cache.size > 8) cache.delete(cache.keys().next().value as string);
}
